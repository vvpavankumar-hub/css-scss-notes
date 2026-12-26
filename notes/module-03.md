# Module 3: Box Model

**Goal:** Understand how much space every element takes, and fix spacing and overflow bugs with confidence.

## Contents
1. The Box Model
2. Width and Height
3. Padding
4. Border and Outline
5. Margin
6. `box-sizing`
7. Margin Collapsing
8. Overflow
9. Quick Revision Cheat Sheet

---

## 1. The Box Model

### Simple Definition
Every element is drawn as a rectangular box with four layers: **content**, **padding**, **border** and **margin**.

### Real-World Analogy
A framed photo: the photo (content), the white mat around it (padding), the frame (border), and the gap to the next frame on the wall (margin).

```text
+------------------ margin ------------------+
|   +------------- border --------------+    |
|   |   +--------- padding ---------+   |    |
|   |   |         content           |   |    |
|   |   +---------------------------+   |    |
|   +-----------------------------------+    |
+--------------------------------------------+
```

### Code Example
```css
.product-card {
  width: 280px;              /* content width by default */
  padding: 16px;             /* space inside */
  border: 1px solid #d1d5db; /* edge */
  margin: 12px;              /* space outside */
}
/* Visible width: 280 + 16*2 + 1*2 = 314px */
/* Space taken in a row: 314 + 12*2 = 338px */
```

### Common Mistakes / Gotchas
- Assuming `width` is always the visible width. By default it covers only the content.
- Forgetting that the background covers content and padding (and runs under the border), but never the margin.
- Not using DevTools' box model diagram, which shows all four layers.

### Interview Corner
**Q1. Explain the CSS box model.**
"Each element is a box made of content, padding, border and margin, from the inside out. `box-sizing` decides what `width` and `height` include."

**Q2. An element has `width: 200px`, `padding: 10px` and `border: 2px`. How wide is it?**
"224 pixels with the default `content-box`. With `border-box` it stays 200."

---

## 2. Width and Height

### Simple Definition
`width` and `height` set the size of a box. `min-*` and `max-*` set limits so the box can stay flexible.

### Real-World Analogy
An expandable suitcase: it has a smallest size and a largest size, and changes between them.

### Code Example
```css
.article {
  width: 100%;       /* fill the available space */
  max-width: 700px;  /* but keep lines readable */
  margin-inline: auto; /* center it */
}

.chat-window {
  min-height: 200px; /* never too small */
  max-height: 400px; /* never too tall */
  overflow-y: auto;  /* scroll when messages exceed it */
}

.product-image {
  width: 100%;
  max-width: 320px;
  aspect-ratio: 4 / 3; /* height follows the width */
  object-fit: cover;   /* crop instead of stretching */
}

.tag { width: fit-content; } /* only as wide as its text needs */
```

### Common Mistakes / Gotchas
- Fixed `height` on text containers. Longer text then spills out. Prefer `min-height`.
- Expecting `height: 50%` to work when the parent has no defined height.
- Setting `width` on an inline element such as `<span>`. It is ignored.
- Forgetting the priority: `min-width` beats `max-width`, which beats `width`.

### Interview Corner
**Q1. `width: 100%` vs `width: auto` on a block element?**
"`auto` fills the available space after allowing for margin, padding and border. `100%` makes the content as wide as the parent by default, so added padding or border can overflow."

**Q2. Why use `max-width` instead of `width`?**
"The element can shrink on small screens but will not grow past the limit on large ones."

---

## 3. Padding

### Simple Definition
Padding is the space **inside** the border, between the edge and the content.

### Real-World Analogy
The bubble wrap inside a parcel.

### Code Example
```css
.buy-button {
  padding: 12px 24px;     /* top/bottom  left/right */
}
.coupon-box {
  padding: 8px 16px 12px; /* top  left/right  bottom */
}
.modal {
  padding: 24px 20px 16px 20px; /* top right bottom left (clockwise) */
}
.sidebar {
  padding-inline: 16px; /* start and end: follows text direction */
  padding-block: 24px;  /* top and bottom in English pages */
}
```

