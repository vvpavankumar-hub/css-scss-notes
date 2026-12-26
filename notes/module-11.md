# Module 11: Performance, Accessibility & Architecture

**Goal:** Write CSS that is fast, usable by everyone and easy to maintain, and explain your decisions like a senior developer.

## Contents
1. Reflow and Repaint
2. Critical CSS
3. CSS Containment (`contain`)
4. `content-visibility`
5. Focus Styles and Accessibility Basics
6. `prefers-reduced-motion`
7. `prefers-color-scheme` and Dark Mode
8. BEM
9. Other Naming and Architecture Methods
10. Core Web Vitals

---

## 1. Reflow and Repaint

### Simple Definition
**Reflow** (also called layout) is the browser recalculating sizes and positions. **Repaint** is redrawing pixels, such as a new color, without necessarily moving anything.

### Real-World Analogy
Moving furniture means replanning the room (reflow). Painting a chair changes only how it looks (repaint).

### Code Example
```js
const rows = document.querySelectorAll('.cart-row');
const list = document.querySelector('.cart-list');

// Bad: read, write, read, write. Forces layout again and again.
rows.forEach((row) => {
  row.style.width = list.offsetWidth + 'px';
});

// Good: read once, then write
const width = list.offsetWidth;
rows.forEach((row) => {
  row.style.width = width + 'px';
});
```
Reading a size right after changing styles makes the browser calculate layout immediately. Doing this repeatedly is called **layout thrashing**.

| Change | Typical cost |
|---|---|
| `width`, `height`, `margin`, `font-size` | Layout, paint, composite |
| `color`, `background`, `box-shadow` | Paint, composite |
| `transform`, `opacity` (animated) | Often composite only |

### Common Mistakes / Gotchas
- `offsetHeight`, `getBoundingClientRect()` and `getComputedStyle()` can force layout.
- `visibility: hidden` keeps its space. `display: none` removes it and triggers layout.
- Images without `width` and `height` cause the page to jump when they load. This is called **layout shift**.

### Interview Corner
**Q1. Reflow vs repaint?**
"Reflow recalculates geometry. Repaint redraws appearance. A reflow is usually followed by a repaint, so it costs more."

**Q2. How do you reduce reflows?**
"I batch DOM reads and writes, toggle a class instead of setting many styles, and animate with transforms."

**Q3. What is layout shift and how do you prevent it?**
"It is content jumping while the page loads. I reserve space with image dimensions or `aspect-ratio`."

---

## 2. Critical CSS

### Simple Definition
**Critical CSS** is the small set of styles needed to draw the first screen. You place it directly in the HTML and load the rest later.

### Real-World Analogy
A restaurant serves water and bread at once while the main course is being cooked.

### Code Example
```html
<head>
  <!-- Needed for the first screen -->
  <style>
    .header { display: flex; height: 64px; }
    .hero   { min-height: 60vh; background: #1f2937; color: #fff; }
  </style>

  <!-- The rest loads without blocking the first paint -->
  <link rel="stylesheet" href="/css/main.css"
        media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="/css/main.css"></noscript>
</head>
```
CSS is **render-blocking**: by default the browser waits for it before showing the page.

### Common Mistakes / Gotchas
- Inlining too much makes every HTML page heavier and cannot be cached separately.
- A strict Content Security Policy (rules limiting what a page may run) can block the inline `onload`.
- Critical CSS goes stale if written by hand. Generate it with a build tool.
- `@import` inside CSS delays loading, because files are discovered one after another.

### Interview Corner
**Q1. Why is CSS render-blocking?**
"The browser avoids showing unstyled content, so it waits for stylesheets before painting."

**Q2. How do you optimize CSS loading?**
"I inline critical styles, load the rest without blocking, split by route, remove unused CSS, minify and compress."

**Q3. Which web metric does critical CSS mainly help?**
"First Contentful Paint, and often Largest Contentful Paint, which measure when content appears."

---

## 3. CSS Containment (`contain`)

### Simple Definition
`contain` tells the browser that an element's inside is independent, so changes there need not affect the rest of the page.

