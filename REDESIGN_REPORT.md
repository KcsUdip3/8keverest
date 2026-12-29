# 8K Everest redesign report

28 December 2026

All five public pages, the homepage, sign-in, sign-up and the nine dashboard pages have been redesigned. Every route still works, the production build passes, and no layout breaks at any of the seven tested widths. The work is in the working tree and has not been committed or deployed.

**Before launch, the business needs to:**

1. Confirm the claims in section 10, especially "150+ platforms", delivery time and pricing.
2. Supply a privacy policy and terms. The site collects contact details and links to neither.
3. Decide when to connect real accounts. Sign-in and the dashboard are still a demonstration, as they were before.

## 1. Audit summary

The full audit is in `AUDIT.md`. The main problems were:

- The artist application form showed a success message but sent nothing.
- The homepage hero had no call to action, and the pricing and closing buttons did nothing.
- Pricing sold "Custom LLM routing" and "On-premise deployment", which are not this business. One section showed invented servers and live data.
- The display typeface was downloaded but never appeared.
- Images were not optimised, the hero film was 6.4 MB, and much of the text failed contrast.

The brief describes a motion picture company, but the site sells music distribution and artist services. The redesign follows the site and uses the real artist roster as its portfolio. No films, clients or credits were invented.

## 2. New creative direction

The direction is cinematic and editorial: warm black, very large condensed headlines, full-colour artist portraits, and one orange taken from the logo. Existing artwork stays, including the golden tree film and the orange engravings. Cards, badges, glass effects and most icons are gone. The rules are in `DESIGN_SYSTEM.md`.

## 3. Pages and sections improved

| Page | Main changes |
|---|---|
| Home | New hero with two working actions and a pause control; then artists, offer, steps, support, stores, quotes and pricing. About 27% shorter on desktop and 37% shorter on mobile |
| Artists | Portrait-led opening, working roster filters, repaired application form |
| Services | Clearer service list and comparison |
| Distribution | Features, steps and store list; royalty calculator kept |
| Platforms | Filterable directory in place of a very long card grid; delivery times as a table |
| How it works | Numbered timeline, checklist and FAQ |
| Sign-in, sign-up | Simpler form with an artist portrait; email or phone |
| Dashboard | Restyled throughout; catalogue search and status filters now work |
| Navigation, footer | Current page marked, full-screen mobile menu, real contact details |

Buttons that led nowhere on the public pages now go to sign-up. The application form opens a completed email to `info@8keverest.com`, because the site has no server to receive it.

**Removed because no source could be found:** "500M+ streams", "50K+ releases", "#1 independent distributor", artist listener counts, and the 24/7 statistic on sign-in. The listener counts remain in `lib/artists.ts`, not shown, in case they can be confirmed.

## 4. Components refactored

- Navigation, footer and closing call to action.
- All sections of the five inner pages.
- Sign-in form, dashboard frame and dashboard building blocks.
- Company details and artists moved into `lib/site.ts` and `lib/artists.ts`, so each fact is edited once.

22 superseded files were deleted, including the old homepage sections, an unused security section claiming SOC 2 and HIPAA compliance, and a second stylesheet. All are recoverable from git.

## 5. New components

- `components/home/`: eight homepage sections.
- `components/shared/`: `site-shell`, `action`, `filter-bar`, `platform-logos`. `page-hero` was rebuilt.
- `components/dashboard/music-catalog.tsx`: search and filters.

## 6. Animation improvements

- The constant canvas and scrolling effects were removed.
- Motion is now a short title entrance, images uncovering on scroll, and a slow zoom on portraits. It is all CSS, with no animation library.
- The hero film has a pause button.
- With reduced motion on, animation stops and the film starts paused.

## 7. Performance improvements

| Item | Before | After |
|---|---|---|
| Hero film | 6.4 MB with an unused audio track | 1.9 MB, silent, with a still image |
| Inner page hero | 3.3 MB film from another company's storage | Local optimised image |
| Images | Originals sent to every device | AVIF or WebP at the right size |
| `three`, `@react-three/fiber`, `geist` | Installed | Removed |

Measured on the new production build:

| Page | Excluding film, on load | Excluding film, after scrolling | Layout shift |
|---|---|---|---|
| Home, 390px | about 500 KB | about 870 KB | 0 |
| Home, 1440px | about 570 KB | about 1.0 MB | 0 |
| Services, 390px | about 330 KB | about 540 KB | 0 |

These were measured on a local server. Real loading speed needs checking after deployment.

## 8. SEO and accessibility improvements

**SEO**

- New 1200×630 share image, present on all public pages.
- Main address set to `https://www.8keverest.com`, because the bare domain redirects there.
- FAQ structured data, corrected sitemap, and dashboard pages hidden from search engines.

**Accessibility**

- Main text contrast is now 17:1 and secondary text 9.6:1. Some text was previously as low as 2.4:1.
- Skip link, visible focus and one main heading on every page.
- Menus close with Escape and return focus. Filters announce their result count.
- Main touch targets are at least 44px high.

This was not a formal WCAG audit, and no screen reader testing was done.

## 9. Testing results

| Check | Result |
|---|---|
| Type check | Pass. The build no longer ignores type errors |
| Production build | Pass, 24 of 24 pages |
| 17 routes at 360, 390, 430, 768, 1024, 1440 and 1920px | 119 of 119: no sideways scrolling, no broken images, one main heading each |
| Interaction checks in Chrome | 18 of 18: menus, focus, filters, calculator, FAQ, forms, demo sign-in, search, reduced motion |
| Lint | **Not run.** The script exists, but ESLint is not installed |
| Automated tests | **None exist** in the project |
| Safari, Firefox, physical phones | **Not tested** |

The only browser error was a missing Vercel Analytics script, which exists only when the site is hosted on Vercel.

## 10. Remaining issues and recommendations

**Questions for the business**

| Topic | What the site says now |
|---|---|
| Platform count | "150+" in most places; "and 130+ more" in one list |
| Countries | "200+" in the platform page description |
| Delivery time | "24–48 hours" on Home and Distribution; 12 to 72 hours, depending on the store, on Platforms |
| Audio formats | MP3 accepted on Distribution; WAV and FLAC only in the FAQ |
| Price | "$0", "one annual plan" and "without recurring subscription fees" |
| Strong claims | "Guarantees your music arrives on time", "industry-leading delivery speeds", "faster than anywhere else" |
| Artist quotes and descriptions | Kept from the original site. Please confirm each artist approved them |

**Needed from the business**

- A larger photo of Anxmus. The current one is only 160×160 pixels.
- Privacy policy and terms.

**Development work**

1. Connect real accounts and data. Any sign-in details currently open the demo dashboard, which shows sample figures.
2. Send applications to a server or form service instead of the visitor's email app.
3. Finish the dashboard controls that still do nothing: notifications, statement download, artwork and audio upload in a new release, and help search and topics.
4. Install ESLint and add tests for sign-up, application and release creation.
5. Remove unused files once confirmed: duplicate images in `public/images`, the original `herosection.mp4`, `public/fonts`, and the `components/ui` kit, which no page uses. `reacheverywhere.jpeg` has "130+" drawn into it, so avoid using it.
6. `abc.md` contains random letters and can probably be deleted.
