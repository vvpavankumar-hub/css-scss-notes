# Module 10: Modern CSS

**Goal:** Use today's CSS features to write less code (and less JavaScript), and explain them confidently in interviews.

> **Browser support** means which browsers understand a feature. Newer features change quickly, so check MDN or caniuse.com before using them in production. **Baseline** is a label showing a feature works in all major browsers.

## Contents
1. CSS Variables (Custom Properties)
2. `:is()` and `:where()`
3. `:has()`
4. Native Nesting
5. Cascade Layers (`@layer`)
6. Logical Properties
7. Anchor Positioning
8. `@starting-style`
9. View Transitions API
10. Feature Queries (`@supports`)

---

## 1. CSS Variables (Custom Properties)

### Simple Definition
A **custom property** is a named value you define once and reuse with `var()`. It is live, so it can change while the page is running.

### Real-World Analogy
A contact saved in your phone. Change the number once, and every place that uses the contact gets the new one.

### Code Example
```css
:root {                              /* the top element of the page */
  --color-primary: #4f46e5;
  --space-md: 1rem;
}

.btn-checkout {
  background: var(--color-primary);
  padding: var(--space-md);
  border-radius: var(--radius, 8px); /* 8px is the fallback */
  color: white;
}

/* Override for one area only */
.sale-section {
  --color-primary: #dc2626;
}

/* A typed variable: the browser now knows how to animate it */
@property --progress {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}

.upload-bar {
  background: linear-gradient(90deg, #16a34a var(--progress), #e5e7eb 0);
  transition: --progress 0.4s;
  height: 8px;
}
```
```js
// Update the variable from JavaScript
document.querySelector('.upload-bar').style.setProperty('--progress', '60%');
```

### Common Mistakes / Gotchas
- Names are **case-sensitive**: `--Color` and `--color` are different.
- You cannot use `var()` inside a media query condition such as `@media (min-width: var(--bp))`.
- The fallback is used when the variable is not defined. It does not rescue a value of the wrong type.
- Variables are **inherited** (passed down to children) unless `@property` says otherwise.

### Interview Corner
**Q1. CSS variables vs SCSS variables?**
"CSS variables exist in the browser, follow the cascade and can change at runtime. SCSS variables are replaced with fixed values when the code is compiled."

**Q2. How would you build a theme switcher?**
"I define colors as custom properties on the root, override them under a selector such as `[data-theme='dark']`, and toggle that attribute with JavaScript."

**Q3. What does `@property` add?**
"A type, an initial value and control over inheritance. Because the browser knows the type, it can animate the variable."

---

## 2. `:is()` and `:where()`

### Simple Definition
Both let you group selectors to avoid repetition. The difference is **specificity** (the score that decides which rule wins).

### Real-World Analogy
Both are a group invitation: "everyone in sales, marketing or support". `:is()` invites them as VIPs of the highest rank in the group. `:where()` invites them with no rank at all.

### Code Example
```css
/* Without grouping:
   .cart a:hover, .wishlist a:hover, .orders a:hover */
:is(.cart, .wishlist, .orders) a:hover {
  text-decoration: underline;
}

/* Zero-specificity defaults that are easy to override */
:where(.btn) {
  padding: 0.75rem 1rem;
  background: #e5e7eb;
}

.btn-primary {          /* wins without any tricks */
  background: #4f46e5;
}
```

| | `:is()` | `:where()` |
|---|---|---|
| Specificity | Highest item in the list | Always 0 |
| Best for | Shortening selectors | Resets and library defaults |

### Common Mistakes / Gotchas
- `:is(#promo, .card) p` gets **ID-level** specificity, even when it matches through `.card`.
- Neither one can contain pseudo-elements such as `::before`.
- Their lists are **forgiving**: one invalid selector does not break the whole rule.

### Interview Corner
**Q1. Difference between `:is()` and `:where()`?**
"They match the same way. `:is()` takes the specificity of its most specific argument, while `:where()` adds zero."

**Q2. Why do libraries like `:where()`?**
"Users can override library styles with a single class, without `!important`."

**Q3. What is a forgiving selector list?**
"In a normal selector list, one invalid selector throws away the whole rule. In `:is()` and `:where()`, only the invalid item is ignored."

---

## 3. `:has()`

