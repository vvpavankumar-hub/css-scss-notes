# Module 1: CSS Basics

**Goal:** Understand what CSS is, how the browser uses it, how to add it to a page, and how to pick the elements you want to style.

## Contents
1. What is CSS?
2. How the Browser Turns CSS into Pixels
3. CSS Syntax
4. Ways to Add CSS to a Page
5. Basic Selectors
6. CSS Comments
7. Quick Revision Cheat Sheet

**Key terms**
- **Element:** one building block of a page, such as a button or a heading.
- **Browser:** the app that shows web pages, such as Chrome or Safari.
- **Render:** to draw something on the screen.

---

## 1. What is CSS?

### Simple Definition
CSS (Cascading Style Sheets) is the language that controls how a web page **looks**: colors, spacing, fonts and layout. "Cascading" means that when several rules target the same element, the browser follows a fixed order to decide the winner.

### Real-World Analogy
Think of a house. **HTML** is the walls and rooms, **CSS** is the paint and furniture placement, and **JavaScript** is the electricity that makes things work.

### Code Example
```html
<!-- HTML gives the structure and meaning -->
<button class="add-to-cart">Add to Cart</button>
```
```css
/* CSS gives the look */
.add-to-cart {
  background-color: #1d4ed8; /* blue background */
  color: white;              /* white text */
  padding: 12px 24px;        /* space inside the button */
  border: none;              /* remove the default border */
  border-radius: 8px;        /* rounded corners */
  cursor: pointer;           /* hand icon on hover */
}
```

### Common Mistakes / Gotchas
- Thinking CSS is a programming language. It is a **style sheet language**: you describe the result, and the browser works out how to draw it.
- Choosing HTML tags for their looks (using `<h3>` only to get smaller text). Pick tags for meaning and use CSS for looks.
- Thinking a page with no CSS has no styles. Browsers apply their own default styles, called the **user agent stylesheet**.

### Interview Corner
**Q1. What does "cascading" mean in CSS?**
"It is the process the browser uses to resolve conflicts between rules. It looks at origin and importance, cascade layers, specificity, and then source order. Specificity means how precise a selector is."

**Q2. Why should we separate HTML and CSS?**
"Separation makes code easier to maintain and reuse. One stylesheet can style many pages, the browser can cache it, and we can redesign without rewriting the markup."

**Q3. Why does an unstyled page still have margins and large headings?**
"Because every browser ships with a default user agent stylesheet. Teams often use a reset or a normalize file to make those defaults consistent."

---

## 2. How the Browser Turns CSS into Pixels

### Simple Definition
The browser reads HTML and CSS, combines them, works out the size and position of each element, and then draws them. This sequence is called the **critical rendering path**.

### Real-World Analogy
It is like setting up a wedding hall: take the guest list (HTML), read the decoration plan (CSS), decide where each table goes (layout), and then decorate (paint).

### The Steps
```text
HTML  ->  DOM   (tree of elements)     \
                                        ->  Render Tree -> Layout -> Paint -> Composite
CSS   ->  CSSOM (tree of style rules)  /
```
- **Layout:** calculate the size and position of each box.
- **Paint:** fill in colors, text and shadows.
- **Composite:** stack the painted layers into the final picture.

### Code Example
```html
<head>
  <!-- Main styles: the browser waits for this before drawing the page -->
  <link rel="stylesheet" href="styles.css">

  <!-- Print styles: downloaded, but does not block drawing on screen -->
  <link rel="stylesheet" href="invoice-print.css" media="print">
</head>
```

```css
.discount-banner {
  display: none;      /* not drawn and takes no space */
}

.stock-warning {
  visibility: hidden; /* invisible, but still takes up space */
}
```

### Common Mistakes / Gotchas
- Forgetting that CSS is **render-blocking**: the browser holds back drawing until the CSS is ready, so large files make the page feel slow.
- Treating `display: none` and `visibility: hidden` as the same thing.
- Placing the main stylesheet at the bottom of the page. This can cause a flash of unstyled content.

### Interview Corner
**Q1. What is the critical rendering path?**
"The browser builds the DOM from HTML and the CSSOM from CSS, combines them into a render tree, then runs layout, paint and composite."

**Q2. Why is CSS render-blocking?**
"A later rule can override an earlier one, so the browser needs the full set of styles before painting. Otherwise users would see content jump between styles."