### Common Mistakes / Gotchas
- Using negative padding. It is invalid. Only margin can be negative.
- Thinking `padding-top: 10%` uses the parent's height. All percentage padding uses the containing block's **width** (in normal horizontal writing). The containing block is usually the parent.
- Using margin when you wanted a bigger clickable area. Use padding.

### Interview Corner
**Q1. Padding vs margin?**
"Padding is inside the border and shows the element's background. Margin is outside, is transparent, and separates elements."

**Q2. What does `padding: 10px 20px 30px` mean?**
"Top 10, left and right 20, bottom 30."

---

## 4. Border and Outline

### Simple Definition
A **border** is the line around the padding and takes up space. An **outline** is a line drawn outside the border that takes up **no** space.

### Real-World Analogy
A border is a real fence that uses land. An outline is a chalk line drawn around it.

### Code Example
```css
.input-field {
  border: 1px solid #9ca3af; /* width style color */
  border-radius: 6px;        /* rounded corners */
}
.input-field:focus-visible {
  outline: 3px solid #2563eb; /* no layout shift */
  outline-offset: 2px;        /* gap between border and outline */
}
.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;         /* a square becomes a circle */
}
.tab {
  border-bottom: 2px solid transparent; /* reserves the space */
}
.tab.active {
  border-bottom-color: #2563eb;         /* no jump */
}
```

### Common Mistakes / Gotchas
- Leaving out the border style. `border: 2px red` shows nothing because the style defaults to `none`.
- Adding a border only on hover, which makes the element jump.
- Removing outlines without a visible replacement for keyboard focus.

### Interview Corner
**Q1. Border vs outline?**
"A border is part of the box model and affects size. An outline does not affect layout and is mostly used for focus."

**Q2. How do you make a circle in CSS?**
"Give an element equal width and height, then `border-radius: 50%`."

---

## 5. Margin

### Simple Definition
Margin is the transparent space **outside** the border that pushes other elements away.

### Real-World Analogy
The personal space you keep between yourself and others in a queue.

### Code Example
```css
.checkout-panel {
  width: 100%;
  max-width: 480px;
  margin: 32px auto;   /* auto left and right = centered */
}
.notification-badge {
  margin-top: -6px;    /* negative margin pulls it upward */
}
.card-title {
  margin: 0 0 8px;     /* space below only */
}
```

### Common Mistakes / Gotchas
- Expecting `margin: auto` to center a block that already fills the whole width.
- Expecting `margin: auto` to center vertically in normal layout. Use Flexbox or Grid.
- Adding top or bottom margin to an inline element. It has no effect.

### Interview Corner
**Q1. How do you center a block element horizontally?**
"Give it a width or max-width and set left and right margins to `auto`."

**Q2. What does a negative margin do?**
"It pulls the element, or the elements after it, closer, and can cause overlap."

---

## 6. `box-sizing`

### Simple Definition
`box-sizing` decides whether `width` and `height` mean only the content (`content-box`, the default) or content + padding + border (`border-box`).

### Real-World Analogy
Luggage limits: does "20 kg" mean only your clothes, or clothes plus the suitcase?

### Code Example
```css
/* Common project reset */
*,
*::before,
*::after {
  box-sizing: border-box;
}

.price-card {
  width: 300px;
  padding: 20px;
  border: 5px solid #2563eb;
}
```

| `box-sizing` | Content width | Visible width |
|---|---|---|
| `content-box` | 300px | 350px |
| `border-box` | 250px | 300px |

### Common Mistakes / Gotchas
- Thinking `border-box` includes margin. It never does.
- Applying it only to `*` and forgetting `::before` and `::after`.

### Interview Corner
**Q1. Why do most projects use `border-box`?**
"Sizing becomes predictable. Adding padding or a border does not make the element wider, so layouts do not break."

**Q2. Is `box-sizing` inherited?**
"No. That is why we set it with the universal selector, or set it on `html` and use `inherit` elsewhere."

---

## 7. Margin Collapsing