### Simple Definition
`:has()` selects an element based on what is inside it or what follows it. People often call it the "parent selector".

### Real-World Analogy
Putting a sticker on every shopping bag that *contains* a fragile item. You mark the bag, not the item.

### Code Example
```css
/* Highlight a form field that holds an invalid input */
.field:has(input:user-invalid) {
  border-left: 4px solid #dc2626;
}

/* A product card with a sold-out badge looks faded */
.product-card:has(.badge-sold-out) {
  opacity: 0.6;
}

/* Stop page scrolling while the login dialog is open */
body:has(dialog[open]) {
  overflow: hidden;
}

/* A heading followed by a subtitle gets less space */
h2:has(+ .subtitle) {
  margin-bottom: 0.25rem;
}
```

### Common Mistakes / Gotchas
- You cannot put `:has()` inside another `:has()`.
- It takes the specificity of its most specific argument.
- Very broad selectors such as `body:has(*:hover)` can slow down style calculation.
- `:user-invalid` waits until the user interacts. `:invalid` can show errors on a fresh form.

### Interview Corner
**Q1. What problem does `:has()` solve?**
"It lets me style a parent or previous sibling based on its content or state, which used to need JavaScript."

**Q2. Is it only a parent selector?**
"No. With combinators like `+` and `~`, it can also style an element based on its following siblings."

**Q3. How do you check support in CSS?**
"With `@supports selector(:has(a)) { ... }`."

---

## 4. Native Nesting

### Simple Definition
**Nesting** means writing child rules inside a parent rule. Browsers now understand this without SCSS.

### Real-World Analogy
Folders inside folders: related files stay together.

### Code Example
```css
.cart-item {
  display: flex;
  gap: 1rem;

  .title { font-weight: 600; }          /* .cart-item .title */

  & + .cart-item {                      /* & means "the parent selector" */
    border-top: 1px solid #e5e7eb;
  }

  &:hover { background: #f9fafb; }

  &.is-removing { opacity: 0.4; }

  @media (width < 40rem) {              /* applies to .cart-item */
    flex-direction: column;
  }
}
```

### Common Mistakes / Gotchas
- `&__title` does **not** build `.cart-item__title` in native CSS. That string joining is an SCSS feature.
- `&:hover` and `:hover` differ. Without `&`, `:hover` means "a hovered descendant".
- `&` behaves like `:is()`, so a parent list containing an ID raises specificity.
- Deep nesting creates long selectors that are hard to override. Aim for three levels at most.

### Interview Corner
**Q1. Native nesting vs SCSS nesting?**
"Native nesting is read directly by the browser. SCSS compiles to flat CSS first and can join strings with `&`, which native CSS cannot."

**Q2. What does `&` mean?**
"It refers to the elements matched by the parent rule."

**Q3. Do you still need SCSS?**
"It depends on the project. Nesting and variables are native now, but SCSS still gives mixins, loops, maps and modules at build time."

---

## 5. Cascade Layers (`@layer`)

### Simple Definition
**Layers** let you group CSS and decide which group wins, regardless of specificity.

### Real-World Analogy
A company hierarchy: a manager's decision beats an intern's, even if the intern writes a very detailed one.

### Code Example
```css
/* Declare the order once: later layers win */
@layer reset, base, components, utilities;

/* Put third-party CSS in a low-priority layer */
@import url("datepicker.css") layer(base);

@layer reset {
  * { box-sizing: border-box; margin: 0; }
}

@layer components {
  #checkout-form .btn { display: inline-block; } /* high specificity */
}

@layer utilities {
  .hidden { display: none; }                     /* still wins */
}
```
`@import` must come before all other rules. Only a layer order line like the one above may precede it.

### Common Mistakes / Gotchas
- **Unlayered** styles beat all layered normal styles.
- With `!important`, the order **reverses**: earlier layers win.
- The first time a layer name appears sets its position.
- Specificity still matters **inside** a layer.

### Interview Corner
**Q1. Why use cascade layers?**
"To make priority predictable and avoid specificity fights, especially with third-party CSS."

**Q2. Layered vs unlayered: which wins?**
"For normal declarations, unlayered wins."

**Q3. Where do layers sit in the cascade?**
"After origin and importance, and before specificity. So layer order is checked first."

