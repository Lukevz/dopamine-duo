# Style notes

The homepage uses the old site’s palette as the base, Space Grotesk, and the thick black outlines from that build. Lime from the approved mockup is only a small accent. This file records what the old site actually was, what this page uses, and where they clash.

## Where the old values came from

- Git: `28a3ccb67e8f2b58ee206ab995022caac5c4d163` on `main` (merge of `feature/angie-theme`, commit message “installed Angie theme”).
- Still live at https://www.dopamineduo.com and https://dopamine-duo.vercel.app while this branch is unmerged.
- The document title on that build is **Angie Portfolio**.

That build is a stock template with Dopamine Duo pasted into a few fields. Evidence:

- The branch and commit are named for the Angie theme. `src/sample.ts` still defaults the author to “Angela” / “angie” and the hero to “I build top notch websites”.
- The README in that commit is the TinaCMS + Astro starter.
- Services, stats (“50+ projects”, “120% Client ROI”), portfolio tiles, and reviews are placeholder copy. Portfolio and review photos are Pexels stock.
- The call-to-action block is turned off (`enabled: false`).

## CSS variables

Set on `:root` in `src/layouts/Layout.astro`, and confirmed in the live stylesheet:

| Token | Hex | Where it showed up |
| --- | --- | --- |
| `--main-bg` | `#FEFFF0` | Page background |
| `--blue` | `#BAE6FF` | Pill buttons (“Free Resources”) |
| `--yellow` | `#FFDC58` | Half-height highlight behind a word, nav hover underline, idea-bulb sticker |

Black and white were Tailwind tokens: `--color-black: #000`, `--color-white: #fff`. Card shadows used `#0000004d` (black at 30% opacity).

Other colors lived in decorative SVGs, not in the variables:

| Hex | Where |
| --- | --- |
| `#F3ABCB` | Pink star and the hero doodle |
| `#FF6258` | Red star, UI service icon |
| `#BAE6FF` | Blue star card (same as `--blue`) |
| `#FFDC58` | Idea bulb |
| `#231F20` | Bulb line art |
| `#0C0C0C` | Small logo star |
| `#61BCFF` | Prototyping icon |
| `#C5A1FF` | Wireframing icon |
| `#23BDEE`, `#F88C3D`, `#545567`, `#595959` | Unused item doodles |
| `#FDFDFD` | Arrow stroke |

Gray text on the blog list used Tailwind gray (`oklch` gray-100, gray-500, gray-700), not a brand hex.

## Fonts

- **Space Grotesk**, weights 300–700, from Google Fonts: `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap`
- Applied on `html, body` as `"Space Grotesk", sans-serif`.
- Weights the template asked for: 500 (`font-medium`), 700 (`font-bold`), 900 (`font-black`). The font file only includes up to 700, so 900 was a browser synthesis.
- The button class `text-md` is not a Tailwind size, and the built CSS had no rule for it.
- **Remix Icon 4.6.0** from `https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css` (menu, footer, blog actions).
- `public/fonts/atkinson-bold.woff` and `atkinson-regular.woff` were in the repo and referenced nowhere.

## Type scale

Body copy followed the browser default, 16px, with a line-height of 1.5. Component sizes, from the built Tailwind CSS:

| Class | Size | Line-height | Used for |
| --- | --- | --- | --- |
| `text-sm` | 0.875rem | 1.25 / 0.875 | Stats labels, blog dates |
| `text-lg` | 1.125rem | 1.75 / 1.125 | Call-to-action paragraph |
| `text-xl` | 1.25rem | 1.75 / 1.25 | Hero intro, card titles, footer wordmark |
| `text-2xl` | 1.5rem | 2 / 1.5 | Marquee, stat numbers, mobile menu |
| `text-3xl` | 1.875rem | 1.2 | Section headings |
| `text-4xl` | 2.25rem | 2.5 / 2.25 | Portfolio and post titles |
| `text-5xl` | 3rem | 1 | Hero heading, blog index title |

## Spacing, radius, borders

Tailwind’s spacing unit was `0.25rem`. Recurring steps: 0.5rem, 0.75rem, 1rem, 1.25rem, 1.5rem, 1.75rem, 2rem, 2.5rem, then large section pads of 5rem, 6.25rem, 7.5rem, and 10rem.

