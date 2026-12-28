begin;

alter table public.users
  add column blog_role text,
  add constraint users_blog_role_check check (blog_role in ('writer', 'publisher', 'disabled'));

alter table public.posts add column scheduled_at timestamptz;
create index posts_scheduled_at_idx on public.posts (scheduled_at) where scheduled_at is not null;

-- The site uses its server-side service role. Keep the password table and
-- unpublished content inaccessible to anonymous or ordinary API clients.
alter table public.users enable row level security;
alter table public.posts enable row level security;
revoke all on public.users, public.posts from anon, authenticated;

commit;