**Q3. `display: none` vs `visibility: hidden`?**
"`display: none` removes the element from the layout, so it takes no space. `visibility: hidden` hides it but keeps its space. Both normally hide it from screen readers."

---

## 3. CSS Syntax

### Simple Definition
A CSS **rule** has a **selector** (what to style) and a **declaration block** (how to style it). Each declaration is a `property: value;` pair.

### Real-World Analogy
It is like an instruction to a painter: "**Bedroom walls** (selector): **color** (property) should be **light blue** (value)."

### Code Example
```css
/* selector */
.login-button {
  /* property: value; */
  background-color: #16a34a;
  color: #ffffff;
  font-size: 1rem;      /* rem = size based on the page's root font size */
  padding: 10px 20px;   /* top/bottom, left/right */
}

/* A fallback: browsers use the last value they understand */
.profile-card {
  color: #1d4ed8;               /* older browsers use this */
  color: oklch(0.5 0.2 265);    /* newer browsers use this */
}
```

### Common Mistakes / Gotchas
- Missing a semicolon, which makes the browser ignore that line **and** usually the next one.
- Writing `=` instead of `:`.
- Adding a space between a number and its unit: `10 px` is invalid, `10px` is correct.
- Expecting an error message. The browser silently skips what it does not understand. Check DevTools (the browser's built-in inspection panel).

### Interview Corner
**Q1. What are the parts of a CSS rule?**
"A selector and a declaration block. The block holds declarations, and each declaration has a property and a value."

**Q2. What happens if the browser finds an invalid property or value?**
"It drops only that declaration and carries on. This is why fallbacks work."

**Q3. What happens if one selector in a comma-separated list is invalid?**
"The whole rule is dropped. The exception is inside forgiving selectors such as `:is()` and `:where()`, which skip only the invalid part."

---

## 4. Ways to Add CSS to a Page

### Simple Definition
There are three main ways: **inline** (in a tag's `style` attribute), **internal** (in a `<style>` block) and **external** (in a separate `.css` file). External is the usual choice for real projects.

### Real-World Analogy
- **Inline:** a sticky note on one item.
- **Internal:** a notice board inside one room.
- **External:** a company rulebook that every office follows.

### Code Example
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Checkout</title>

  <!-- 1. External: shared by all pages and cached by the browser -->
  <link rel="stylesheet" href="styles.css">

  <!-- 2. Internal: applies to this page only -->
  <style>
    .order-summary {
      border: 1px solid #d1d5db;
      padding: 16px;
    }
  </style>
</head>
<body>
  <section class="order-summary">
    <!-- 3. Inline: applies to this one element only -->
    <p style="font-weight: bold;">Total: ₹1,499</p>
  </section>
</body>
</html>
```

```css
/* A fourth way: import one CSS file from another.
   @import must come near the top of the file. */
@import url("buttons.css");
```

| Method | Scope | Cached separately | Best for |
|---|---|---|---|
| External | Many pages | Yes | Real projects |
| Internal | One page | No | Single pages, critical CSS |
| Inline | One element | No | Values set by JavaScript, HTML emails |

*Critical CSS means the small set of styles needed to draw the first visible screen.*

### Common Mistakes / Gotchas
- Using inline styles everywhere. They are hard to reuse and hard to override.
- Assuming external CSS always beats internal CSS. With equal specificity, **whichever comes later wins**.
- Using many `@import` lines. The browser finds them late, which can delay loading.
- Writing a wrong file path in `href`, so no styles load.

### Interview Corner
**Q1. Which has higher priority: inline, internal or external CSS?**
"Inline styles beat normal stylesheet rules. Internal and external have no built-in ranking between them: specificity and then source order decide. A stylesheet rule with `!important` can override a normal inline style."

**Q2. `<link>` vs `@import`?**
"`<link>` is in the HTML, so the browser finds it early and can download files in parallel. `@import` is inside CSS, so it is found only after that file arrives. I prefer `<link>` for performance."

**Q3. Why prefer external stylesheets?**
"They are reusable, cacheable and keep the markup clean."

---

## 5. Basic Selectors

### Simple Definition
A selector is a pattern that tells the browser **which elements** to style. The basic ones are universal, element (also called type), class, ID and grouping.

### Real-World Analogy
In a school:
- Universal: "Everyone."
- Element: "All teachers."
- Class: "Everyone in the red house."
- ID: "The student with roll number 27."
- Grouping: "Teachers and office staff."

### Code Example
```html
<form id="login-form">
  <h2>Sign in</h2>
  <input class="form-field" type="email" placeholder="Email">
  <input class="form-field" type="password" placeholder="Password">
  <p class="form-message error">Incorrect password</p>
  <button type="submit">Log in</button>
</form>
```

```css
/* Universal: every element */
* {
  box-sizing: border-box; /* width includes padding and border */
}

/* Element: every <h2> */
h2 {
  font-size: 1.5rem;
}

/* Class: any element with class="form-field" (reusable) */
.form-field {
  display: block;
  width: 100%;
  padding: 8px;
}

/* ID: the one element with id="login-form" */
#login-form {
  max-width: 320px;
}

/* Grouping: same style for several selectors */
h2,
button {
  font-family: system-ui, sans-serif;
}

/* Compound: an element that has BOTH classes (no space) */
.form-message.error {
  color: #b91c1c;
}
```

| Selector | Example | Specificity (ID, class, element) |
|---|---|---|
| Universal | `*` | 0, 0, 0 |
| Element | `h2` | 0, 0, 1 |
| Class | `.form-field` | 0, 1, 0 |
| ID | `#login-form` | 1, 0, 0 |

*Module 2 covers specificity in detail.*

### Common Mistakes / Gotchas
- Confusing `.form-message.error` (one element with both classes) with `.form-message .error` (an `.error` element **inside** `.form-message`).
- Using the same ID on more than one element. An ID should be unique on the page.
- Writing the dot in HTML: use `class="error"`, not `class=".error"`.
- Forgetting that class and ID names are case-sensitive in a standard page.
- Styling mainly with IDs, which makes later overrides difficult.

### Interview Corner
**Q1. Class vs ID selector?**
"A class can be reused on many elements. An ID must be unique and has higher specificity. I use classes for styling and keep IDs for anchors, form labels or JavaScript hooks."

**Q2. Is the universal selector bad for performance?**
"Its cost is negligible in modern browsers for simple uses such as `box-sizing`. The real risk is applying heavy properties to every element."

**Q3. What is the difference between `div, p` and `div p`?**
"`div, p` selects all divs and all paragraphs. `div p` selects only paragraphs inside a div."

---

## 6. CSS Comments

### Simple Definition
A comment is a note for developers that the browser ignores. CSS comments are written between `/*` and `*/`.

### Real-World Analogy
It is like a pencil note in the margin of a book: helpful to readers, but not part of the story.

### Code Example
```css
/* ===== Shopping cart ===== */

.cart-badge {
  position: absolute;
  top: -8px;       /* overlaps the top edge of the cart icon */
  right: -8px;
  z-index: 10;     /* keeps the badge above the icon */
  /* background-color: orange;  old brand color, disabled */
  background-color: #dc2626;
}
```

### Common Mistakes / Gotchas
- Using `//` for comments. It is **not valid in plain CSS** and can break the line that follows. SCSS does allow it.
- Nesting comments. The first `*/` closes the whole comment.
- Writing secrets or internal details in comments. Users can read them unless they are removed during the build.
- Explaining the obvious. Explain **why**, not what.

### Interview Corner
**Q1. How do you write comments in CSS?**
"With `/* */`, for both single and multiple lines."

**Q2. Do comments affect performance?**
"They add a little file size. Minification, which strips unneeded characters, usually removes them in production."

**Q3. How are SCSS comments different?**
"SCSS also supports `//` comments, which never appear in the compiled CSS. `/* */` comments are kept in expanded output."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | CSS and the cascade | CSS controls looks. Conflicts are settled by importance, layers, specificity, then order. |
| 2 | Rendering path | DOM + CSSOM → Render Tree → Layout → Paint → Composite. CSS blocks rendering. |
| 3 | Syntax | `selector { property: value; }`. Invalid declarations are skipped silently. |
| 4 | Adding CSS | Prefer external `<link>`. Inline beats normal stylesheet rules. Avoid many `@import` lines. |
| 5 | Selectors | `*`, `h2`, `.class`, `#id`, `a, b`. A space means "inside"; no space means "both". |

---

## Practice Task
Build a small login card with a heading, two inputs, a button and an error message. Use one external stylesheet, style with classes, and inspect the rules in DevTools.

**Next:** Module 2: Selectors, Cascade & Specificity