---

## 6. Logical Properties

### Simple Definition
**Logical properties** use "start" and "end" instead of "left" and "right", so layouts adapt to the writing direction.

### Real-World Analogy
Saying "the front of the queue" instead of "the left side". It stays correct whichever way the queue faces.

### Code Example
```css
.cart-summary {
  inline-size: 100%;          /* width in English */
  max-inline-size: 30rem;
  margin-inline: auto;        /* left and right: centers the box */
  padding-block: 1.5rem;      /* top and bottom */
}

.cart-badge {
  position: absolute;
  inset-block-start: 0;       /* top */
  inset-inline-end: 0;        /* right in English, left in Arabic */
}

.alert {
  border-inline-start: 4px solid #f59e0b;
  text-align: start;
}
```

- **Inline axis:** the direction text flows.
- **Block axis:** the direction paragraphs stack.

### Common Mistakes / Gotchas
- Inline is not always horizontal. In vertical writing modes it runs top to bottom.
- Mixing `margin-left` and `margin-inline-start` on one element causes confusing overrides.
- Set direction with the HTML `dir="rtl"` attribute, not only with CSS.

### Interview Corner
**Q1. Why use logical properties?**
"One stylesheet works for left-to-right and right-to-left languages."

**Q2. What is `margin-inline-start` in Arabic?**
"The right margin, because text starts on the right."

**Q3. What does `inset` do?**
"It is shorthand for `top`, `right`, `bottom` and `left`."

---

## 7. Anchor Positioning

### Simple Definition
**Anchor positioning** places one element next to another using only CSS, for tooltips and dropdowns.

### Real-World Analogy
A name tag clipped to a person. When the person moves, the tag moves too.

### Code Example
```html
<button class="account-btn" popovertarget="account-menu">My Account</button>
<div id="account-menu" class="account-menu" popover>
  <a href="/orders">Orders</a>
  <a href="/logout">Log out</a>
</div>
```
A **popover** is a built-in HTML pop-up that opens above the page and closes when you click outside.
```css
.account-btn { anchor-name: --account; }

.account-menu {
  position: fixed;
  position-anchor: --account;
  inset: auto;                         /* remove popover's default centering */
  margin: 0;
  position-area: block-end span-inline-end;  /* below, extending to the end */
  position-try-fallbacks: flip-block;  /* move above if no room below */
}
```

### Common Mistakes / Gotchas
- This feature reached all major browsers only recently. Older versions need a fallback position or a JavaScript library.
- Anchor names must start with `--`.
- Visual placement does not create an accessible relationship. Use correct HTML and ARIA (attributes that describe elements to screen readers).

### Interview Corner
**Q1. What did we use before anchor positioning?**
"JavaScript that measured positions, often through libraries such as Floating UI."

**Q2. How do you handle a tooltip hitting the screen edge?**
"With `position-try-fallbacks`, for example `flip-block` or `flip-inline`."

**Q3. Must the anchor be the parent?**
"No. It is linked by name, so the two can be in different places in the HTML, subject to some containment rules."

---

## 8. `@starting-style`

### Simple Definition
`@starting-style` sets the "before" values for an element that is appearing for the first time, so it can transition in.

### Real-World Analogy
Telling an actor where to stand backstage, so they can walk on instead of suddenly appearing.

### Code Example
```css
/* Animate the account menu from Section 7 */
.account-menu {
  opacity: 0;
  translate: 0 -8px;
  transition:
    opacity 0.2s,
    translate 0.2s,
    display 0.2s allow-discrete,
    overlay 0.2s allow-discrete;
}

.account-menu:popover-open {
  opacity: 1;
  translate: 0 0;
}

/* Must come after the open rule: same specificity */
@starting-style {
  .account-menu:popover-open {
    opacity: 0;
    translate: 0 -8px;
  }
}
```
`allow-discrete` lets properties that switch in one step, such as `display`, take part in a transition.

### Common Mistakes / Gotchas
- Placing `@starting-style` before the open rule means the open values override it.
- It only helps **entry**. The exit uses the closed-state styles plus `allow-discrete`.
- Exit animation support varies. In unsupported browsers the menu simply closes at once.

### Interview Corner
**Q1. Why can't a normal transition animate from `display: none`?**
"The element had no previous rendered style, so there is no starting value."

