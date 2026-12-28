begin;

alter table public.posts
  add column blog_pin_slot smallint,
  add constraint posts_blog_pin_slot_range check (blog_pin_slot between 1 and 6),
  add constraint posts_blog_pin_slot_unique unique (blog_pin_slot);

-- Older posts may store a plain tag array, null, or malformed metadata.
create function public.blog_pinned_at(metadata text)
returns numeric
language plpgsql
immutable
set search_path = pg_catalog
as $$
declare
  pin jsonb;
begin
  pin := metadata::jsonb -> 'pinnedAt';
  if jsonb_typeof(pin) = 'number' then
    return pin::text::numeric;
  end if;
  return null;
exception
  when invalid_text_representation or numeric_value_out_of_range then return null;
end;
$$;

with ranked_pins as (
  select id, row_number() over (
    order by public.blog_pinned_at(tags) desc, created_at desc, id
  ) as slot
  from public.posts
  where published = 1 and public.blog_pinned_at(tags) > 0
)
update public.posts as post
set blog_pin_slot = case when ranked.slot <= 6 then ranked.slot::smallint end,
    tags = case when ranked.slot > 6 then (post.tags::jsonb - 'pinnedAt')::text else post.tags end
from ranked_pins as ranked
where post.id = ranked.id;

update public.posts
set tags = (tags::jsonb - 'pinnedAt')::text
where published is distinct from 1 and public.blog_pinned_at(tags) > 0;

create function public.assign_blog_pin_slot()
returns trigger
language plpgsql
set search_path = pg_catalog
as $$
begin
  if new.published is distinct from 1 or coalesce(public.blog_pinned_at(new.tags), 0) <= 0 then
    new.blog_pin_slot := null;
    if coalesce(public.blog_pinned_at(new.tags), 0) > 0 then
      new.tags := (new.tags::jsonb - 'pinnedAt')::text;
    end if;
    return new;
  end if;

  if tg_op = 'UPDATE' then
    if old.blog_pin_slot is not null then
      new.blog_pin_slot := old.blog_pin_slot;
      return new;
    end if;
  end if;

  -- Serialize new slot assignments across sessions. The unique constraint
  -- also prevents two requests from ever committing to the same slot.
  perform pg_advisory_xact_lock(432380, 6);
  select candidate.slot into new.blog_pin_slot
  from generate_series(1, 6) as candidate(slot)
  where not exists (
    select 1 from public.posts where blog_pin_slot = candidate.slot
  )
  order by candidate.slot
  limit 1;

  if new.blog_pin_slot is null then
    raise exception using message = 'blog_pin_limit_reached', errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger assign_blog_pin_slot
before insert or update of tags, published, blog_pin_slot on public.posts
for each row execute function public.assign_blog_pin_slot();

commit;