### Simple Definition
When vertical margins of block elements touch, they **merge into one** instead of adding up.

### Real-World Analogy
Two people each want one metre of space. Standing them one metre apart satisfies both; you do not need two.

### Where It Happens
1. Between neighbouring siblings.
2. Between a parent and its first or last child.
3. Through an empty block's own top and bottom margins.

| Margins | Result |
|---|---|
| 30px and 20px | 30px (the larger) |
| 30px and -10px | 20px (added) |
| -30px and -10px | -30px (the most negative) |

### Code Example
```css
.section-title { margin-bottom: 30px; }
.section-text  { margin-top: 20px; }  /* gap is 30px, not 50px */

/* Fix for a child's margin "leaking" out of its parent */
.hero {
  display: flow-root; /* creates a new block formatting context */
}
.hero h1 { margin-top: 40px; }

/* No collapsing with flex or grid; gap is clean */
.form-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
```
*A **block formatting context** is an isolated layout area whose inside margins do not merge with the outside.*

### Common Mistakes / Gotchas
- Expecting left and right margins to collapse. They never do.
- Being puzzled when a child's `margin-top` moves the whole parent down.

### Interview Corner
**Q1. What is margin collapsing?**
"Adjoining vertical margins of block boxes combine into one, usually the larger of the two."

**Q2. How can you prevent it between parent and child?**
"Add padding or a border to the parent, use `display: flow-root`, or make the parent a flex or grid container."

---

## 8. Overflow

### Simple Definition
`overflow` controls what happens when content is bigger than its box.

### Real-World Analogy
An overfilled cupboard: let things stick out, shut the door on them, or add a sliding shelf.

| Value | Behaviour |
|---|---|
| `visible` | Default. Content spills out. |
| `hidden` | Extra content is cut off; can still be scrolled by script. |
| `clip` | Cut off, with no scrolling at all. |
| `scroll` | Always a scroll container, scrollbars may always show. |
| `auto` | Scrollbars only when needed. |

### Code Example
```css
.terms-box {
  max-height: 200px;
  overflow-y: auto;           /* scroll only if needed */
  overscroll-behavior: contain; /* do not scroll the page behind */
  scrollbar-gutter: stable;   /* reserve room to avoid a layout jump */
}

/* One-line "..." for long product names */
.product-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Two-line clamp for descriptions */
.product-description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* Long links or emails break instead of overflowing */
.comment { overflow-wrap: anywhere; }
```

### Common Mistakes / Gotchas
- Using `overflow: hidden` to hide a layout bug. It can also cut off dropdowns and focus rings.
- Using `text-overflow: ellipsis` alone. It also needs `overflow: hidden`, `white-space: nowrap` and a limited width.
- Setting one axis to `auto` or `hidden` and expecting the other to stay `visible`. The other becomes `auto`.

### Interview Corner
**Q1. `overflow: auto` vs `scroll`?**
"`auto` shows scrollbars only when content overflows. `scroll` can show them all the time, depending on the system settings."

**Q2. `hidden` vs `clip`?**
"Both cut content. `hidden` still creates a scroll container, while `clip` does not."

**Q3. How do you find what causes a horizontal scrollbar?**
"In DevTools I look for elements wider than the viewport, such as fixed widths, long unbroken text or large images. I fix the cause rather than hiding it."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Layers | Content → padding → border → margin |
| 2 | Sizing | Prefer `max-width` and `min-height` over fixed sizes |
| 3 | `box-sizing` | `border-box` includes padding and border, never margin |
| 4 | Collapsing | Only vertical block margins; not in flex or grid containers |
| 5 | Overflow | `auto` scrolls when needed; ellipsis needs three declarations plus limited width |

---

## Practice Task
A `.card` has `width: 250px`, `padding: 15px`, `border: 5px`, `margin: 10px`. Find the visible width and the total horizontal space for both `box-sizing` values.

**Answers:** `content-box`: 290px visible, 310px total. `border-box`: 250px visible, 270px total.

**Next:** Module 4: Units, Colors & Typography