### Real-World Analogy
Closing a room's door while renovating, so the dust stays inside.

### Code Example
```css
/* A frequently updated widget */
.live-price {
  contain: content;           /* layout + paint + style */
}

/* A card in a long product list */
.product-card {
  contain: layout paint;
}

/* Needed for container queries */
.cart-panel {
  container-type: inline-size; /* applies containment on the width axis */
}
```

| Value | Meaning |
|---|---|
| `layout` | Inner layout does not affect outside layout |
| `paint` | Children are not drawn outside the box |
| `size` | Size is calculated without looking at children |
| `content` | `layout paint style` |
| `strict` | `size layout paint style` |

### Common Mistakes / Gotchas
- `paint` clips dropdowns and shadows of children that stick out.
- `size` or `strict` without a set size can collapse the element to zero.
- Do not add it everywhere. Measure first.

### Interview Corner
**Q1. What does `contain` do?**
"It limits how far the browser's layout and paint work spreads, which can improve rendering."

**Q2. Difference between `content` and `strict`?**
"`strict` also includes size containment, so the element needs an explicit size."

**Q3. When would you use it?**
"On independent, repeated or often-updating parts, such as cards and widgets."

---

## 4. `content-visibility`

### Simple Definition
`content-visibility: auto` lets the browser skip rendering content that is off screen until it is needed.

### Real-World Analogy
A theatre lights only the stage in use, not every room in the building.

### Code Example
```css
/* Long sections further down a shop page */
.reviews-section,
.related-products {
  content-visibility: auto;
  contain-intrinsic-size: auto 600px; /* estimated height placeholder */
}
```

### Common Mistakes / Gotchas
- Without `contain-intrinsic-size`, the scrollbar jumps as content renders.
- Do not use it on content visible at first load.
- `hidden` hides content from screen readers and find-in-page. `auto` keeps it available.
- It saves rendering work, not downloading. Use lazy loading for images.

### Interview Corner
**Q1. `content-visibility: auto` vs `display: none`?**
"`auto` only skips rendering while off screen and the content stays accessible. `display: none` removes it from layout and from screen readers."

**Q2. Why set `contain-intrinsic-size`?**
"To reserve an estimated space and avoid scroll jumps."

**Q3. How is it different from virtual scrolling?**
"Virtual scrolling removes elements from the DOM. `content-visibility` keeps them and skips their rendering."

---

## 5. Focus Styles and Accessibility Basics

### Simple Definition
A **focus style** shows which element the keyboard is currently on. **Accessibility** means everyone can use the site, including people with disabilities.

### Real-World Analogy
The cursor in a form: without it, you do not know where your typing will go.

### Code Example
```css
/* Visible ring for keyboard users */
:focus-visible {
  outline: 3px solid #f59e0b;
  outline-offset: 2px;
}

/* Hidden visually, still read by screen readers */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.btn-icon {
  min-width: 44px;   /* comfortable touch target */
  min-height: 44px;
}
```
```html
<button class="btn-icon" type="button">
  <svg aria-hidden="true"><!-- trash icon --></svg>
  <span class="sr-only">Remove item</span>
</button>
```
**WCAG** (Web Content Accessibility Guidelines) is the common standard. At level AA, normal text needs a contrast of 4.5:1 and large text 3:1.

### Common Mistakes / Gotchas
- `outline: none` without a replacement leaves keyboard users lost.
- Showing errors with color only. Add text or an icon.
- `order` and `row-reverse` change the visual order, not the keyboard order.
- Using a clickable `<div>` instead of a `<button>`.

### Interview Corner
**Q1. `:focus` vs `:focus-visible`?**
"`:focus` matches whenever an element has focus. `:focus-visible` matches when the browser decides a visible indicator is useful, typically for keyboard use."

**Q2. How do you hide text visually but keep it for screen readers?**
"With a screen-reader-only class. `display: none` would hide it from them too."

**Q3. How do you test accessibility?**
"I navigate with the keyboard only, try a screen reader, check contrast, zoom to 200% and run tools such as Lighthouse or axe."

---

## 6. `prefers-reduced-motion`

