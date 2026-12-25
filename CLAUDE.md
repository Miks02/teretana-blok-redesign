# Teretana Blok

One-page marketing site for Teretana Blok, a gym in Novi Beograd (current site: teretana.rs). The design is finished. The job is to rebuild it in Astro, pixel-close, with the simplest code that works.

## Design source

- `design/index.html` is the source of truth for copy, sizes, colors, spacing and motion. Open it in a browser. It runs on its own.
- `design/desktop.jpg` (1440 px) and `design/mobile.jpg` (390 px) are full-page screenshots for comparison.
- Copy values from it, not its code. It uses inline styles, short class names and `!important`. None of that belongs in the project.
- Do not redesign, add sections or change copy unless asked.

## Stack

- Astro 7, static output, no UI framework (no React, Vue, Alpine, jQuery).
- Tailwind CSS 4 through `@tailwindcss/vite`. Design tokens live in `@theme` in `src/styles/global.css`.
- `@astrojs/sitemap`.
- Ask before adding any other dependency.

## Rules

1. **No comments in code.** None in `.astro`, `.js`, `.ts` or `.css`. If something needs explaining, rename it or split it.
2. **Simplest solution wins.** HTML first, then CSS, then JavaScript. No abstractions for things used once. No classes, state managers, custom elements or helper libraries.
3. **Small components.** One section per component. Extract a UI component when the same markup appears twice.
4. **All images go through `<Image />`** from `astro:assets`. No raw `<img>`.
5. **No visible text hardcoded in components.** It comes from `src/locales`.
6. **Readable names.** `menuToggle`, not `mt`. `isOpen`, not `o`.

## Structure

```
src/
  assets/
    images/
    icons/
    map.svg
  components/
    layout/      Header, MobileMenu, Footer
    sections/    Hero, Services, Equipment, Brands, Offers, Classes, Sports, Prices, Contact
    ui/          Button, SectionTitle, ServiceCard, PhotoCard, PriceList, FormField, OpenStatus
  data/          site.ts
  layouts/       BaseLayout.astro
  locales/       one file per section
  pages/         index.astro
  scripts/       menu.js, header.js, nav.js, status.js
  styles/        global.css
```

`index.astro` only imports sections and puts them in order. Section ids stay as they are, because old links and the menu use them: `teretana`, `aerobik`, `sport`, `clanarine`, `kontakt`. Put the id on the `<section>` and use `scroll-margin-top` for the sticky header.

## Content

Only Serbian (Latin script) is live. Do not build routing, a language switcher or an i18n library. Every locale file has the keys `sr` and `en`, and `en` stays empty for now:

```ts
export const hero = {
  sr: {
    title: 'Treniraj svaki dan. I nedeljom.',
    imageAlt: 'Devojke trče na trakama u teretani, slikane sa strane',
  },
  en: {},
}
```

```astro
---
import { hero } from '../../locales/hero'

const text = hero.sr
---

<h1>{text.title}</h1>
```

- Lists (services, classes, prices, equipment) are arrays in the locale files, rendered with `.map()` in the template.
- Facts that are the same in every language go in `src/data/site.ts`: phone, map link, coordinates, opening hour, closing hour, site URL. Never repeat them elsewhere.
- Alt texts, `aria-label`s and form labels are content too.
- Copy prices and class times exactly from the design. Never invent or round them.
- `<html lang="sr-Latn">`.

## Images and icons

```astro
---
import { Image } from 'astro:assets'
import heroImage from '../../assets/images/hero-treadmill.jpg'
---

<Image src={heroImage} alt={text.imageAlt} layout="full-width" priority class="h-full object-cover" />
```

- Set `image: { layout: 'constrained' }` in `astro.config.mjs`. Use `layout="full-width"` only for `hero-treadmill`, `dumbbells` and `building-night`.
- For all other photos pass `width` with the largest size shown on screen, so the browser does not download more than it needs.
- `priority` goes on the hero image only.
- Photos with text over them are an `<Image />` with `object-cover` and an overlay `<div>`, not a CSS background. The one exception is `grain.png`, a repeating texture used from CSS.
- Import SVG files as components: `import PhoneIcon from '../../assets/icons/phone.svg'`, then `<PhoneIcon class="size-5" aria-hidden="true" />`. They use `currentColor`.
- `map.svg` must be rendered as a component, so its street names use the site font. The pin is separate markup on top of it, as in the design. Hide `.street-minor` below 640 px.
- The "© OpenStreetMap" link on the map is a license requirement. Never remove it.

## JavaScript

The whole site needs four small scripts, and no more without asking:

| File | Job |
| --- | --- |
| `menu.js` | open and close the mobile menu |
| `header.js` | solid header after 48 px of scroll |
| `nav.js` | underline the menu link of the current section |
| `status.js` | "open until" text |

