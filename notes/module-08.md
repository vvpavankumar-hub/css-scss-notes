# Module 8: Responsive Design

**Goal:** Make one codebase work well on phones, tablets and large screens.

## Contents
1. Responsive Design and the Viewport Meta Tag
2. Mobile-First Approach
3. Media Queries
4. Breakpoints and Fluid Layouts
5. Container Queries
6. Responsive Images
7. Touch, Hover and Wide Content
8. Quick Revision Cheat Sheet

---

## 1. Responsive Design and the Viewport Meta Tag

### Simple Definition
Responsive design means a page **adapts** to the space it has. The viewport meta tag tells mobile browsers to use the device's width instead of pretending to be a wide desktop screen.

### Real-World Analogy
Water takes the shape of whatever glass you pour it into.

### Code Example
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### Common Mistakes / Gotchas
- Leaving out the tag, so the page looks tiny on phones.
- Adding `user-scalable=no` or `maximum-scale=1`. It can block zooming for people who need it.

### Interview Corner
**Q1. What does the viewport meta tag do?**
"It sets the layout width to the device width and the initial zoom to 1, so media queries behave correctly on mobile."

**Q2. Responsive vs adaptive design?**
"Responsive layouts flex continuously. Adaptive designs switch between a few fixed layouts."

---

## 2. Mobile-First Approach

### Simple Definition
Write the small-screen styles first, then **add** rules for larger screens with `min-width`.

### Real-World Analogy
Pack a small bag with essentials first, then add extras when you get a bigger suitcase.

### Code Example
```css
/* Base: phones */
.product-list {
  display: grid;
  gap: 16px;
}
/* Tablets and up */
@media (min-width: 48rem) {   /* 768px at default settings */
  .product-list { grid-template-columns: repeat(2, 1fr); }
}
/* Desktops and up */
@media (min-width: 64rem) {   /* 1024px */
  .product-list { grid-template-columns: repeat(4, 1fr); }
}
```

### Common Mistakes / Gotchas
- Mixing `min-width` and `max-width` randomly, which creates overlaps.
- Writing larger breakpoints before smaller ones, so the smaller rule overrides.

### Interview Corner
**Q1. Why mobile-first?**
"The base CSS stays simple, larger screens add enhancements, and it forces us to prioritise content."

**Q2. Mobile-first vs desktop-first in code?**
"Mobile-first mainly uses `min-width` queries. Desktop-first uses `max-width`."

---

## 3. Media Queries

### Simple Definition
A media query applies CSS only when a **condition** about the screen or user settings is true.

### Real-World Analogy
"If it rains, take an umbrella."

### Code Example
```css
/* Modern range syntax */
@media (width >= 48rem) {
  .sidebar { display: block; }
}
@media (48rem <= width < 64rem) {
  .sidebar { width: 200px; }
}
/* Combine conditions */
@media (orientation: landscape) and (height < 30rem) {
  .header { position: static; }
}
/* Printing an invoice */
@media print {
  .navbar, .chat-button { display: none; }
}
```

### Common Mistakes / Gotchas
- Using `max-width: 768px` with `min-width: 768px`. Both match at exactly 768px.
- Using a CSS variable in the condition, such as `(min-width: var(--tablet))`. It does not work.
- Thinking `rem` in a query follows your `html` font-size rule. It uses the browser's initial font size.

### Interview Corner
**Q1. What can media queries check besides width?**
"Orientation, resolution, hover ability, pointer type, color scheme, reduced motion and print."

**Q2. Do media queries add specificity?**
"No. Source order still matters."

---

## 4. Breakpoints and Fluid Layouts

### Simple Definition
A **breakpoint** is the width where the layout changes. Fluid layouts need fewer of them.

### Real-World Analogy
An elastic waistband fits many sizes before you need the next size.

### Code Example
```css
.container {
  width: min(100% - 2rem, 75rem);
  margin-inline: auto;
}
.section { padding-block: clamp(2rem, 6vw, 5rem); }
.cards {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
}
img, video { max-width: 100%; height: auto; }
```

### Common Mistakes / Gotchas
- Choosing breakpoints for specific phone models. Choose them where your **content** starts to look wrong.
- Fixed pixel widths that cause horizontal scrolling.

### Interview Corner
**Q1. How do you choose breakpoints?**
"I resize the design and add one where the content breaks, keeping a small shared set."

**Q2. How can you reduce media queries?**
"Use Flexbox wrapping, `auto-fit` grids, `clamp()` and `min()`."