### Simple Definition
A media query that detects whether the user asked their system to reduce movement.

### Real-World Analogy
A passenger who gets motion sickness asks the driver to go gently.

### Code Example
```css
/* Add motion only for people who have not asked to reduce it */
.cart-drawer { transition: none; }

@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
  .cart-drawer { transition: translate 0.3s ease; }
}
```
```js
// Check the same setting before a JavaScript animation
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
```

### Common Mistakes / Gotchas
- Reduced does not mean none. A gentle fade is usually fine.
- Forgetting JavaScript animations, autoplaying carousels and videos.
- `transition: none` can stop `transitionend` from firing and break code that waits for it.

### Interview Corner
**Q1. Why respect this setting?**
"Large movements can cause dizziness or nausea for people with vestibular (balance) disorders."

**Q2. Which pattern do you prefer?**
"Motion inside `no-preference`, so the calm version is the default."

**Q3. How do you test it?**
"I turn on the operating system setting, or emulate it in the browser's developer tools."

---

## 7. `prefers-color-scheme` and Dark Mode

### Simple Definition
`prefers-color-scheme` detects whether the user prefers a light or dark theme.

### Real-World Analogy
A phone that switches to night mode to match your habit.

### Code Example
```css
:root {
  color-scheme: light dark;   /* follow the system by default */
  --bg:   light-dark(#ffffff, #111827);
  --text: light-dark(#111827, #f9fafb);
}

/* The user's own choice overrides the system */
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }

body {
  background: var(--bg);
  color: var(--text);
}
```
```html
<!-- In <head>, before the page paints, to avoid a flash -->
<script>
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.dataset.theme = saved;
</script>
```
`light-dark()` picks the first color in light mode and the second in dark mode. For older browsers, override the variables inside `@media (prefers-color-scheme: dark)`.

### Common Mistakes / Gotchas
- Applying the saved theme late causes a white flash.
- Without `color-scheme`, scrollbars and form controls may stay light.
- Pure white on pure black can be tiring. Use softer shades.
- Re-check contrast, shadows and images in both themes.

### Interview Corner
**Q1. How do you implement dark mode?**
"Color variables, the system preference as default, a manual toggle using a data attribute, and the choice saved in storage."

**Q2. What does `color-scheme` do?**
"It tells the browser which themes the page supports, so built-in controls match."

**Q3. How do you avoid the theme flash?**
"I set the theme with a small script in the head, or render it on the server using a cookie."

---

## 8. BEM

### Simple Definition
**BEM** (Block, Element, Modifier) is a naming method: `block__element--modifier`.

### Real-World Analogy
A home address: building, then flat, then a note such as "renovated".

### Code Example
```css
.product-card { padding: 1rem; }              /* Block: standalone part */
.product-card__title { font-size: 1.25rem; }  /* Element: piece of a block */
.product-card__price { font-weight: 700; }
.product-card--featured {                     /* Modifier: a variation */
  border: 2px solid #4f46e5;
}
```
```html
<article class="product-card product-card--featured">
  <h3 class="product-card__title">Headphones</h3>
  <p class="product-card__price">₹2,499</p>
</article>
```

### Common Mistakes / Gotchas
- Chaining elements such as `card__body__title`. Use `card__title`.
- Using a modifier without the base class.
- Using BEM for state that changes constantly. Classes such as `is-open` or ARIA attributes are often clearer.

### Interview Corner
**Q1. Why use BEM?**
"Names show the relationship, specificity stays low and styles do not leak."

**Q2. Element vs modifier?**
"An element is a part of the block. A modifier is a different version or state."

**Q3. Do you need BEM with CSS Modules?**
"Much less, because class names are scoped to the file. Clear naming still helps."

---

## 9. Other Naming and Architecture Methods

### Simple Definition
**CSS architecture** is the plan for how styles are named, grouped and ordered.

### Real-World Analogy
Different ways to organise a library: by subject, by size or by how often books are borrowed.

