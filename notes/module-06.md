# Module 6: Flexbox

**Goal:** Arrange items in a row or column, share space between them and build common layouts.

## Contents
1. Flex Container and Flex Items
2. Axes, `flex-direction`
3. `justify-content` and `align-items`
4. `flex-wrap`, `gap` and `align-content`
5. `align-self`, Auto Margins and `order`
6. `flex-grow`, `flex-shrink`, `flex-basis`
7. The `flex` Shorthand and `min-width: 0`
8. Common Layouts
9. Quick Revision Cheat Sheet

---

## 1. Flex Container and Flex Items

### Simple Definition
Flexbox is a **one-dimensional** layout system: it arranges items along one direction at a time. The element with `display: flex` is the **container**, and its direct children are **flex items**.

### Real-World Analogy
A tray holding cups. You decide how the tray lines them up and spaces them.

### Code Example
```css
.toolbar {
  display: flex;        /* children now sit in a row */
}
.badge-group {
  display: inline-flex; /* flex inside, but sits inline outside */
}
```

### Common Mistakes / Gotchas
- Expecting grandchildren to become flex items. Only direct children do.
- Expecting floats or margin collapsing to behave as in normal flow. Floats are ignored on flex items, and margins do not collapse.

### Interview Corner
**Q1. What is Flexbox?**
"A one-dimensional layout model for distributing space and aligning items in a row or a column."

**Q2. `flex` vs `inline-flex`?**
"The inside behaves the same. `flex` acts like a block outside, `inline-flex` sits inline."

---

## 2. Axes and `flex-direction`

### Simple Definition
The **main axis** is the direction items flow. The **cross axis** runs at a right angle to it. `flex-direction` chooses the main axis.

### Real-World Analogy
People in a queue: the queue line is the main axis, and side to side is the cross axis.

| `flex-direction` | Main axis (English pages) |
|---|---|
| `row` (default) | Left to right |
| `row-reverse` | Right to left |
| `column` | Top to bottom |
| `column-reverse` | Bottom to top |

### Code Example
```css
.login-form {
  display: flex;
  flex-direction: column; /* fields stacked */
}
@media (min-width: 640px) {
  .search-bar { flex-direction: row; } /* side by side on wider screens */
}
```

### Common Mistakes / Gotchas
- Thinking `justify-content` is always horizontal. In a column it works vertically.
- Using `-reverse` values and forgetting that keyboard order still follows the HTML.

### Interview Corner
**Q1. What are the two axes?**
"The main axis, set by `flex-direction`, and the cross axis perpendicular to it."

**Q2. What changes when you switch to `column`?**
"`justify-content` now aligns vertically and `align-items` horizontally."

---

## 3. `justify-content` and `align-items`

### Simple Definition
`justify-content` places items along the **main** axis. `align-items` aligns them along the **cross** axis.

### Real-World Analogy
On a bookshelf, one rule spreads books along the shelf, and another decides whether they stand against the top or bottom.

| `justify-content` | Result |
|---|---|
| `flex-start` | Packed at the start |
| `center` | Packed in the middle |
| `flex-end` | Packed at the end |
| `space-between` | No space at the edges |
| `space-around` | Edge space is half the inner space |
| `space-evenly` | All spaces equal |

`align-items` values: `stretch` (default behaviour), `flex-start`, `center`, `flex-end`, `baseline` (lines up text).

### Code Example
```css
.navbar {
  display: flex;
  justify-content: space-between; /* logo left, links right */
  align-items: center;            /* vertically centered */
}
.empty-cart {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 300px;              /* needed to see vertical centering */
}
```

### Common Mistakes / Gotchas
- Vertical centering with no extra height, so nothing appears to change.
- Images or cards stretching unexpectedly because of the default `stretch`.

### Interview Corner
**Q1. How do you center a div both ways?**
"On the parent: `display: flex; justify-content: center; align-items: center;` and give it a height."

**Q2. `space-around` vs `space-evenly`?**
"`space-around` puts equal space on both sides of each item, so edges get half. `space-evenly` makes every gap equal."

---

## 4. `flex-wrap`, `gap` and `align-content`

### Simple Definition
`flex-wrap` lets items move to new lines. `gap` adds space **between** items. `align-content` spaces the **lines** when there is wrapping and spare cross-axis room.

### Real-World Analogy
Words wrapping onto new lines, with chosen spacing between words and between lines.

### Code Example
```css
.filter-chips {
  display: flex;
  flex-wrap: wrap;  /* default is nowrap */
  gap: 8px 12px;    /* row gap, column gap */
}
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  height: 300px;
  align-content: center; /* centers the group of lines */
}
```

### Common Mistakes / Gotchas
- Forgetting `flex-wrap: wrap`, so items squeeze or overflow.
- Expecting `align-content` to work with `nowrap`.
- Using margins for spacing and then removing them from the last item. Use `gap`.

### Interview Corner
**Q1. `align-items` vs `align-content`?**
"`align-items` aligns items within their line. `align-content` distributes the lines themselves."

**Q2. Is `flex-flow` a property?**
"Yes, shorthand for `flex-direction` and `flex-wrap`."

---

## 5. `align-self`, Auto Margins and `order`

### Simple Definition
`align-self` overrides cross-axis alignment for one item. An `auto` margin absorbs spare space. `order` changes the visual position.

### Real-World Analogy
One person in a group photo steps up, moves to the far end, or swaps places.

