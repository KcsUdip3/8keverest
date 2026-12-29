# 8K Everest website audit

Audited: the full repository and https://8keverest.com, December 2026.
Method: source review of every route and component, a production build, and Chrome renders at 390px and 1440px. Contrast ratios are calculated from the actual colours. The live site and the repository match, so each finding applies to both.

**Priorities.** Critical: misleads or loses customers now. High: hurts trust, conversion, access or search. Medium: noticeably weakens quality. Low: tidy-up.

## The five that matter most

1. **The artist application form throws applications away.** It shows a success message but sends nothing.
2. **The homepage has no working way to convert.** The hero has no call to action, and the pricing and closing buttons do nothing.
3. **Some claims do not belong to this business.** Pricing sells "Custom LLM routing" and "On-premise deployment", and one section shows invented servers and live data.
4. **The type never renders as designed.** A font variable is resolved in the wrong place, so the display serif is downloaded but never shown.
5. **The page is heavy.** Next.js image optimisation is off, and the hero video is 6.4 MB.

## Business context

The brief describes a motion picture and creative production company. The site sells **music distribution and artist services**, owned by "8K Everest Motion Pictures (P) Ltd.". There are no films, production credits or client projects anywhere in the source or on the live site. The redesign therefore treats the real artist roster as the portfolio and does not invent a film catalogue. Please confirm this is right.

## 1. Strengths to keep

- Consistent visual identity: near-black ground, amber `#DD9B3F`, and an original set of ember-coloured engraved illustrations.
- Real artist portraits, which are the most credible material on the site.
- Clear offer: distribution, artist services, label services.
- Sensible routes, one canonical per page, a sitemap, robots file and Organization structured data.
- Useful tools: royalty estimator, release checklist, platform directory, delivery times.
- Clean TypeScript (`tsc` passes) and fully static public pages.
- No page-level horizontal scrolling at 390px or 1440px.

## 2. Visual design

| Issue | Why it matters | Recommendation | Priority |
|---|---|---|---|
| Every section repeats one formula: small mono label, two-tone 128px heading, dim paragraph, bordered grid | Nothing stands out and long pages feel automatic | Give each section its own composition; use labels only where they inform | High |
| The infrastructure and metrics sections show fake servers, a "LIVE" badge and sine-wave charts | Software-template decoration, unrelated to music, implies data that does not exist | Remove | High |
| All five inner pages open with the same video from a third-party storage address | Pages are indistinguishable and depend on a host the business does not control | Local artwork, different for each page | High |
| Portraits are small or darkened, while abstract graphics get full-width space | The strongest proof is hidden | Lead with large colour portraits | High |
| Icon in a box beside almost every item | Adds noise without meaning | Use type and spacing instead | Medium |

## 3. User experience and navigation

| Issue | Why it matters | Recommendation | Priority |
|---|---|---|---|
| `artists-apply-form.tsx` simulates submission and reports success | Applicants believe they applied; the business never hears from them | Open a prefilled email now; connect a real endpoint next | Critical |
| No call to action in the homepage hero | Visitors have nowhere to go from the first screen | Two actions: start a release, meet the artists | Critical |
| Pricing, closing and "View all" buttons do nothing or link to `#` | Interested visitors hit a dead end | Link each to its real destination | Critical |
| Footer social links are Twitter, GitHub and LinkedIn, all `#`; the real accounts are Instagram and YouTube | Looks unfinished and loses followers | Link the real accounts | High |
| Navigation has no active state | Visitors cannot tell where they are | Mark the current page visually and with `aria-current` | High |
| Homepage is 15,245px tall on desktop and 19,390px on mobile | Key content is buried under repetition | Reduce 11 sections to about 8 | High |
| Sign-in and sign-up accept anything and open a demo dashboard | Visitors may take example earnings for real | Label demo data clearly; add real authentication before launch | High |
| Annual price is present in code but there is no way to switch to it | Hides a real option | Add a monthly/annual control | Medium |

## 4. Typography

| Issue | Why it matters | Recommendation | Priority |
|---|---|---|---|
| `--font-display` is resolved on `:root`, but its font variable exists only on `<body>` | Instrument Serif downloads and is never displayed | Fix the variable scope and choose the type system deliberately | High |
| Three families load; one is unused and one serves only tiny labels | Extra requests, no benefit | One variable family with its width axis | Medium |
| H1 is about 32px on phones and up to 128px on desktop | Mobile loses the hierarchy entirely | Fluid scale with a strong mobile minimum | High |
| Hero word swaps letter by letter in a permanent animation loop | Hard to read and uses the processor continuously | Static headline | Medium |

## 5. Layout and spacing