**Q2. What is `transition-behavior: allow-discrete`?**
"It allows discrete properties like `display` to be transitioned, so they switch at the right moment."

**Q3. How did we do this before?**
"By forcing a reflow or waiting a frame with JavaScript, then adding a class."

---

## 9. View Transitions API

### Simple Definition
The **View Transitions API** animates between two states of a page. The browser takes a snapshot of the old view and blends it into the new one.

### Real-World Analogy
A slide transition in a presentation.

### Code Example
```js
const list = document.querySelector('.cart-list');

function removeItem(item) {
  const update = () => item.remove();

  // Fallback for browsers without support
  if (!document.startViewTransition) return update();

  document.startViewTransition(update);
}

list.addEventListener('click', (event) => {
  const button = event.target.closest('.remove-btn');
  if (button) removeItem(button.closest('.cart-item'));
});
```
```css
/* Each item moves on its own. Names must be unique, e.g.
   <li class="cart-item" style="view-transition-name: item-42"> */

::view-transition-group(*) {
  animation-duration: 0.3s;
}

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}

/* Between separate pages of the same site: add to both pages */
@view-transition {
  navigation: auto;
}
```

### Common Mistakes / Gotchas
- Two visible elements with the same `view-transition-name` cause the transition to be skipped.
- Transitions between separate pages have narrower browser support than those within one page.
- In React, the DOM must update inside the callback, often using `flushSync`.
- Keep the update fast, because the page appears frozen while it runs.

### Interview Corner
**Q1. How does a view transition work?**
"The browser captures the old state, runs my DOM update, then animates from the old snapshot to the live new state."

**Q2. What does `view-transition-name` do?**
"It gives an element its own transition group, so it can move separately from the rest of the page."

**Q3. How do you use it safely?**
"As progressive enhancement: check that the method exists, otherwise update the DOM directly, and respect reduced motion."

---

## 10. Feature Queries (`@supports`)

### Simple Definition
`@supports` applies CSS only when the browser understands a property, value or selector.

### Real-World Analogy
Checking that a shop accepts cards before you plan to pay by card.

### Code Example
```css
.product-list { display: flex; flex-wrap: wrap; }  /* fallback first */

@supports (grid-template-rows: subgrid) {
  .product-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
}
@supports selector(:has(a)) {
  .card:has(img) { padding-top: 0; }
}
@supports not (backdrop-filter: blur(1px)) {
  .shop-header { background: white; }
}
```

### Common Mistakes / Gotchas
- Writing the fallback after the `@supports` block, so it overrides the new styles.
- Treating a passed check as proof that the feature has no bugs.
- Forgetting that conditions can be combined with `and`, `or` and `not`.

### Interview Corner
**Q1. What is progressive enhancement?**
"Build a working base first, then add newer features for browsers that support them."

**Q2. How do you check for a selector?**
"With `@supports selector(...)`."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Variables & nesting | Variables are live and inherited; native `&` cannot join class names |
| 2 | `:is()`, `:where()`, `:has()` | `:is` takes the highest specificity, `:where` is zero, `:has` styles by content |
| 3 | Layers | Later layer wins; unlayered beats layered; `!important` reverses it |
| 4 | Logical & anchor positioning | Use start/end, not left/right; link with `anchor-name` and `position-anchor` |
| 5 | Entry & view animations | `@starting-style` for first appearance; `startViewTransition()` between states |
| 6 | Feature queries | `@supports` applies CSS only if the browser understands it; write the fallback first |

---

## Practice Task

**Part A: Predict the color.**
```css
@layer base, theme;
@layer theme { .btn { color: green; } }
@layer base  { #pay.btn { color: red; } }
```
What color is `<button id="pay" class="btn">`?

**Answer:** Green. `theme` comes later in the declared order, so specificity in `base` does not matter.

**Part B:** Without JavaScript, turn the "Place Order" button grey when the form has an unchecked terms checkbox.

**Answer:**
```css
.order-form:has(input[name="terms"]:not(:checked)) .btn-order {
  background: #9ca3af;
}
```
This changes only the look. Add `required` to the checkbox and validate on the server too.

---

**Next:** Module 11: Performance, Accessibility & Architecture