### Code Example
```css
/* OOCSS: separate structure from appearance */
.btn { padding: 0.5rem 1rem; border-radius: 6px; }
.skin-primary { background: #4f46e5; color: #fff; }

/* Utility-first: one class, one job */
.flex { display: flex; }
.gap-4 { gap: 1rem; }

/* ITCSS-style order, from general to specific, using layers */
@layer settings, generic, elements, objects, components, utilities;
```

| Method | Core idea |
|---|---|
| **OOCSS** | Reusable objects; structure separate from skin |
| **SMACSS** | Categories: base, layout, module, state, theme |
| **ITCSS** | Layers ordered from low to high specificity |
| **Utility-first** | Small single-purpose classes, as in Tailwind |
| **CSS-in-JS** | Styles written in JavaScript, scoped to components |

### Common Mistakes / Gotchas
- Mixing several methods with no written rule.
- Choosing by fashion instead of team size and project needs.
- Relying on `!important` to fix an architecture problem.

### Interview Corner
**Q1. How do you organise CSS in a large app?**
"Design tokens, a layer order, component-scoped styles, low specificity and a linter such as Stylelint."

**Q2. Pros and cons of utility-first CSS?**
"Fast and consistent with little unused CSS, but the HTML gets crowded and the class names must be learned."

**Q3. How would you refactor messy legacy CSS?**
"I add visual regression tests, wrap old styles in a low-priority layer, then migrate one component at a time."

---

## 10. Core Web Vitals

### Simple Definition
**Core Web Vitals** are Google's three user experience measures: **LCP** (Largest Contentful Paint, loading), **INP** (Interaction to Next Paint, responsiveness) and **CLS** (Cumulative Layout Shift, visual stability).

### Real-World Analogy
Judging a restaurant by how soon the food arrives, how quickly the waiter responds and whether the table wobbles.

### Code Example
| Metric | Good | CSS can help by |
|---|---|---|
| LCP | 2.5 s or less | Inlining critical CSS, reducing render-blocking files |
| INP | 200 ms or less | Reducing expensive style and layout work |
| CLS | 0.1 or less | Reserving space for images, ads and fonts |

```css
.product-photo { width: 100%; height: auto; aspect-ratio: 4 / 3; }
.ad-slot       { min-height: 250px; }  /* space held before it loads */
```

### Common Mistakes / Gotchas
- Testing only on a fast laptop. The targets are judged at the 75th percentile of real visits.
- Quoting FID. INP replaced it in 2024.
- Lazy-loading the LCP image.

### Interview Corner
**Q1. Name the Core Web Vitals.**
"LCP for loading, INP for responsiveness and CLS for visual stability."

**Q2. Lab data vs field data?**
"Lab data comes from a controlled test such as Lighthouse. Field data comes from real users."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Reflow & repaint | Batch reads and writes; animate `transform` and `opacity` |
| 2 | Loading & rendering | Inline critical CSS; `contain` isolates; `content-visibility` skips off-screen work |
| 3 | Focus & accessibility | Never remove focus without a replacement; text contrast 4.5:1 |
| 4 | User preferences | Respect reduced motion; `color-scheme` plus variables for dark mode |
| 5 | Architecture | BEM is `block__element--modifier`; keep specificity low and be consistent |
| 6 | Core Web Vitals | LCP 2.5 s, INP 200 ms, CLS 0.1 or less |

---

## Practice Task

**Fix this code.** Find the problems first.
```css
*:focus { outline: none; }

.toast {
  position: fixed;
  right: 1rem;
  bottom: -100px;
  transition: bottom 0.3s;
}
.toast.show { bottom: 1rem; }

#shop .cart .btn.red { background: red !important; }
```

**Answer:** The focus ring is removed, `bottom` causes layout work, motion preference is ignored, and specificity is far too high.
```css
:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }

.toast {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  translate: 0 calc(100% + 1rem);
  visibility: hidden;
}
.toast.show { translate: 0 0; visibility: visible; }

@media (prefers-reduced-motion: no-preference) {
  .toast { transition: translate 0.3s, visibility 0.3s; }
}

.btn--danger { background: #b91c1c; color: #fff; }
```
In the HTML, replace the classes `btn red` with `btn btn--danger`.

---

**Next:** Module 12: SCSS Basics
