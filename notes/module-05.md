# Module 5: Display & Positioning

**Goal:** Control how elements sit in the page, move them precisely and fix overlapping problems.

## Contents
1. Normal Flow, `block`, `inline` and `inline-block`
2. Hiding Elements and Other `display` Values
3. `static` and `relative`
4. `absolute`
5. `fixed`
6. `sticky`
7. `z-index` and Stacking Context
8. Floats (common in older projects)
9. Table Styling
10. Form Styling
11. Quick Revision Cheat Sheet

---

## 1. Normal Flow, `block`, `inline` and `inline-block`

### Simple Definition
**Normal flow** is how the browser places elements by default. A **block** box starts on a new line, an **inline** box sits within a line of text, and **inline-block** sits in a line but accepts a size.

### Real-World Analogy
Blocks are paragraphs in a letter, inline boxes are words in a sentence, and inline-blocks are stickers placed among the words.

| Behaviour | `block` | `inline` | `inline-block` |
|---|---|---|---|
| Starts a new line | Yes | No | No |
| Accepts `width`/`height` | Yes | No | Yes |
| Top/bottom margin works | Yes | No | Yes |

### Code Example
```css
.nav-link {
  display: inline-block; /* stays in the row, padding takes space */
  padding: 10px 16px;
}
.form-label {
  display: block;        /* puts the input on the next line */
}
```

### Common Mistakes / Gotchas
- Setting `width` on a `<span>` or `<a>` without changing `display`.
- Seeing small gaps between `inline-block` items. They come from spaces in the HTML. Flexbox avoids this.
- Forgetting that `<img>` is inline: it accepts a size, but may leave a small gap below. Use `display: block`.

### Interview Corner
**Q1. `inline` vs `inline-block`?**
"Both sit in a line. Only `inline-block` respects width, height and vertical margins."

**Q2. What happens to vertical padding on an inline element?**
"It is drawn, but it does not push the surrounding lines away, so it can overlap."

---

## 2. Hiding Elements and Other `display` Values

### Simple Definition
`display` can also remove a box (`none`), remove only the wrapper box (`contents`) or create an isolated block (`flow-root`).

### Real-World Analogy
`none` is removing a chair from the room. `visibility: hidden` is an invisible chair that still takes up the spot.

| Technique | Takes space | Clickable | Read by screen readers |
|---|---|---|---|
| `display: none` | No | No | No |
| `visibility: hidden` | Yes | No | No |
| `opacity: 0` | Yes | **Yes** | Yes |

### Code Example
```css
.cart-dropdown           { display: none; }
.cart-dropdown.is-open   { display: block; }

/* Hidden visually, still read aloud */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.field-group { display: contents; } /* children join the parent's layout */
```

### Common Mistakes / Gotchas
- Using `opacity: 0` and leaving an invisible button that can still be clicked.
- Using `display: contents` on buttons or tables. Some browsers have had accessibility bugs with it.

### Interview Corner
**Q1. Three ways to hide an element, and the difference?**
"`display: none` removes it from layout, `visibility: hidden` keeps the space, and `opacity: 0` keeps space and clicks."

**Q2. How do you hide text visually but keep it accessible?**
"With a visually-hidden utility class rather than `display: none`."

---

## 3. `static` and `relative`

### Simple Definition
`static` is the default: the element follows normal flow. `relative` lets you nudge it from that spot while its **original space is kept**.

### Real-World Analogy
You lean away from your seat, but the seat stays reserved.

### Code Example
```css
.new-badge-text {
  position: relative;
  top: -2px;          /* nudged up; neighbours do not move */
}
.product-card {
  position: relative; /* becomes the reference for absolute children */
}
```

### Common Mistakes / Gotchas
- Setting `top` or `left` on a `static` element. Nothing happens.
- Using `relative` offsets to build whole layouts.

### Interview Corner
**Q1. What does `position: relative` do without offsets?**
"Visually it stays put, but it becomes a containing block for absolute children and can use `z-index`."

**Q2. Do offsets on a relative element move its neighbours?**
"No. Its original space stays reserved."

---

## 4. `absolute`

### Simple Definition
An `absolute` element is removed from normal flow and placed against its nearest **positioned** ancestor (one whose position is not `static`).