### Code Example
```css
.card-footer { display: flex; align-items: center; }
.help-icon   { align-self: flex-start; }  /* only this one moves up */

.header-nav  { display: flex; gap: 16px; }
.logout-link { margin-left: auto; }       /* pushed to the far right */

.promo-item  { order: -1; }               /* shown first; default is 0 */
```

### Common Mistakes / Gotchas
- Looking for `justify-self` in Flexbox. It has no effect. Use auto margins.
- Using `order` to reorder important content. Screen reader and tab order generally do not follow it.

### Interview Corner
**Q1. How do you push one item to the end of a row?**
"`margin-left: auto` on that item."

**Q2. What is the risk of `order`?**
"Visual order differs from the source order, which confuses keyboard and screen reader users."

---

## 6. `flex-grow`, `flex-shrink`, `flex-basis`

### Simple Definition
`flex-basis` is an item's **starting size**. `flex-grow` sets its share of **spare** space. `flex-shrink` sets how much it gives up when space is **short**.

### Real-World Analogy
Sharing a pizza: everyone starts with a slice (basis), takes a share of leftovers (grow), or gives some back when there is not enough (shrink).

### Code Example
```css
.pricing-row  { display: flex; width: 600px; }
.plan         { flex-basis: 100px; flex-grow: 1; }
.plan-popular { flex-grow: 2; }
```

**Grow calculation** (two `.plan` items and one `.plan.plan-popular`):
1. Spare space = 600 − 300 = 300px
2. Total grow = 1 + 1 + 2 = 4, so one share = 75px
3. Widths = **175px, 175px, 250px**

**Shrink calculation** (container 500px, items with basis 400px and 200px, both `flex-shrink: 1`):
1. Shortage = 600 − 500 = 100px
2. Shrink is weighted by basis: 400 : 200 = 2 : 1
3. Widths ≈ **333px and 167px**

### Common Mistakes / Gotchas
- Thinking `flex-grow: 2` makes an item twice as wide. It gets twice the **spare** space.
- Forgetting that in a column, `flex-basis` controls height.

### Interview Corner
**Q1. `flex-basis` vs `width`?**
"`flex-basis` is the starting size along the main axis. When it is not `auto`, it is used instead of `width` in a row."

**Q2. Default values?**
"Grow 0, shrink 1, basis `auto`."

---

## 7. The `flex` Shorthand and `min-width: 0`

### Simple Definition
`flex` sets grow, shrink and basis together. Flex items also have an automatic minimum size, so they will not normally shrink below their content.

### Real-World Analogy
A suitcase will not squash smaller than the hard object inside it.

| Shorthand | Means | Use |
|---|---|---|
| (default) | `0 1 auto` | Content size, may shrink |
| `flex: 1` | `1 1 0%` | Equal columns |
| `flex: auto` | `1 1 auto` | Grow from content size |
| `flex: none` | `0 0 auto` | Fixed to content |

### Code Example
```css
.chat-row    { display: flex; gap: 12px; }
.chat-avatar { flex: none; width: 40px; } /* never squashed */
.chat-body   {
  flex: 1;
  min-width: 0;                 /* allows shrinking */
}
.chat-preview {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;      /* now works */
}
```

### Common Mistakes / Gotchas
- Long text pushing the layout wider because `min-width: 0` is missing (`min-height: 0` in columns).
- Assuming `flex: 1` always gives equal widths. Large content can still force an item wider.

### Interview Corner
**Q1. `flex: 1` vs `flex: auto`?**
"`flex: 1` starts from zero, so items tend to be equal. `flex: auto` starts from content size, so bigger content stays bigger."

**Q2. Why does ellipsis fail inside a flex item?**
"The item's automatic minimum is its content width. Setting `min-width: 0` fixes it."

---

## 8. Common Layouts

### Simple Definition
A few Flexbox patterns solve most everyday UI layouts.

### Real-World Analogy
Recipes you reuse with different ingredients.

### Code Example
```css
/* Sticky footer: footer stays at the bottom on short pages */
body { display: flex; flex-direction: column; min-height: 100dvh; margin: 0; }
main { flex: 1; }

/* Sidebar that drops below on narrow screens, no media query */
.layout  { display: flex; flex-wrap: wrap; gap: 24px; }
.sidebar { flex: 1 1 240px; }
.content { flex: 999 1 400px; }

/* Cards with buttons lined up at the bottom */
.card        { display: flex; flex-direction: column; }
.card-button { margin-top: auto; }

/* Input with a button */
.coupon       { display: flex; gap: 8px; }
.coupon input { flex: 1; min-width: 0; }
```

### Common Mistakes / Gotchas
- Using Flexbox for a strict rows-and-columns grid. Wrapped lines size themselves independently. Use Grid.
- Nesting many flex containers when one would do.

### Interview Corner
**Q1. How do you build a sticky footer?**
"Make the body a column flexbox with full viewport height and give `main` `flex: 1`."

**Q2. Flexbox or Grid?**
"Flexbox for one direction driven by content, Grid for rows and columns together. I often use both."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Axes | `flex-direction` sets the main axis |
| 2 | Alignment | `justify-content` main, `align-items` cross, `align-content` lines |
| 3 | Sizing | Basis first, then grow or shrink |
| 4 | Shorthand | `flex: 1` = `1 1 0%`; add `min-width: 0` for long text |
| 5 | Spacing | Use `gap`; auto margins push items apart |

---

## Practice Task
In a 900px row with no gap, three items each have `flex-basis: 200px` and `flex-grow` values of 1, 2 and 0. Find their widths.

**Answers:** 300px, 400px, 200px.

**Next:** Module 7: CSS Grid
