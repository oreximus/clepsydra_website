begin;

update public.posts
set content = replace(
      content,
      'Netalith — [Shift-Left Testing: Best Practices for Faster Software Delivery Cycles](https://netalith.com/blogs/quality-assurance/shift-left-testing-best-practices-2026)',
      'Microsoft Learn — [Shift testing left with unit tests](https://learn.microsoft.com/devops/develop/shift-left-make-testing-fast-reliable)'
    ),
    updated_at = now()
where slug = 'process-transparency-how-we-scope-qa-secure-and-deliver-projects'
  and strpos(content, 'https://netalith.com/blogs/quality-assurance/shift-left-testing-best-practices-2026') > 0;

update public.posts
set content = replace(
      content,
      '[Sandia National Laboratories: SA3000 8085 CPU](https://www.sandia.gov/news/publications/labnews/articles/1985/SA3000.html) — Sandia National Laboratories, 1985',
      '[Radiation-Hard Design Principles Utilized in CMOS 8085 Microprocessor Family](https://ntrl.ntis.gov/NTRL/dashboard/searchResults/titleDetail/DE83015112.xhtml) — Sandia research report, National Technical Information Service'
    ),
    updated_at = now()
where slug = 'unveiling-the-sandia-national-labs-sa3000-8085-cpu-a-comprehensive-overview'
  and strpos(content, 'https://www.sandia.gov/news/publications/labnews/articles/1985/SA3000.html') > 0;

update public.posts
set content = replace(
      replace(
        content,
        $$As stated in [Google's 2024 infrastructure report](https://static.googleusercontent.com/media/www.google.com/en//about/datacenters/reports/2024-infrastructure-report.pdf), the company is committed to "investing in the most advanced and efficient infrastructure to support our growing AI needs."$$,
        $$[Google's 2025 Environmental Report](https://www.sustainability.google/google-2025-environmental-report/) describes its work on data center energy efficiency and clean energy procurement.$$
      ),
      '[2024 Infrastructure Report](https://static.googleusercontent.com/media/www.google.com/en//about/datacenters/reports/2024-infrastructure-report.pdf) — Google, 2024',
      '[2025 Environmental Report](https://www.sustainability.google/google-2025-environmental-report/) — Google, 2025'
    ),
    updated_at = now()
where slug = 'google-partners-with-spacex-for-xai-data-centers-a-920-million-monthly-deal'
  and strpos(content, 'https://static.googleusercontent.com/media/www.google.com/en//about/datacenters/reports/2024-infrastructure-report.pdf') > 0;

update public.posts
set content = replace(
      content,
      '[Google and SpaceX Partner to Accelerate AI Development](https://blog.google/2024/02/google-spacex-partnership-ai/) — Google, 2024',
      '[SpaceX disclosure of the Google Cloud Service Agreement](https://www.sec.gov/Archives/edgar/data/1181412/000162828026041150/spacexagreementfwp.htm) — SpaceX SEC filing, June 2026'
    ),
    updated_at = now()
where slug = 'google-partners-with-spacex-for-xai-data-centers-a-920-million-monthly-deal'
  and strpos(content, 'https://blog.google/2024/02/google-spacex-partnership-ai/') > 0;

update public.posts
set content = replace(
      replace(
        content,
        'https://newsroom.accenture.com/news/accenture-to-acquire-ookla.htm',
        'https://newsroom.accenture.com/news/2026/accenture-to-acquire-ookla-to-strengthen-network-intelligence-and-experience-with-data-and-ai-for-enterprises'
      ),
      ' — Accenture, 2024',
      ' — Accenture, March 2026. Accenture reports that the acquisition closed on June 17, 2026.'
    ),
    updated_at = now()
where slug = 'accenture-to-acquire-ookla-a-strategic-move-to-enhance-network-performance-and-security'
  and strpos(content, 'https://newsroom.accenture.com/news/accenture-to-acquire-ookla.htm') > 0;

commit;
