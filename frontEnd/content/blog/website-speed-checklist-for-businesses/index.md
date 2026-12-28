---
title: "How to Speed Up a Business Website: A Practical Checklist"
excerpt: "Find out what makes a business website feel slow, what to fix first, and how to test the pages that bring in enquiries."
author: "Clepsydra Technologies"
tags: ["Website performance", "Core Web Vitals", "Web development"]
links:
  - label: "web.dev: Web Vitals"
    url: "https://web.dev/articles/vitals"
  - label: "web.dev: Optimize Largest Contentful Paint"
    url: "https://web.dev/articles/optimize-lcp"
  - label: "Google Search Central: Page experience in Google Search results"
    url: "https://developers.google.com/search/docs/appearance/page-experience"
---
Start with the page a customer lands on and the action you want them to take. For a services website, that might be opening a service page on a phone and submitting an enquiry. Testing that path is more useful than optimizing the home page in isolation.

## Measure the pages customers actually use

Pick three URLs: a common entry page, a service or product page, and the enquiry or checkout page. Run each through PageSpeed Insights. When real-user data is available, use it to see what visitors experience. Use the lab trace to reproduce a slow load and find which resources consume time.

Three measurements tell you where to look. **Largest Contentful Paint (LCP)** describes when the largest visible content element appears. **Interaction to Next Paint (INP)** describes responsiveness to user interactions. **Cumulative Layout Shift (CLS)** tracks unexpected layout movement. Review mobile and desktop separately because they can surface different problems.

## Fix the bottleneck you can see

| What you see | What to inspect first |
| --- | --- |
| Text appears late on every page | Server response, web fonts, and JavaScript that hides content until it runs |
| The heading is quick but the banner is late | Hero-image size, request priority, and whether the image is discovered in the first HTML response |
| Buttons respond slowly | Long JavaScript tasks, analytics scripts, chat widgets, and heavy rendering |
| A button moves just before you tap it | Image dimensions, banners injected above content, and space reserved for embeds |

A common example is an oversized homepage photo. Export it near the largest size it is actually displayed, compress it, and give it explicit dimensions or an aspect ratio. Use lazy loading for lower-page images. Keep an important above-the-fold image discoverable in the initial HTML so loading can begin early.

Video, embedded previews, and third-party widgets deserve the same scrutiny. Give the visitor a useful first screen, then load optional media when the browser is free or when the visitor asks for it.

## Check that the change helps

Test the same URL with the same device settings before and after the change. Compare the request waterfall and confirm that the main content starts sooner. Then try a real task on your phone: open the menu, read the service page, and submit the contact form. Performance changes should leave that path working correctly.

Keep a simple release checklist for new pages. Set an image size budget, check the first screen on a mobile connection, and rerun the enquiry flow whenever you add a widget or change the hero.

## When to consider a rebuild

A redesign can be worthwhile if performance issues come from shared templates that load an entire application for every marketing page, or if the same scripts block interaction across the site. A slow image or one heavy widget generally calls for a focused fix. If you need help deciding, [share the page and the customer action that feels slow](/#contact) so the investigation can start with the right path.