Everything else is CSS: hover effects, floating form labels, the brand marquee, page-load and scroll animations.

- Plain `.js` files in `src/scripts`, loaded from the component that needs them with `<script src="../../scripts/menu.js"></script>`.
- **Use event delegation.** One listener on `document` with `event.target.closest()`. Do not loop over elements to attach listeners.
- Select elements with `data-*` attributes, never with styling classes.
- State lives in the DOM: `hidden`, `aria-expanded`, one state class.
- Where a loop is unavoidable, as with `IntersectionObserver`, use `for...of`, not `forEach`.
- Early returns instead of nested conditions. No nested ternaries.
- The page must be fully readable with JavaScript turned off.

This is the expected level of complexity:

```js
const menu = document.querySelector('[data-menu]')
const menuToggle = document.querySelector('[data-menu-toggle]')

document.addEventListener('click', (event) => {
  const clickedToggle = event.target.closest('[data-menu-toggle]')
  const isOpen = clickedToggle ? menu.hidden : false

  menu.hidden = !isOpen
  menuToggle.setAttribute('aria-expanded', isOpen)
})
```

```js
const header = document.querySelector('[data-header]')

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 48)
}

window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()
```

- The menu button keeps one constant `aria-label`. `aria-expanded` tells the state, and CSS swaps the menu and close icons from it.
- `status.js` reads the hour in the `Europe/Belgrade` time zone. The three possible texts come from the locale file through `data-*` attributes on the element. The HTML contains the plain opening hours as a fallback.

## Styling

| Token | Value | Use |
| --- | --- | --- |
| `brand` | `#983237` | page background |
| `brand-deep` | `#74212a` | darker sections, form, map card |
| `brand-header` | `#6e1f24` | header after scroll |
| `brand-card` | `#b4343c` | service cards, All inclusive |
| `brand-card-hover` | `#c23c45` | service card hover, map pin |
| `brand-field` | `#5f1a22` | form fields |
| `brand-ink` | `#7c2529` | text on sand buttons |
| `sand` | `#ecd9c3` | light panels, main buttons |
| `sand-light` | `#f3dcc2` | accents on red |
| `cream` | `#faf3ea` | price cards |
| `ink` | `#232427` | text on light panels, classes panel |
| `night` | `#12090b` | footer |

- Text on red is white. No white cards on the red background.
- Radius: 6 px for buttons and fields, 10 px for cards and photos, 14 to 22 px for the big panels.
- Content width 1280 px with 24 px side padding. The layout changes at 940 px and 640 px.
- Montserrat through the Astro Fonts API (`fontProviders.fontsource()`), self-hosted. Subsets must be `latin` and `latin-ext`, or č, ć, š, ž and đ fall back to another font.
- Scroll reveal is CSS only: `animation-timeline: view()` inside `@supports`. Browsers without it show the content with no animation.
- All motion is off under `prefers-reduced-motion: reduce`.
- Use Tailwind utilities in the markup. Put CSS in a component `<style>` only for what utilities make unreadable, such as masks, layered gradients and floating labels.

## Accessibility

- One `<h1>`, then headings in order.
- Real `<button>`, `<a>`, `<label>` and `<table>` elements.
- Visible keyboard focus everywhere. The custom form focus style counts.
- Text contrast at least 4.5:1.

## SEO

- `BaseLayout` takes `title` and `description` and sets the canonical URL, Open Graph tags and image.
- JSON-LD of type `ExerciseGym`, built from `site.ts`: name, address, phone, coordinates, opening hours. No ratings or reviews.
- While the site is a demo, it has `<meta name="robots" content="noindex">`, controlled by `isLive: false` in `site.ts`. Do not also block it in `robots.txt`, because crawlers must be able to read the tag.
- The old URLs must keep working as 301 redirects, set at the host:

| Old | New |
| --- | --- |
| `/teretana.html` | `/#teretana` |
| `/aerobik.html` | `/#aerobik` |
| `/spa.html` | `/#sport` |
| `/odbojka_na_pesku_stoni_tenis.html` | `/#sport` |
| `/teretana_kontakt.html` | `/#kontakt` |
| `/cenovnik.pdf` | `/#clanarine` |
| `/raspored.pdf` | `/#aerobik` |
| `/akcija.pdf` | `/` |

## Not decided yet

Ask, do not guess:

- Where the contact form sends messages. Until then, build the form without a fake success message.
- Hosting.
- What the two beach volleyball prices (700/900 and 1200/1500) mean. Show them as they are.
- Holiday opening hours, which the open status does not know about.

## Workflow

Build in this order, one step at a time: setup and tokens, layout, Hero, then the sections from top to bottom, then SEO.

A step is done when:

- `npx astro check` and `npm run build` pass
- the section matches the screenshots at 1440 px and 390 px, with no horizontal scroll at 320 px
- there are no comments, unused files or `console.log` calls
