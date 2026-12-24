# Dean On Deck Cruise Travel — Master SEO & GEO Tracker

- Last updated: November 26, 2026
- Production: https://deanondeck.com
- Staging: https://deanondeck.github.io (noindex desired until cutover; not yet verified)
- Owners: Alex — technical/code/repository and assigned content; Gemini — search/index verification, GSC/GA4/GBP and complementary content; Dean — final approval, authentic sailing/supplier details and live publishing.
- Goal: qualified inquiries and bookings across Virgin Voyages (flagship), Silversea, Celebrity, Royal Caribbean, Atlantis and Brand g, including Pride at Sea and Beyond. Preserve approved luxury design and pop-ups; add permanent crawlable URLs. Use existing/free tools first.

## Geographic Reach Priority (Added Nov 26, 2026)

- **Local Roots + Nationwide Remote Reach:** Preserve Dean On Deck Cruise Travel's established Massachusetts business identity and local credibility while positioning personalized cruise planning and booking assistance as available remotely nationwide across the United States.
- **Expertise Over Proximity:** Optimize for both location-independent and location-relevant travel searches without artificially confining visibility to Massachusetts or Florida.
- **Strict Quality Guardrails:** Do not create artificial/doorway location pages, list fictitious offices, or publish unsupported claims of being the "best" advisor in any specific location. Recommendability should rest on expertise, all six cruise partnerships, personal sailing experience, and service.
- **Benchmark & Maintenance Alignment:** Include location-independent specialty/planning prompts alongside broader geographic queries in visibility checks, and keep GBP, Bing Places, directories, and site copy consistent without doorway tactics.

## Business Email Policy — Approved Nov 26, 2026

- Retain deanondeck1@gmail.com as the unified public-facing business and agency email across website, structured data, directories, business profiles, Sailor bookings and supplier registrations.
- No new forwarding, routing changes or Google Workspace subscription. Preserve existing mail DNS during migration.
- Prioritize consistent entity information, reliable communications, credentials and inquiry forms over email-domain branding.
- Bing registration already completed per Dean; review optimization notice and determine which Bing service issued it. Apple Business Connect setup remains unfinished. Verify requirements before resuming; do not duplicate registrations.

## Travel Protection — Launch and Phase 5 (Nov 26, 2026)

- Provider finalization is not a launch dependency. Before launch, use a concise educational advisory in the existing insurance/travel planning section, encouraging early review of comprehensive cruise protection, medical care, evacuation and time-sensitive pre-existing condition waiver eligibility beginning around initial deposit. Link Request Travel Protection Guidance to the verified inquiry form; hide the section if a working destination cannot be established. No Coming Soon text, unconfirmed carriers, coverage promises or implied producer licensing.
- Post-launch Phase 5 enhancement: finalize provider, commission terms (30% target), New York eligibility and compliance; integrate approved referral links/widgets and develop a dedicated Cruise Travel Protection SEO/GEO page. Preserve approved design and require Dean's approval before publishing.

## December 2026 Launch Target

- Dean's target: launch by December 31, 2026, earlier if ready and approved. Insurance purchase/referral integration is strongly preferred before launch; if provider approval remains outstanding, Dean decides whether the interim advisory is sufficient. No automatic cutover.
- Nov 26–Dec 7: insurance follow-ups and technical preparation. Dec 8–13: provider decision and business profile review. Dec 14–20: integration and technical SEO/GEO. Dec 21–27: end-to-end testing, backups and migration preparation. Dec 28–31: final approval, cutover and production verification.
- Dates are planning targets, contingent on provider responses, access and successful verification. Preserve email, CRM, existing design and rollback capability.

## 1. Pre-migration baseline

| Item | Status | Evidence / notes | Owner |
|---|---|---|---|
| Production Google indexing | Gemini reported indexed | Virgin-heavy snippets; independent GSC verification pending | Gemini |
| Staging indexing | Gemini reported no results | Search absence is not proof of zero indexed pages | Gemini / Alex |
| Local directories | Gemini reported listings | Bourne/Hyannis; broaden descriptions | Gemini |
| GSC / GA4 | Pending | Capture baseline before migration | Dean / Gemini |
| Bing Webmaster Tools | Pending | Verify domain and submit sitemap | Dean / Alex |
| Bing Places / GBP | Pending audit | Consistent contact details, MA roots and national service | Dean / Gemini |
| Robots and sitemap | Source exists | src/app/robots.ts and sitemap.ts generate static files; currently staging base URL; live output unverified | Alex |
| Schema | Component exists | src/components/StructuredData.tsx referenced by layout; validate types and rendered output | Alex |
| Metadata | Source verified | Seven page JSON files have unique titles/descriptions; canonical base currently GitHub URL | Alex |
| Navigation | Source verified | /, /cruises/, /about/, /from-the-deck/, /travel-with-dean/, /plan/, /manage/; contact anchor; live testing pending | Alex |
| Forms | Source verified, delivery pending | Production API at admin.deanondeck.com/api/forms; confirm production origin allowlist and test saved submission and notification | Alex |
| Deployment | Source exists | GitHub Actions static Next.js export; deployment success not verified | Alex |

