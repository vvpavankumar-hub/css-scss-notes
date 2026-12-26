# Module 4: Units, Colors & Typography

**Goal:** Choose the right unit, define colors confidently and make text readable on every screen.

## Contents
1. Absolute and Relative Units
2. `em` and `rem`
3. Viewport Units (`vh`, `vw`, `dvh`, `svh`, `lvh`)
4. `calc()`, `min()`, `max()`, `clamp()`
5. Color Formats
6. `oklch()` and `color-mix()`
7. Typography Basics
8. Web Fonts
9. Quick Revision Cheat Sheet

---

## 1. Absolute and Relative Units

### Simple Definition
An **absolute** unit such as `px` does not depend on other elements. A **relative** unit such as `%` or `rem` is calculated from something else.

### Real-World Analogy
"Cut 30 cm of ribbon" is absolute. "Cut half of this ribbon" is relative.

| Unit | Relative to |
|---|---|
| `px` | A CSS pixel (not necessarily one physical screen dot) |
| `%` | Depends on the property, often the parent's size |
| `em` | Font size (see section 2) |
| `rem` | Root (`<html>`) font size |
| `ch` | Width of the "0" character |
| `lh` | The element's line height |

### Code Example
```css
.product-grid-item { width: 50%; }    /* half of the parent */
.article-body      { max-width: 65ch; } /* comfortable line length */
.divider           { height: 1px; }   /* a thin, fixed line */
```

### Common Mistakes / Gotchas
- Using `px` for all font sizes, which ignores the user's default font size setting.
- Assuming `%` always means "of the parent's width". In `line-height` it refers to font size, and in `translate` to the element itself.

### Interview Corner
**Q1. Which units do you use and when?**
"`rem` for font sizes and spacing, `%`, `fr` or viewport units for layout, `px` for hairline borders and shadows."

**Q2. Is a CSS pixel the same as a device pixel?**
"No. High-density screens use several device pixels to draw one CSS pixel."

---

## 2. `em` and `rem`

### Simple Definition
`rem` is based on the **root** font size, usually 16px by default. `em` is based on the **current element's** font size, except inside `font-size` itself, where it uses the parent's.

### Real-World Analogy
`rem` is the company-wide standard. `em` is your own team's standard.

### Code Example
```css
html { font-size: 100%; }  /* respects the user's setting */

h1 { font-size: 2rem; }    /* 32px when root is 16px */

.button {
  font-size: 1rem;         /* 16px */
  padding: 0.5em 1em;      /* 8px 16px */
}
.button-large {
  font-size: 1.25rem;      /* 20px: padding grows to 10px 20px */
}
```

### Common Mistakes / Gotchas
- **Compounding:** nested lists with `font-size: 0.8em` get smaller at each level (16 → 12.8 → 10.24px).
- Setting `html { font-size: 16px }`, which overrides the user's preference.

### Interview Corner
**Q1. `em` vs `rem`?**
"`rem` always refers to the root font size. `em` depends on local font size, so it can compound."

**Q2. When is `em` better?**
"When spacing should scale with a component's own text, such as button padding."

---

## 3. Viewport Units

### Simple Definition
The **viewport** is the visible area of the page. `1vw` is 1% of its width and `1vh` is 1% of its height.

### Real-World Analogy
A mobile browser's address bar is like a window blind that moves. The visible window gets taller or shorter as you scroll.

| Unit | Height used | Good for |
|---|---|---|
| `svh` | **Small**: browser bars showing | Content that must always fit |
| `lvh` | **Large**: browser bars hidden | Backgrounds that should cover fully |
| `dvh` | **Dynamic**: changes as bars move | Full-height app screens |

### Code Example
```css
.login-screen {
  min-height: 100vh;   /* fallback for old browsers */
  min-height: 100dvh;  /* follows the mobile address bar */
}
.hero-banner {
  min-height: 100svh;  /* button stays visible on first load */
}
```

### Common Mistakes / Gotchas
- Using `100vh` on mobile, where the bottom button can hide behind browser bars.
- Using `100vw` for full width. It can include the scrollbar and cause horizontal scrolling. Block elements are already full width.
- Expecting `dvh` to shrink for the on-screen keyboard. By default it generally does not.

### Interview Corner
**Q1. Why were `dvh`, `svh` and `lvh` added?**
"On mobile, browser bars show and hide, so one `vh` value could not describe the visible height. These units cover the small, large and current sizes."

**Q2. Is there a downside to `dvh`?**
"The layout can resize while the user scrolls. If that is distracting, I use `svh`."

---

## 4. `calc()`, `min()`, `max()`, `clamp()`

### Simple Definition
These functions let the browser calculate values. `clamp(min, preferred, max)` keeps a flexible value within limits.

### Real-World Analogy
A thermostat that follows the weather but never goes below 20° or above 26°.

### Code Example
```css
.main-content { height: calc(100dvh - 64px); }  /* minus the header */
.container    { width: min(100% - 32px, 1200px); } /* the smaller one */
.sidebar      { width: max(240px, 20%); }       /* the larger one */

/* Fluid heading: between 24px and 40px */
.page-title { font-size: clamp(1.5rem, 1rem + 2vw, 2.5rem); }
/* At a 1000px viewport: 16 + 20 = 36px */
```

### Common Mistakes / Gotchas
- Writing `calc(100%-20px)`. `+` and `-` need spaces on both sides.
- Using only `vw` for font size. Text then responds poorly to zoom. Mix it with `rem`.
- Reading `min()` as "minimum size". It picks the smaller value, so it acts as an upper limit.

