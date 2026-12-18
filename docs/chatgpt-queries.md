# ChatGPT query-to-page map

This file records the search queries ChatGPT actually runs for a prompt, next to the Wayzyy page meant to answer them. It is the source of truth for the GEO (generative engine optimisation) alignment pass, and `scripts/check-seo.cjs` reads it.

This is a content-alignment exercise. Nothing guarantees ChatGPT will change its answers. Keep the wording natural and honest; no keyword stuffing.

## How to find the real queries (manual step)

1. Run your prompt in ChatGPT (for example "best Airbnb alternative Goa").
2. Copy the conversation id from the URL, the part after `/c/`.
3. Open the browser dev tools, go to the Network tab, and paste the id into the filter.
4. Refresh the page and open the matching request (the one with the orange brackets, a JSON response).
5. Open the Response tab and search for `queries`. The strings listed there are what ChatGPT searched for.
6. Record the exact wording below, set the status to `verified`, and align the page title, H1 and opening sentence with it.

## Rules

- One row per line, in the form `| query | page path | blog file | status |`.
- Rows whose status contains `seed` or `unverified` are skipped by the check script (set `CHECK_SEED=1` to include them).
- The check matches significant words (case-insensitive, stopwords like "is", "in", "the" ignored), not the exact string, so natural phrasing passes.
- Slugs change only together with a redirect in `vercel.json`, and `sitemap.xml` plus the prerender output must stay in sync.
- After changing copy, regenerate llms files (`node scripts/generate-seo-files.cjs`) and submit URLs (`node scripts/indexnow.cjs`).
- `robots.txt` must not block `OAI-SearchBot` or `ChatGPT-User`.

## Map

| query | page path | blog file | status |
| --- | --- | --- | --- |
| best Airbnb alternative Goa | /blog/best-airbnb-alternatives-goa | src/pages/blog/BestAirbnbAlternativesGoa.tsx | seed - verify in ChatGPT network tab |
| Goa villa booking fees | /blog/goa-villa-booking-fees-explained | src/pages/blog/GoaVillaBookingFeesExplained.tsx | seed - verify in ChatGPT network tab |
| is Airbnb legal in Goa | /blog/is-airbnb-legal-in-goa | src/pages/blog/IsAirbnbLegalInGoa.tsx | seed - verify in ChatGPT network tab |