---

## 5. Container Queries

### Simple Definition
A container query styles elements based on the size of a **parent container**, not the whole screen.

### Real-World Analogy
Furniture arranged to fit the room it is in, regardless of the size of the house.

### Code Example
```css
.product-slot {
  container-type: inline-size;  /* watch this element's width */
  container-name: product;
}
.product-card {
  display: grid;
  gap: 12px;
}
.product-card h3 { font-size: clamp(1rem, 6cqi, 1.5rem); } /* cqi = 1% of container width */

@container product (width >= 400px) {
  .product-card { grid-template-columns: 150px 1fr; } /* image beside text */
}
```
The same card now works in a narrow sidebar and a wide main area.

### Common Mistakes / Gotchas
- Trying to style the container itself from its own query. Only its descendants respond.
- Forgetting `container-type`.
- Putting it on an element sized by its content. It can collapse, because children no longer set its width.

### Interview Corner
**Q1. Media query vs container query?**
"A media query checks the viewport or device. A container query checks an ancestor, which suits reusable components."

**Q2. What does `container-type: inline-size` do?**
"It lets descendants query the container's width, usually horizontal, and stops the content from affecting that width."

---

## 6. Responsive Images

### Simple Definition
Send each device an image of a suitable size or crop.

### Real-World Analogy
You do not deliver a billboard poster to fit a photo frame.

### Code Example
```html
<!-- Same picture, different file sizes -->
<img
  src="shoe-800.jpg"
  srcset="shoe-400.jpg 400w, shoe-800.jpg 800w, shoe-1600.jpg 1600w"
  sizes="(min-width: 64rem) 25vw, 100vw"
  width="800" height="600"
  loading="lazy"
  alt="Blue running shoe">

<!-- Different crop or format -->
<picture>
  <source media="(max-width: 600px)" srcset="sale-banner-square.webp">
  <source type="image/avif" srcset="sale-banner-wide.avif">
  <img src="sale-banner-wide.jpg" alt="Winter sale: up to 40% off" width="1200" height="400">
</picture>
```
```css
.banner-img { width: 100%; height: auto; object-fit: cover; }
```

### Common Mistakes / Gotchas
- Lazy-loading the main top image, which delays it.
- Leaving out `width` and `height`, causing the page to jump as images load.
- Using `srcset` with `w` values but no `sizes`. The browser assumes `100vw`.

### Interview Corner
**Q1. `srcset` vs `<picture>`?**
"`srcset` offers sizes and lets the browser choose. `<picture>` lets me choose by condition, for a different crop or format."

**Q2. How do you prevent layout shift from images?**
"Set `width` and `height` or `aspect-ratio` so space is reserved."

---

## 7. Touch, Hover and Wide Content

### Simple Definition
Screen size does not tell you how someone interacts. Check for hover and pointer ability, and keep wide content from breaking the page.

### Real-World Analogy
A large button suits a gloved hand, whatever the size of the room.

### Code Example
```css
@media (hover: hover) and (pointer: fine) {
  .row-actions { opacity: 0; }              /* mouse users: reveal on hover */
  .row:hover .row-actions,
  .row:focus-within .row-actions { opacity: 1; }
}
@media (pointer: coarse) {
  .icon-button { min-width: 44px; min-height: 44px; } /* finger friendly */
}
.table-wrapper { overflow-x: auto; }        /* only the table scrolls */
```

### Common Mistakes / Gotchas
- Assuming every small screen is touch and every large one uses a mouse.
- Hiding actions behind hover only.

### Interview Corner
**Q1. How do you detect a touch device in CSS?**
"I query the capability, such as `pointer: coarse` or `hover: none`, rather than guessing by width."

**Q2. How do you handle a wide table on mobile?**
"Put it in a horizontally scrolling wrapper, or restyle rows as cards while keeping it accessible."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Viewport | `width=device-width, initial-scale=1`; do not block zoom |
| 2 | Mobile-first | Base styles, then `min-width` |
| 3 | Queries | Media checks the viewport; container checks an ancestor |
| 4 | Images | `srcset` + `sizes` for size, `<picture>` for crop or format |
| 5 | Input | Query `hover` and `pointer`, not width |

---

## Practice Task
Build a product page that shows one column on phones and two from 48rem. Add a card that changes layout with a container query, and test it at 320px width.

**Next:** Module 9: Visual Effects & Animation