Content widths: hero and services `56rem`, portfolio and footer and blog `48rem`, nav bar `36rem` (310px under that on small screens).

Radius: cards were square. Pill buttons, the round avatar, and the decorative “bars” used `border-radius: 9999px` (`rounded-full`).

Borders: 2px and **3px** solid black on the nav, hero frame, buttons, and post card. Footer used a 4px top border.

Shadows: `4px 4px 0 rgba(0,0,0,0.3)` on portfolio and blog rows, `6px 6px 0` on reviews, `8px 8px 0` on the call-to-action card.

## Layout patterns

- **Nav:** a centered white bar, 3px black border, tiny corner squares, pink stars in the header margin. Links get a yellow bar on hover. Mobile opens a full-screen white menu. Items were About, Blog, Follow.
- **Hero:** two columns (60/40) inside a 56rem wrap. Left: doodle, 3rem medium heading, yellow block behind one word, 1.25rem intro, blue pill button. Right: white frame, 3:4 photo, sticker SVGs.
- **Marquee:** black band, white 1.5rem words, looping.
- **Services:** a ruled grid, 2px black lines, icon plus title plus line.
- **Cards:** white, 2px black border, hard shadow on hover.
- **Footer:** three columns, star logo, copyright, Remix social icons.

## What this page uses

| Role | Value |
| --- | --- |
| Page background | `#FEFFF0` |
| Text and 3px outlines | `#000` |
| Main accent | `#FFDC58` (headline mark, pull quote, travel lead card, “Coming soon” label, link hover) |
| Sky blue | `#BAE6FF` (travel band, Luke’s card) |
| Star pink | `#F3ABCB` (star SVGs, coming-soon band) |
| Supporting lime | `#ccd858` (check dots, a stripe on the pull quote) |
| Cards | `#fff` |
| Guide band | `#000` background, `#FEFFF0` text, `#FFDC58` heading |
| Font | Space Grotesk 300–700, same Google Fonts URL as the old site |
| Headings | weight 700. Weight 900 is not used, because the font file stops at 700 |
| Photo | `public/claire-luke-beach.jpg`, full frame, above the headline, 3px black border, hard black shadow |
| Logo | Claire’s Duo head logo, not the template star |

Section padding is about 4.5rem on wide screens and 3.1rem on small ones. The content column maxes out at 1120px. Cards use the mockup’s rounded corners (18–28px) with the old site’s 3px black border and a solid `8px 8px 0 #000` shadow.

## Clashes

1. **Template, not a Duo brand system.** The old page is the Angie portfolio theme. Its title is “Angie Portfolio”. Most sections are still placeholder services, stock photos, and fake reviews. This page does not carry those sections over.
2. **Lime is not in the old palette.** `#ccd858` comes from mockup v2 (`--lime`). Here it is only the check dots and the stripe on the yellow quote. It is not a section background.
3. **Mockup colors that are not on this page:** Poppins, teal `#85b3bd`, navy `#211d49`, periwinkle `#6f87c8`, mockup pink `#e9a8c4`, and the mockup’s slightly different cream `#fffdf6`. The live cream is the old `#FEFFF0`. The live pink is the old star `#F3ABCB`.
4. **The old wordmark was a black star plus the name.** This page uses Claire’s Duo head logo. The pink star is decoration only.
5. **The old hero photo was a framed 3:4 crop with stickers.** This hero is the beach portrait, uncropped, above the headline. The Canva couple graphic (`couple-bubbles.png`) is not used.
6. **Old cards were square.** This page keeps the mockup’s rounded cards, with the old 3px black stroke.
7. **Old shadows were 30% black.** These shadows are solid black, closer to the mockup’s sticker shadow, so they read with the 3px outline.
8. **The old site asked for font-weight 900.** Space Grotesk on this page stops at 700.
9. **Atkinson and Remix Icon** were on the old build. Neither is loaded here.
10. **Mockup pieces that are not on the page:** grey placeholder boxes, the email form, the price line, `#` buttons, the “100+ pages” line, and the full-bleed lime sample band. The playbook says “Coming soon” and is not a link.
11. **Names and the date.** Her bio says “ADHD Home Office Guide” and “June 2024”. The heading uses “ADHD Home Office Playbook” from the mockup. The date is unchanged. Notes are in `content/homepage-draft.md`.
12. **The flight-to-Vancouver paragraph** is in the content draft and not on the page.