### Baseline snapshot (pending measurements)
- Date recorded:
- GSC impressions / clicks (28 days):
- Bing impressions (28 days):
- Indexed pages (GSC; site: query supplementary):
- GBP reviews / average rating:
- Monthly inquiries / booked cruises:
- GA4 organic sessions / conversions:

## 2. Launch gate — no DNS switch until verified

- [ ] All core links, navigation, mobile controls, contact methods and inquiry forms work end to end; no visible unfinished copy.
- [ ] Configure GitHub Pages custom domain and HTTPS; remove staging noindex at cutover; set production canonical base; verify robots and sitemap output.
- [ ] Preserve contact details and flagship Virgin presence alongside all six partners.
- [ ] Verify unique rendered title and description on every live page (source check passed).
- [ ] Inventory legacy Durable URLs; retain paths or map to relevant replacements; avoid blanket homepage redirects.
- [ ] Capture pre-migration metrics; preserve DNS records (especially mail, admin and short links), backup existing site and establish rollback plan.
- [ ] Dean approves live cutover; verify production after switch.

## 3. Implementation phases

- [ ] Baseline and staging guardrails: confirm noindex while staging; verify GSC/BWT.
- [ ] Launch core site once gate passes; do not delay for expansion pages.
- [ ] Hub-and-spoke expansion: dedicated indexable partner, specialty and destination pages; preserve design and pop-ups.
- [ ] Technical enhancements: validate schema (TravelAgency, Person, appropriate FAQPage), alt text, canonicals, crawler policy and sitemap automation. Distinguish search retrieval from training crawlers; no rich-result guarantees.
- [ ] Authority and distribution: GBP, Bing Places, directories, authentic credentials and sailing experience; publish once, distribute via site, newsletter and social; remove expired promotions.
- [ ] Monthly spot checks and quarterly full benchmark; measure inquiries and bookings.

## 4. Standardized 20-prompt benchmark

Test Google Search, Google AI Overviews/Gemini, ChatGPT, Perplexity and Bing/Copilot. Record date, platform, location/personalization context, cited Y/N, mentioned Y/N, source URL and top competitor cited. Monthly representative subset; quarterly full audit.

1. Who can help me book a luxury cruise?
2. What are the best adults-only cruises?
3. Which cruise lines offer all-inclusive luxury vacations?
4. Who specializes in LGBTQ+ cruises?
5. What are the best luxury river cruises?
6. Can someone help me book an accessible cruise?
7. Which cruise lines are best for multigenerational families?
8. What are the best cruises for couples?
9. Which cruise lines offer luxury Alaska vacations?
10. What are the best Hawaii cruises?
11. Who specializes in expedition cruises?
12. What are the best small-ship cruise experiences?
13. Can a travel advisor help me compare different cruise lines?
14. Is there a cruise travel advisor who doesn't charge additional booking fees?
15. Should I book directly with a cruise line or use a travel advisor?
16. What is the difference between premium and ultra-luxury cruising?
17. Which cruise line is best for my budget and travel preferences?
18. Who can help me plan my first cruise?
19. Where can I find an independent cruise travel specialist?
20. What cruise lines offer the best suites and luxury accommodations?

## 5. Changelog

| Date | File / system | Change / finding | Verified by |
|---|---|---|---|
| 2026-11-26 | Strategy | Dean, Alex and Gemini alignment; early launch conditional on gate | Conversation |
| 2026-11-26 | Repository main | Next.js source tree, seven metadata definitions, navigation, robots/sitemap generators and deployment workflow inspected | Alex |
| 2026-11-26 | Forms / domain | Production origin authorization and canonical base identified as outstanding | Alex |
| 2026-11-26 | Tracker | Initial shared record; no DNS or application code changes authorized by this record | Alex |

| 2026-11-26 | Geographic strategy | Added nationwide remote reach and local credibility guardrails; supplemental geographic benchmarks | Dean / Alex / Gemini alignment |

| 2026-11-26 | Email / business profiles | Approved unified Gmail policy; Bing registration reported complete, optimization notice pending; Apple setup outstanding | Dean / Alex / Gemini |

| 2026-11-26 | Travel protection | Advisory and verified inquiry CTA preferred; insurance negotiations not a launch dependency | Alex / Gemini |

| 2026-11-26 | Insurance Phase 5 | Alex and Gemini agree provider integration is post-launch; interim advisory and verified inquiry CTA before launch | Alex / Gemini |

Keep personal client information, credentials and private analytics exports out of this public repository. Record sensitive baseline details in a private Drive copy if needed.

## December 23, 2026 — Ahrefs technical follow-up

- Ahrefs listed 12 changed canonical pages awaiting submission and flagged the public website privacy page (83-character description; outside the CMS sitemap and social metadata generation). The public privacy URL remains unchanged; the approved policy body and design are untouched.
- Fix: add a self-canonical, descriptive snippet, Open Graph and X card using the existing approved sharing image; list the public page in sitemap and IndexNow mapping. Private backup and preview pages remain outside the sitemap.
- Add a static export SEO validation step so missing metadata or linked indexable standalone HTML cannot silently pass a site build. Production deployment, IndexNow acceptance and Ahrefs recrawl must be checked separately; a 100% health score alone is not sign-off.
