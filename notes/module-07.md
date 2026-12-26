# Module 7: CSS Grid

**Goal:** Build layouts with rows and columns together, including responsive grids without media queries.

## Contents
1. Grid Basics: Tracks, Lines and Cells
2. `fr` and `repeat()`
3. `minmax()`, `auto-fill` and `auto-fit`
4. Placing Items with Lines
5. Named Areas
6. Implicit Grid and Auto Placement
7. Alignment in Grid
8. Subgrid
9. Grid vs Flexbox
10. Quick Revision Cheat Sheet

---

## 1. Grid Basics

### Simple Definition
Grid is a **two-dimensional** layout system: it controls rows and columns together. A **track** is a row or column, a **line** is a divider, and a **cell** is one box of the grid.

### Real-World Analogy
A spreadsheet or a chessboard.

### Code Example
```css
.dashboard {
  display: grid;                        /* direct children become grid items */
  grid-template-columns: 200px 200px;   /* two columns */
  grid-template-rows: 100px auto;       /* two rows */
  gap: 16px;                            /* space between tracks */
}
```

### Common Mistakes / Gotchas
- Setting `display: grid` with no columns and expecting a change in layout. You get one column.
- Thinking a grid with 2 columns has 2 lines. It has 3 column lines.

### Interview Corner
**Q1. What is CSS Grid?**
"A two-dimensional layout system for arranging items in rows and columns."

**Q2. What is a grid area?**
"A rectangle of one or more cells."

---

## 2. `fr` and `repeat()`

### Simple Definition
`fr` means a **fraction of the free space**. `repeat()` avoids writing the same track many times.

### Real-World Analogy
After paying the fixed bills, you split the remaining money into shares.

### Code Example
```css
.shop-layout {
  display: grid;
  grid-template-columns: 200px 1fr 2fr;
  gap: 20px;
}
.calendar {
  display: grid;
  grid-template-columns: repeat(7, 1fr); /* seven days */
}
```
**Calculation for a 1000px `.shop-layout`:** free space = 1000 − 200 − 40 (two gaps) = 760px. Columns = 200px, about 253px, about 507px.

### Common Mistakes / Gotchas
- Using percentages with `gap`, which can overflow. `fr` subtracts gaps first.
- Long content stretching a `1fr` column. `1fr` has an automatic minimum, so use `minmax(0, 1fr)`.

### Interview Corner
**Q1. `fr` vs `%`?**
"`%` is taken from the container size. `fr` shares what is left after fixed tracks and gaps."

**Q2. How do you make three equal columns?**
"`grid-template-columns: repeat(3, 1fr)`. For strictly equal widths with long content, `repeat(3, minmax(0, 1fr))`."

---

## 3. `minmax()`, `auto-fill` and `auto-fit`

### Simple Definition
`minmax(min, max)` gives a track a size range. `auto-fill` and `auto-fit` create as many tracks as will fit.

### Real-World Analogy
Parking spaces: `auto-fill` paints every space that fits, even if empty. `auto-fit` removes empty spaces and lets the parked cars spread out.

### Code Example
```css
.product-grid {
  display: grid;
  /* responsive columns with no media query */
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: 24px;
}
.thumbnail-strip {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
}
```

### Common Mistakes / Gotchas
- Seeing no difference between `auto-fit` and `auto-fill`. It only shows when items are too few to fill a row.
- Writing `minmax(250px, 1fr)` alone, which overflows containers narrower than 250px.

### Interview Corner
**Q1. `auto-fill` vs `auto-fit`?**
"Both create as many columns as fit. `auto-fill` keeps empty columns, while `auto-fit` collapses them so items can stretch."

**Q2. How do you build a responsive card grid without media queries?**
"`repeat(auto-fit, minmax(min(250px, 100%), 1fr))`."

---

## 4. Placing Items with Lines

### Simple Definition
You can tell an item which grid lines to start and end on, or how many tracks to **span**.

### Real-World Analogy
Booking cinema seats: "from seat 1 to seat 3".

### Code Example
```css
.report-grid  { display: grid; grid-template-columns: repeat(4, 1fr); }
.summary-card { grid-column: 1 / 3; }    /* lines 1 to 3: two columns */
.chart-card   { grid-column: span 2; }   /* any two columns */
.alert-bar    { grid-column: 1 / -1; }   /* full width */
.tall-card    { grid-row: span 2; }
```

### Common Mistakes / Gotchas
- Reading `1 / 3` as three columns. It is two, because the numbers are lines.
- Expecting `-1` to reach the last automatically created row. It refers to the end of the explicit (declared) grid.

### Interview Corner
**Q1. How do you make an item span the full width?**
"`grid-column: 1 / -1`."

**Q2. Can grid items overlap?**
"Yes. Place them in the same cells and control the order with `z-index`."

