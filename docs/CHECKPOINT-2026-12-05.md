# December 5, 2026 — website checkpoint

Main branch only. Preserve original logo, deployment workflow, November 9 backup and current production domain. No DNS cutover yet.
## Source state (verified file blobs)
- Travel listings: content/pages/travel-with-dean.json c7bc394906977c80e477faeb1dc8c5256bf7ae79; ten entries and thumbnail references. Individual booking URLs and live images not verified.
- TravelWithDean.tsx 51fd369f5e1eae223d76f35fc8d24d4494eba02b: year groups, date filtering, last-minute contact, newsletter and group inquiry links. Approved 65/35 layout and actual form prefilling still need verification. Keep all ten listings public as approved; omit private travel details.
- Pride lead routing: docs/PRIDE-LEAD-ROUTING.md 2ae02b008ed78542b9bad681a331c33866297bd9; four landing pages previously committed, form delivery not verified.
- StructuredData.tsx e1a668198b2e8a7ed61a5b4b7b15e205964ddcbc: agency/person/website graph, corrected logo path, removed self-serving rating markup.
- loader.ts 66d7261de7135a852764bea0132d0947e11bffb3: trailing slash paths.
- layout.tsx ab61f46ff7dd48c27ef4b23a791a0e96127a5279: staging noindex based on configured hostname.
- sitemap.ts 3bc04448a2860b6626102c613353427cb5914182: trailing slash and no artificial lastmod.
- catch-all page.tsx aa1f7832aea8167084fb3393791bebcf3e2cf056: per-page social metadata.
## Next steps
Gemini independent audit reconciled: verify build and live HTML, eight supplier specialty content, factual visible FAQs, neutral OG image, crawler policies, legacy redirects, form origin, accessibility, performance, analytics, Search Console and Bing. Local profiles and Apple Business separately. No blog. No guaranteed AI rankings. Insurance deferred pending decision. Preserve First Mate attribution; do not invent sailing-specific URLs. At cutover switch canonical host and indexing policy, verify SSL and routes. No deployment completion claim.