### Real-World Analogy
A sticky note placed on a folder. It takes no room on the shelf and moves with the folder.

### Code Example
```css
.cart-icon {
  position: relative;
}
.cart-count {
  position: absolute;
  top: -6px;
  right: -6px;
}
.image-loader {
  position: absolute;
  inset: 0;          /* top, right, bottom and left are all 0 */
  display: grid;
  place-items: center;
}
```

### Common Mistakes / Gotchas
- Forgetting `position: relative` on the parent, so the child jumps elsewhere on the page.
- Expecting the parent to grow around absolute children. It ignores their size.

### Interview Corner
**Q1. What is an absolute element positioned against?**
"The nearest positioned ancestor, or one with properties such as `transform` or `filter`. Otherwise the initial containing block."

**Q2. How do you center an absolute box?**
"Use `inset: 0`, give it a width and height, and set `margin: auto`."

---

## 5. `fixed`

### Simple Definition
A `fixed` element is normally placed against the **viewport** and stays there while the page scrolls.

### Real-World Analogy
A sticker on your window stays in place while the scenery moves.

### Code Example
```css
.chat-button {
  position: fixed;
  right: 16px;
  bottom: 16px;
}
.cookie-banner {
  position: fixed;
  inset: auto 0 0 0;  /* stretched along the bottom */
}
```

### Common Mistakes / Gotchas
- A parent with `transform`, `filter` or `perspective` makes `fixed` attach to that parent instead.
- A fixed header can cover content. Add space, and use `scroll-margin-top` for anchor links.

### Interview Corner
**Q1. `absolute` vs `fixed`?**
"`absolute` follows a positioned ancestor. `fixed` normally follows the viewport."

**Q2. Why might a fixed modal scroll with the page?**
"An ancestor probably has a transform or filter. I move the modal outside it or use `<dialog>`."

---

## 6. `sticky`

### Simple Definition
A `sticky` element behaves like `relative` until it reaches a set point, then stays there **while its parent is still in view**.

### Real-World Analogy
A section letter in a contact list stays at the top until the next letter pushes it away.

### Code Example
```css
.order-table th {
  position: sticky;
  top: 0;             /* required: where to stick */
  background: white;  /* stops rows showing through */
}
.filter-sidebar {
  position: sticky;
  top: 80px;          /* below the header */
  align-self: start;  /* do not stretch in flex or grid */
}
```

### Common Mistakes / Gotchas
- No `top`, `bottom`, `left` or `right` value.
- An ancestor with `overflow: hidden` or `auto` becomes the scroll area it sticks to.
- The parent is no taller than the element, so there is no room to stick.

### Interview Corner
**Q1. `sticky` vs `fixed`?**
"Sticky keeps its space in the flow and is limited by its parent. Fixed is out of flow."

**Q2. How do you debug a sticky element that does not stick?**
"I check for an offset, ancestor overflow, the parent's height and flex or grid stretching."

---

## 7. `z-index` and Stacking Context

### Simple Definition
`z-index` decides which box is on top. A **stacking context** is a group whose layers are compared among themselves first, then the whole group is placed as one unit.

### Real-World Analogy
Floors in a building: room 999 on floor 1 is still below room 1 on floor 2.

### Common Ways to Create a Stacking Context
- A positioned element with a `z-index` other than `auto`
- `position: fixed` or `sticky`
- A flex or grid item with a `z-index`
- `opacity` below 1, `transform`, `filter`
- `isolation: isolate`

### Code Example
```css
.page-header { position: relative; z-index: 2; }
.page-body   { position: relative; z-index: 1; }

/* Still below the header: it is trapped inside .page-body */
.tooltip     { position: absolute; z-index: 9999; }

/* Keep a component's layers to itself */
.date-picker { isolation: isolate; }

/* A tidy scale */
:root {
  --z-dropdown: 100;
  --z-modal: 200;
  --z-toast: 300;
}
```

### Common Mistakes / Gotchas
- Raising `z-index` to 99999 without checking the parent's stacking context.
- Using `z-index` on a `static` element that is not a flex or grid item.

### Interview Corner
**Q1. Why does `z-index: 9999` sometimes not work?**
"The element is inside a lower stacking context, or `z-index` does not apply to it."

