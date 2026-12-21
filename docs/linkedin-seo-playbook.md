# LinkedIn SEO playbook (host side)

Goal: use LinkedIn Pulse articles and posts to get Wayzyy's host-facing content cited in Google and AI answers. Treat this as an experiment. The claims about speed (AI Overview placement within hours) and traffic figures come from a reel and are unverified.

## Rules

1. **Keyword first.** The primary keyword goes at the very start of the Pulse title. The title becomes the URL slug, the page title and the meta description. For normal LinkedIn posts, put the keyword in the first line.
2. **Distinct rewrite, never a copy.** Change the angle, intro, examples and structure so the LinkedIn version is not duplicate content of the wayzyy.com page. Shorter, more opinionated, first-person host voice works well.
3. **Link back with UTM.** Link once, near the top and once at the end, to the matching wayzyy.com page: `?utm_source=linkedin&utm_medium=pulse&utm_campaign=<slug>`.
4. **Host, compliance and economics topics only.** LinkedIn's audience is professionals. Do not repurpose traveller guides (beaches, itineraries, nightlife); those stay on the sitemap, IndexNow and llms.txt flow.
5. **Publish from the company page or founder profile** and make sure both are in the Organization `sameAs` schema so the brand connection is clear.
6. **Measure.** Publish 2 or 3 articles first. After about a week check Search Console, the UTM traffic and whether AI Overviews cite the article, then decide whether to continue.
7. **Facts stay accurate.** Reuse only figures already verified on the wayzyy.com source page and link to official sources for rules and tax.

## Candidate articles

Slugs marked (confirm) must be checked against `src/lib/blogPosts.ts` before use.

| Source page | LinkedIn title (keyword first) | Angle of the rewrite | UTM link |
| --- | --- | --- | --- |
| /blog/best-airbnb-alternatives-india | Airbnb alternatives for Indian hosts: where to list in 2026 | Host-side comparison of fees, reach and payout speed; first-person lessons | `https://wayzyy.com/blog/best-airbnb-alternatives-india?utm_source=linkedin&utm_medium=pulse&utm_campaign=best-airbnb-alternatives-india` |
| /blog/gst-for-airbnb-hosts-india | GST for Airbnb hosts in India: what you actually owe | Worked example with thresholds, a short checklist, no copy of the page's tables | `https://wayzyy.com/blog/gst-for-airbnb-hosts-india?utm_source=linkedin&utm_medium=pulse&utm_campaign=gst-for-airbnb-hosts-india` |
| /blog/goa-airbnb-registration-rules | Goa Airbnb registration rules: a host's step-by-step | Process told as a timeline of steps and common mistakes | `https://wayzyy.com/blog/goa-airbnb-registration-rules?utm_source=linkedin&utm_medium=pulse&utm_campaign=goa-airbnb-registration-rules` |
| /blog/list-goa-villa-without-commission | List Goa villa without commission: what hosts keep | Economics angle: a fee-vs-take-home illustration for a typical villa | `https://wayzyy.com/blog/list-goa-villa-without-commission?utm_source=linkedin&utm_medium=pulse&utm_campaign=list-goa-villa-without-commission` |
| /blog/how-much-do-airbnb-hosts-earn-india (confirm) | How much do Airbnb hosts earn in India: realistic ranges | Opinion piece on occupancy, seasonality and costs | `https://wayzyy.com/blog/how-much-do-airbnb-hosts-earn-india?utm_source=linkedin&utm_medium=pulse&utm_campaign=how-much-do-airbnb-hosts-earn-india` |
| /blog/homestay-registration-rules-by-state-india (confirm) | Homestay registration rules in India: state-by-state primer | Short comparison of states with links to official portals | `https://wayzyy.com/blog/homestay-registration-rules-by-state-india?utm_source=linkedin&utm_medium=pulse&utm_campaign=homestay-registration-rules-by-state-india` |