### Interview Corner
**Q1. Explain `clamp()`.**
"It takes a minimum, preferred and maximum value. I use it for fluid type and spacing without many media queries."

**Q2. Can `calc()` mix units?**
"Yes, such as `%` and `px`, because the browser resolves them at run time."

---

## 5. Color Formats

### Simple Definition
CSS can describe one color in several ways: names, **hex**, **RGB** (red, green, blue) and **HSL** (hue, saturation, lightness).

### Real-World Analogy
The same house can be found by its name, street address or map coordinates.

### Code Example
```css
.sale-tag     { color: crimson; }             /* named */
.pay-button   { background: #2563eb; }        /* hex */
.overlay      { background: rgb(0 0 0 / 50%); } /* RGB, half transparent */
.success-note { color: hsl(142 70% 30%); }    /* HSL */
.icon-button {
  color: #1d4ed8;
  border: 1px solid currentColor;             /* same as the text color */
}
```

### Common Mistakes / Gotchas
- Using `opacity: 0.5` for a see-through background. It fades the text and children too. Use an alpha color.
- Low contrast text. A common target is 4.5:1 for normal text and 3:1 for large text.
- Showing errors by color alone. Add text or an icon.

### Interview Corner
**Q1. `opacity` vs alpha in a color?**
"`opacity` affects the whole element and its children. Alpha affects only that color."

**Q2. What is `currentColor`?**
"A keyword for the element's `color` value, handy for icons and borders."

---

## 6. `oklch()` and `color-mix()`

### Simple Definition
`oklch(lightness chroma hue)` describes color in a way that matches human vision better. `color-mix()` blends two colors inside CSS. **Chroma** means color strength.

### Real-World Analogy
`oklch` is a lamp with honest brightness, strength and shade knobs. `color-mix` is mixing paint.

### Code Example
```css
:root {
  --brand: oklch(0.55 0.2 260);  /* a blue */
}
.button        { background: var(--brand); color: white; }
.button:hover  { background: color-mix(in oklch, var(--brand) 85%, black); }
.button-subtle { background: color-mix(in oklch, var(--brand) 12%, white); }
.focus-glow    { box-shadow: 0 0 0 4px color-mix(in srgb, var(--brand) 40%, transparent); }
```

### Common Mistakes / Gotchas
- Using a large chroma value. It usually sits between 0 and about 0.4, and some combinations are outside what a screen can show.
- Forgetting `in <color space>` in the classic `color-mix()` syntax. Include it for wide support.

### Interview Corner
**Q1. Why `oklch` over `hsl`?**
"Equal lightness values look similarly bright across hues, so palettes and contrast are more predictable."

**Q2. Where does `color-mix()` help?**
"Creating hover, border and tint shades from one brand color at run time, which works with CSS variables."

---

## 7. Typography Basics

### Simple Definition
Typography is how text looks and reads: font family, size, weight, line height and spacing.

### Real-World Analogy
The same letter is easy or tiring to read depending on the handwriting and line spacing.

### Code Example
```css
body {
  font-family: "Inter", system-ui, sans-serif; /* fallbacks in order */
  font-size: 1rem;
  line-height: 1.6;          /* unitless: scales with each element */
}
.card-title {
  font-weight: 600;
  letter-spacing: -0.01em;
  text-wrap: balance;        /* evens out heading lines */
}
.price-column {
  text-align: right;
  font-variant-numeric: tabular-nums; /* digits line up */
}
.nav-label { text-transform: uppercase; }
```

### Common Mistakes / Gotchas
- Giving `line-height` a unit such as `24px`, so large headings overlap.
- Leaving out a generic fallback such as `sans-serif`.

### Interview Corner
**Q1. Why use unitless `line-height`?**
"Children inherit the multiplier and calculate it from their own font size. With percentages or `em`, they inherit the computed length."

**Q2. What is a font stack?**
"An ordered list of fonts. The browser uses the first available one that has the character."

---

## 8. Web Fonts

### Simple Definition
A web font is a font file the browser downloads, declared with `@font-face`.

### Real-World Analogy
Bringing your own uniform instead of wearing whatever the venue has.

### Code Example
```html
<!-- Fetch the important font early -->
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
```
```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2"); /* compressed format */
  font-weight: 100 900;   /* variable font: one file, many weights */
  font-display: swap;     /* show fallback text first */
}
```

### Common Mistakes / Gotchas
- Loading many weights you never use.
- Leaving out `crossorigin` on a font preload, which can download it twice.

### Interview Corner
**Q1. FOIT vs FOUT?**
"Flash of Invisible Text hides text while the font loads. Flash of Unstyled Text shows a fallback and then swaps."

**Q2. How do you optimise font loading?**
"Use WOFF2, include only needed characters and weights, set `font-display`, and preload the critical font."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | `rem` / `em` | Root vs local font size; `em` can compound |
| 2 | Viewport | `svh` small, `lvh` large, `dvh` changes live |
| 3 | `clamp()` | minimum, preferred, maximum |
| 4 | Colors | Alpha beats `opacity` for backgrounds; `oklch` + `color-mix` for palettes |
| 5 | Text | Unitless `line-height`, font fallbacks, `font-display: swap` |

---

## Practice Task
Root size is 16px. A parent has `font-size: 20px`. The child has `font-size: 1.5em; padding: 1em; margin: 1rem`. Find all three pixel values.

**Answers:** font size 30px, padding 30px, margin 16px.

**Next:** Module 5: Display & Positioning