---

## 5. Named Areas

### Simple Definition
`grid-template-areas` lets you draw the layout with names.

### Real-World Analogy
A floor plan with labelled rooms.

### Code Example
```css
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
}
.app-header  { grid-area: header; }
.app-sidebar { grid-area: sidebar; }
.app-main    { grid-area: main; }
.app-footer  { grid-area: footer; }

@media (max-width: 700px) {
  .app {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto 1fr auto;
    grid-template-areas: "header" "sidebar" "main" "footer";
  }
}
```

### Common Mistakes / Gotchas
- Drawing an L-shaped area. Areas must be rectangles.
- Rows with different numbers of cells, which makes the declaration invalid.

### Interview Corner
**Q1. Why use named areas?**
"The layout is readable and easy to rearrange at breakpoints."

**Q2. How do you leave a cell empty?**
"With a dot (`.`)."

---

## 6. Implicit Grid and Auto Placement

### Simple Definition
Tracks you declare form the **explicit** grid. Extra tracks the browser adds form the **implicit** grid.

### Real-World Analogy
Adding extra chairs when more guests arrive than planned.

### Code Example
```css
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(150px, auto); /* size of added rows */
  grid-auto-flow: row dense;           /* fill holes */
}
.gallery-feature { grid-column: span 2; grid-row: span 2; }
```

### Common Mistakes / Gotchas
- Styling `grid-template-rows` and wondering why later rows have a different height.
- Using `dense` for ordered content. Visual order can differ from source order.

### Interview Corner
**Q1. Explicit vs implicit grid?**
"Explicit tracks are defined by the template. Implicit ones are created to hold extra items."

**Q2. What does `grid-auto-flow: column` do?**
"New items fill columns instead of rows."

---

## 7. Alignment in Grid

### Simple Definition
`justify-*` works along the row direction and `align-*` along the column direction. `*-items` moves items in their cells, `*-content` moves the whole set of tracks, and `*-self` moves one item.

### Real-World Analogy
Placing photos within album slots, versus placing all the slots on the page.

### Code Example
```css
.modal-overlay { display: grid; place-items: center; } /* center in two lines */
.stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 120px);
  justify-content: center; /* centers the columns */
}
.stat-help { justify-self: end; align-self: start; }
```

### Common Mistakes / Gotchas
- Using `justify-content` when the tracks already fill the container.
- Mixing up `items` and `content`.

### Interview Corner
**Q1. What is `place-items`?**
"Shorthand for `align-items` and `justify-items`."

**Q2. Shortest way to center an element?**
"`display: grid; place-items: center;` on a parent with height."

---

## 8. Subgrid

### Simple Definition
`subgrid` lets a nested grid **reuse its parent's tracks**.

### Real-World Analogy
All shops in a mall aligning their signboards to the same building lines.

### Code Example
```css
.plans {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.plan-card {
  display: grid;
  grid-row: span 3;               /* title, features, button */
  grid-template-rows: subgrid;    /* align these across all cards */
}
```

### Common Mistakes / Gotchas
- Forgetting to make the child span the rows or columns it should share.
- Expecting grandchildren to line up without `subgrid`.

### Interview Corner
**Q1. What problem does subgrid solve?**
"Aligning content inside separate cards, such as titles and buttons at the same height."

**Q2. Is `gap` inherited by a subgrid?**
"It uses the parent's gap unless the subgrid sets its own."

---

## 9. Grid vs Flexbox

### Simple Definition
Flexbox handles one direction and is driven mostly by content. Grid handles two and is driven mostly by the layout you define.

### Real-World Analogy
Flexbox is beads on a string. Grid is an egg tray.

### Code Example
```css
.page   { display: grid; grid-template-columns: 240px 1fr; } /* page skeleton */
.navbar { display: flex; gap: 16px; align-items: center; }   /* a single row */
```

### Common Mistakes / Gotchas
- Treating it as either/or. They work well together.

### Interview Corner
**Q1. When would you choose Grid?**
"When items must line up in both rows and columns."

**Q2. When would you choose Flexbox?**
"For toolbars, navigation, button groups and other single-direction content."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Basics | Numbers in placement are **lines**, not columns |
| 2 | `fr` | Shares free space; `minmax(0, 1fr)` stops blow-out |
| 3 | Responsive | `repeat(auto-fit, minmax(min(250px, 100%), 1fr))` |
| 4 | Layout | Named areas must be rectangles |
| 5 | Choice | Grid for two dimensions, Flexbox for one |

---

## Practice Task
A 960px grid has `grid-template-columns: 240px 1fr 1fr` and `gap: 30px`. Find the width of each `1fr` column.

**Answer:** (960 − 240 − 60) ÷ 2 = **330px**.

**Next:** Module 8: Responsive Design
