# 8K Everest design system

Tokens live in `app/globals.css`. Company details and navigation live in `lib/site.ts`, and artists in `lib/artists.ts`. Change values there, not in individual components.

## Principles

1. **The artists are the show.** Large, full-colour portraits come first. Never fade or tint them behind text.
2. **One accent.** Orange comes from the 8K Everest logo. It marks the main action, the active state and one closing field per page.
3. **Size does the work.** Hierarchy comes from very large condensed type and space, not boxes, badges or icons.
4. **Square and quiet.** Corners are almost square, dividers are single lines, and there are no shadows or glass effects.
5. **Say only what is true.** No figure, quote or award goes on the site without a source.

## Colour

| Token | Value | Use | Contrast on `ground` |
|---|---|---|---|
| `ground` | `#0b0908` | Page background | – |
| `surface` | `#151110` | Alternate sections, form fields | – |
| `surface-raised` | `#1f1a18` | Hover and selected rows | – |
| `bone` | `#f4eee6` | Main text | 17.2 |
| `bone-soft` | `#bdb3a8` | Secondary text | 9.6 |
| `ember` | `#f56a25` | Main action, active state, step numbers | 6.6 |
| `ember-bright` | `#ff8747` | Hover, focus ring | 8.3 |
| `line-strong` | `#8a7d73` | Field and button borders | 5.0 |
| `line` | `#342c28` | Decorative dividers only | 1.5 |
| `ink` | `#0b0908` | Text on orange | 6.6 on `ember` |

- Text on orange is always `ink`. White on orange fails contrast.
- Do not use `line` for a control's border or for text.
- Do not make text lighter with opacity. Use `bone-soft`.
- The shadcn/ui variables (`--primary`, `--card` and so on) map to these tokens.

## Typography

One variable family, **Instrument Sans**, at two widths. `.font-display` sets it at 75% width, weight 600. Body text uses the normal width.

| Class | Size | Line height | Use |
|---|---|---|---|
| `text-display-xl` | 68–272px | 0.84 | Homepage title only |
| `text-display-lg` | 56–160px | 0.93 | Page titles, closing call to action |
| `text-display-md` | 44–92px | 0.94 | Section headings |
| `text-display-sm` | 30–44px | 1.02 | Item headings |
| `text-lead` | 18–22px | 1.5 | Introductions |
| `text-base`, `text-sm` | 16px, 14px | default | Body, supporting text |

Use sentence case for new headings. Avoid small uppercase labels above headings.

## Layout

| Item | Value |
|---|---|
| Container `.wrap` | Up to 1680px, side gutter 20–64px |
| Grid | 12 columns from `lg`; one column below |
| `.section` | 80–176px above and below |
| `.section-tight` | 56–96px, for related content |
| Navigation height | 72px (`--nav-h`) |
| Radius | 2px |

Spacing inside sections uses Tailwind's 4px scale. Breakpoints are Tailwind's defaults: 640, 768, 1024, 1280 and 1536px. Vary column splits between neighbouring sections so that the page does not repeat one layout.

## Images

- **Portraits:** full colour, roughly 4:5 or square, faces clear of text.
- **Engravings** (the orange illustrations): add `.engraving`, which blends their black background into the page. Use at most one behind any heading.
- Use `next/image` with a correct `sizes`. Only the page hero should be prioritised.
- Decorative images take `alt=""`. Portraits use the artist's name.

## Motion

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 180ms | Hover, focus |
| `--dur-base` | 320ms | Menus, panels |
| `--dur-slow` | 900ms | Page title entrance |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | All of the above |

- `.title-in`: page title entrance. `.reveal-image`: image uncovers as it scrolls in. `.drift`: slow zoom tied to scroll.
- The last two are CSS scroll animations. Browsers without support show the finished state.
- With reduced motion on, all of these stop and the hero film stays paused.
- Never hide text while waiting for an animation or script.

## Components

| Component | Use |
|---|---|
| `shared/site-shell` | Navigation, main landmark and footer for public pages |
| `shared/page-hero` | Inner page opening: title lines, description, image, one or two actions |
| `shared/action` | Every link that looks like a button; `actionClass()` gives real buttons the same style |
| `shared/cta-banner` | The single orange closing section |
| `shared/filter-bar` | Category filters with an announced result count |
| `shared/platform-logos` | Streaming service marks |
| `dashboard/dashboard-ui` | `PageHeading`, `Card`, `StatCard`, `BarChart`, `StatusBadge` |

**Buttons.** `primary` is orange and appears once per view. `outline` is the secondary action. `ink` and `inkOutline` are for orange fields.

**Forms.** Use `.control` for inputs, with a visible label above. Validation uses the browser's built-in messages (`required`, `type="email"`, `type="url"`). Link any hint to its field with `aria-describedby`.

**Navigation.** The current page has an orange underline. On small screens the menu fills the screen, closes with Escape and returns focus to its button.

## Accessibility rules

- Text contrast is at least 4.5:1, and control borders at least 3:1.
- Main touch targets are at least 44px high.
- Every page has one `h1`, a skip link and visible focus. Inside `.field-ember` the focus ring turns black.
- Status is never shown by colour alone.