| Issue | Why it matters | Recommendation | Priority |
|---|---|---|---|
| Equal 128px+ section padding everywhere | No rhythm; related content drifts apart | Tokenised spacing with tight and loose sections | Medium |
| Mostly centred or equal-column grids | Reads as a template | Asymmetric 12-column layouts | Medium |
| Mobile stacks full desktop content | Very long scrolling, especially on Platforms (11,259px) | Denser lists on small screens | Medium |

## 6. Colour and contrast

| Issue | Measured | Recommendation | Priority |
|---|---|---|---|
| `text-white/30` | 2.6:1 (needs 4.5:1) | Replace with a readable token | High |
| `text-white/40` | 3.8:1 | Same | High |
| `muted-foreground` | 4.3:1, used for most body copy | Lighten to at least 7:1 | High |
| 63 low-opacity white text uses, mostly in auth and dashboard | 1.8 to 4.5:1 | Token sweep | High |
| `#DD9B3F` hardcoded throughout | Cannot be themed or audited | Single accent token | Medium |

Amber on the background measures 8.4:1. White on amber measures only 2.4:1, so amber surfaces need black text.

## 7. Mobile responsiveness

| Issue | Why it matters | Recommendation | Priority |
|---|---|---|---|
| Decorative elements exceed the viewport and are masked by `overflow-x: hidden` | Hides real layout faults | Remove the cause | Medium |
| Navigation and footer links are 20px high | Below the 24px WCAG 2.2 minimum | 44px targets where practical | High |
| Phones download the same 6.4 MB hero video | Slow and costly on mobile data | Smaller file, poster first | High |

## 8. Accessibility

| Issue | Recommendation | Priority |
|---|---|---|
| Closed mobile menu links stay in the tab order; no `aria-expanded`, Escape or scroll lock | Rebuild the menu with proper state and focus handling | High |
| No `prefers-reduced-motion` support anywhere | Global support, and pause control for looping video | High |
| Form labels are not connected to inputs | Associate every label | High |
| No skip link | Add one | Medium |
| FAQ, filters and toggles do not expose their state | `aria-expanded` and `aria-pressed` | Medium |
| The visible sign-in heading on mobile is an H2; the H1 is hidden | One visible H1 at every size | Medium |
| Dashboard icon buttons have no names | Add accessible names | Medium |

## 9. Performance

| Issue | Evidence | Recommendation | Priority |
|---|---|---|---|
| `images.unoptimized: true` | Full-size originals sent to every device; about ten preloaded | Enable optimisation, set `sizes` | High |
| Hero video | 6.4 MB, unused audio, no poster | Re-encode, remove audio, add poster | High |
| Inner page hero | 3.3 MB video from third-party storage | Replace with local images | High |
| Continuous canvas and animation-frame loops | Main-thread work while idle | Remove | Medium |
| Unused `three` packages and duplicate images | Slower installs and deploys | Remove packages; list duplicates | Low |

## 10. SEO

| Issue | Recommendation | Priority |
|---|---|---|
| Canonicals use `8keverest.com`, which redirects (308) to `www.8keverest.com` | Make the primary host and canonicals agree | High |
| Share image is a square logo declared at the wrong size | Proper 1200x630 image | Medium |
| Dashboard pages can be indexed | `noindex` | Medium |
| Sitemap reports every page modified on every build | Drop the false date | Low |
| FAQ has no structured data | Add FAQPage data from the visible questions | Low |
| No privacy policy or terms, though email and phone are collected | Business to supply | High |

## 11. Animation opportunities

Current motion is decorative and constant. Recommended instead:

- One hero moment: the existing golden-tree footage, with a pause control.
- Quiet one-time reveals for images; text is always visible without JavaScript.
- Slow zoom on portraits and underline movement on links.
- Everything off, or instant, under `prefers-reduced-motion`.

No animation library is needed.

## Content that needs a business answer

These appear on the current site and could not be verified. None were added by this audit.

- "150+" is used for both platforms and countries; elsewhere the figure is "130+" platforms and "200+" countries.
- Release time is stated as 24 hours, 24 to 48 hours, and 24 to 48 hours plus 1 to 3 days.
- MP3 is accepted on one page and refused on another.
- Pricing is $0, "one annual plan" and "no recurring fees" in different places.
- "500M+ streams", "#1 independent distributor", "Top Charting Artist", artist listener counts and artist quotes have no source.

## Engineering notes

- `ignoreBuildErrors` hides type errors at build time.
- `npm run lint` cannot run because ESLint is not installed. There are no automated tests.
- `security-section.tsx` is unused and claims SOC 2, ISO, HIPAA and GDPR compliance. It should be deleted.
- `abc.md` contains random characters and is committed.

## Roadmap

1. Foundations: tokens, type, motion, image pipeline.
2. Shared parts: navigation, footer, page hero, buttons, closing call to action.
3. Homepage.
4. Artists, Services, Distribution, Platforms, How it works.
5. Sign-in, sign-up and dashboard accessibility.
6. SEO, cleanup, testing at seven widths, final report.