**Q2. How can a modal avoid z-index fights?**
"A `<dialog>` opened with `showModal()` is drawn in the browser's top layer, above normal stacking."

---

## 8. Floats

### Simple Definition
`float` pushes an element to the left or right and lets text wrap around it. `clear` stops the wrapping.

### Real-World Analogy
A photo in a newspaper with the article flowing around it.

### Code Example
```css
.author-photo {
  float: left;
  margin: 0 16px 8px 0;
}
.article-section { display: flow-root; } /* parent contains the float */
.article-footer  { clear: both; }        /* starts below floats */
```

### Common Mistakes / Gotchas
- Using floats for page layout. Use Flexbox or Grid.
- A parent collapsing because all its children float.

### Interview Corner
**Q1. How do you contain floats?**
"`display: flow-root` on the parent. Older code uses a clearfix."

**Q2. When are floats still useful?**
"Wrapping text around an image."

---

## 9. Table Styling

### Simple Definition
CSS controls a table's borders, spacing and column widths. `border-collapse` merges neighbouring borders, and `table-layout` decides how column widths are worked out.

### Real-World Analogy
A printed bill: ruled lines and fixed columns keep the numbers easy to scan.

### Code Example
```css
.order-table {
  width: 100%;
  border-collapse: collapse; /* one shared line between cells */
  table-layout: fixed;       /* widths come from the first row */
}
.order-table th,
.order-table td {
  padding: 8px 12px;
  border-bottom: 1px solid #d1d5db;
  text-align: start;
  overflow-wrap: anywhere;   /* long values wrap inside the column */
}
```

### Common Mistakes / Gotchas
- Using `border-spacing` with `border-collapse: collapse`. It has no effect.
- Adding `margin` to cells. Use `padding`, or `border-spacing` with separate borders.
- Using tables for page layout. Use them for tabular data.

### Interview Corner
**Q1. `table-layout: auto` vs `fixed`?**
"`auto`, the default, sizes columns from their content. `fixed` uses the table and first-row widths, so it is predictable and usually faster for large tables."

**Q2. How do you keep the header visible while scrolling?**
"I make the `th` cells `position: sticky` with `top: 0` and give them a background."

---

## 10. Form Styling

### Simple Definition
Form controls have browser default styles. `accent-color` tints native controls, and `appearance: none` removes the native look so you can draw your own.

### Real-World Analogy
Repainting a ready-made chair is quick. Building your own chair means you must also make it sturdy.

### Code Example
```css
input, select, textarea, button { font: inherit; }

input[type="checkbox"],
input[type="radio"] { accent-color: #4f46e5; } /* keeps native behaviour */

.select {
  appearance: none;          /* also removes the arrow */
  padding: 8px 32px 8px 12px;
  border: 1px solid #6b7280;
  border-radius: 6px;
  background: white url("chevron.svg") no-repeat right 10px center / 12px;
}
.select:focus-visible { outline: 3px solid #2563eb; }
textarea { resize: vertical; }
```

### Common Mistakes / Gotchas
- Using `appearance: none` on a checkbox without drawing the checked state.
- Removing the focus outline.
- Using a placeholder as the only label.

### Interview Corner
**Q1. How do you style a checkbox?**
"I start with `accent-color`. For a custom design I use `appearance: none` on the real input and style `:checked`, `:focus-visible` and `:disabled`."

**Q2. Why not replace it with a `div`?**
"I would lose keyboard support, form submission and screen reader meaning."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Display | Inline ignores width and height; inline-block accepts them |
| 2 | Hiding | `none` no space, `visibility` keeps space, `opacity: 0` still clickable |
| 3 | Positioning | Relative keeps space; absolute and fixed leave the flow |
| 4 | Sticky | Needs an offset and room in its parent; watch ancestor overflow |
| 5 | Stacking | `z-index` is compared inside a stacking context |
| 6 | Tables | `border-collapse` merges borders; `table-layout: fixed` gives predictable columns |
| 7 | Forms | `font: inherit`, `accent-color` for native controls, `appearance: none` only with full restyling |

---

## Practice Task
Build a product card with a "Sale" badge in the corner, a sticky page header and a floating help button. Make sure the header stays above the badge.

**Next:** Module 6: Flexbox
