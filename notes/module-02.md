# Module 2: Selectors, Cascade & Specificity

**Goal:** Target exactly the elements you want, and understand why one style wins over another.

## Contents
1. Combinators
2. Attribute Selectors
3. Pseudo-classes
4. Pseudo-elements
5. Inheritance
6. The Cascade
7. Specificity
8. `!important`
9. Quick Revision Cheat Sheet

**Family words used in this module** (they describe how elements sit inside each other)
- **Parent / child:** an element and the element directly inside it.
- **Descendant:** any element inside another, at any depth.
- **Sibling:** elements that share the same parent.

---

## 1. Combinators

### Simple Definition
A combinator is a symbol between two selectors that describes how the elements are **related**.

### Real-World Analogy
In a family: "anyone descended from grandpa", "only his own children", "the sister born right after me", and "all sisters born after me".

### Code Example
```html
<ul class="cart">
  <li class="cart-item">Shoes <span class="price">₹2,000</span></li>
  <li class="cart-item">Socks <span class="price">₹200</span></li>
  <li class="cart-total">Total <span class="price">₹2,200</span></li>
</ul>
```
```css
/* Descendant (space): any .price inside .cart, at any depth */
.cart .price { font-variant-numeric: tabular-nums; } /* equal-width digits */

/* Child (>): only direct children of .cart */
.cart > li { padding: 8px 0; }

/* Next sibling (+): a .cart-item right after another .cart-item */
.cart-item + .cart-item { border-top: 1px solid #e5e7eb; }

/* Subsequent sibling (~): every later sibling of a .cart-item */
.cart-item ~ .cart-total { font-weight: 700; }
```

### Common Mistakes / Gotchas
- Using a space when you meant `>`, which also styles nested lists.
- Expecting `+` or `~` to select **earlier** siblings. They only look forward.
- Writing long chains such as `body div.main ul li span`. They break when the HTML changes.

### Interview Corner
**Q1. Difference between `div p` and `div > p`?**
"`div p` matches any paragraph inside a div, however deep. `div > p` matches only direct children."

**Q2. Difference between `+` and `~`?**
"`+` matches only the immediately following sibling. `~` matches all following siblings."

**Q3. How does the browser read selectors?**
"Right to left. It first matches the rightmost part, called the key selector, then checks the ancestors or siblings."

---

## 2. Attribute Selectors

### Simple Definition
They select elements based on an HTML **attribute** (extra information on a tag, such as `type` or `href`) or its value.

### Real-World Analogy
Searching your email: "has an attachment", "sender ends with @company.com".

### Code Example
```css
input[type="password"] { letter-spacing: 2px; } /* exact value */
a[href^="https://"]    { color: #0f766e; }      /* starts with */
a[href$=".pdf"]        { font-weight: 600; }    /* ends with */
a[href*="offers"]      { color: #b45309; }      /* contains */
button[disabled]       { opacity: 0.5; }        /* attribute exists */
[data-status="out-of-stock"] { color: #b91c1c; } /* custom data-* attribute */
input[value="yes" i]   { outline: 1px solid; }  /* i = ignore letter case */
```

### Common Mistakes / Gotchas
- Mixing up `^=` (start), `$=` (end) and `*=` (contains).
- Expecting `[value="..."]` to follow what the user types. It checks the HTML attribute, not the live value.

### Interview Corner
**Q1. How do you style all external HTTPS links?**
"With `a[href^='https://']`. If our own links are absolute too, I would exclude our domain with `:not()`."

**Q2. What is the specificity of an attribute selector?**
"The same as a class: 0,1,0."

---

## 3. Pseudo-classes

### Simple Definition
A pseudo-class (one colon, `:`) selects an element in a certain **state or position**, such as hovered, focused or first.

### Real-World Analogy
The same person can be "sleeping", "working" or "first in the queue". The person is the same, but the state differs.

### Code Example
```css
/* Link states: keep this order (LVHA) */
a:link    { color: #1d4ed8; }
a:visited { color: #6d28d9; }
a:hover   { text-decoration: underline; }
a:active  { color: #b91c1c; }

/* User actions */
.pay-button:hover { background: #15803d; }
.pay-button:focus-visible { outline: 3px solid #f59e0b; } /* mainly keyboard focus */
.pay-button:disabled { cursor: not-allowed; }

/* Forms */
.email:user-invalid { border-color: #dc2626; } /* only after the user interacts */
.terms:checked + label { font-weight: 700; }

/* Position */
.order-row:nth-child(even) { background: #f9fafb; } /* zebra stripes */
.order-row:first-child { border-top: 0; }
.order-row:last-child  { border-bottom: 0; }

/* Logic */
.nav-link:not(.active) { opacity: 0.7; }
.card:has(img) { padding-top: 0; }             /* a card that contains an image */
:is(header, footer) a { text-decoration: none; }
:where(article) h2 { margin-top: 2rem; }       /* very easy to override */
```

### Common Mistakes / Gotchas
- Confusing `:nth-child` with `:nth-of-type`. `p:nth-child(2)` means "a `p` that is the 2nd child". `p:nth-of-type(2)` means "the 2nd `p` among its siblings".
- Removing focus outlines with `outline: none` and adding no replacement. Keyboard users lose their place.
- Writing `:hover` before `:visited`, so the hover color never shows on visited links.
- Relying on `:hover` for important content. Touch screens have no true hover.

### Interview Corner
**Q1. `:focus` vs `:focus-visible`?**
"`:focus` matches whenever the element has focus. `:focus-visible` matches when the browser decides a focus ring is useful, typically for keyboard users."

**Q2. What is `:has()` used for?**
"It selects an element based on what is inside it or after it. It is often called the parent selector."

**Q3. What does `:nth-child(3n+1)` select?**
"The 1st, 4th, 7th child and so on."

---

## 4. Pseudo-elements

### Simple Definition
A pseudo-element (two colons, `::`) styles a **specific part** of an element, or adds a decorative box that is not in the HTML.

### Real-World Analogy
Highlighting only the first word of a page, or sticking a "New" tag on a product without changing the product.

### Code Example
```css
/* Red asterisk after required field labels */
.required-label::after {
  content: " *";        /* required, even if it is "" */
  color: #dc2626;
}

/* Decorative dot before an online user's name */
.user-online::before {
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 6px;
  border-radius: 50%;
  background: #16a34a;
}

input::placeholder  { color: #6b7280; }   /* hint text */
.article::first-line   { font-weight: 600; }
.features li::marker   { color: #2563eb; }  /* list bullet */
::selection            { background: #fde68a; } /* highlighted text */
```

### Common Mistakes / Gotchas
- Forgetting `content`, so `::before` or `::after` never appears.
- Using them on `<input>` or `<img>`, where `::before` and `::after` generally do not work.
- Putting important text in `content`. It is hard to translate and screen reader support can vary.

### Interview Corner
**Q1. Pseudo-class vs pseudo-element?**
"A pseudo-class targets a state, such as `:hover`. A pseudo-element targets a part or a generated box, such as `::before`."

**Q2. Are `::before` and `::after` added to the DOM?**
"No. They are rendered inside the element, before and after its content, but are not DOM nodes."

---

## 5. Inheritance

### Simple Definition
Some properties pass automatically from a parent to its children, mostly **text** properties. Box properties usually do not.

### Real-World Analogy
A child may inherit the family surname, but not the parent's clothes.

| Usually inherited | Usually NOT inherited |
|---|---|
| `color`, `font-family`, `font-size` | `margin`, `padding`, `border` |
| `line-height`, `text-align` | `width`, `height`, `background` |
| `visibility`, `cursor`, custom properties (`--name`) | `display`, `position` |

### Code Example
```css
body {
  font-family: system-ui, sans-serif; /* passes down to the page */
  color: #111827;
}

/* Form controls do not take the page font by default */
button, input, select, textarea {
  font: inherit;
}

.breadcrumb a { color: inherit; }  /* take the parent's color */
.reset-margin { margin: initial; } /* the CSS specification's default */
.plain-box    { all: unset; }      /* inherit if inheritable, else initial */
.native-list  { list-style: revert; } /* back to the browser's style */
```

### Common Mistakes / Gotchas
- Thinking `initial` means "the browser's default look". It means the specification's default. Use `revert` for the browser's style.
- Expecting an inherited value to beat a direct rule. Any rule that targets the element wins over inheritance.

### Interview Corner
**Q1. Name the CSS-wide keywords.**
"`inherit`, `initial`, `unset`, `revert` and `revert-layer`."

**Q2. `#card { color: red }` and `p { color: blue }`: what color is a `p` inside `#card`?**
"Blue. The `p` rule targets the paragraph directly, while red only arrives by inheritance. The ID's specificity does not travel down."

---

## 6. The Cascade

### Simple Definition
The cascade is the browser's **tie-breaking process** when several declarations set the same property on the same element.

### Real-World Analogy
Office instructions: company policy, then department rules, then how specific the instruction is, and finally the latest email.

### The Order of Checks (the first difference decides)
1. **Origin and importance:** who wrote it (browser, user or website), and is it `!important`?
2. **Inline styles:** a `style` attribute beats selector-based rules of the same importance.
3. **Cascade layers** (`@layer`): named groups with their own priority.
4. **Specificity:** how precise the selector is.
5. **Source order:** the later rule wins.

(Modern CSS also has `@scope` proximity, checked between 4 and 5.)

### Code Example
```css
/* Layers: later layers beat earlier ones, whatever the specificity */
@layer base, components;

@layer base {
  #checkout button { background: gray; }
}

@layer components {
  .btn-primary { background: #2563eb; } /* wins */
}

/* Source order: same specificity, so the later one wins */
.price { color: black; }
.price { color: green; } /* wins */
```

### Common Mistakes / Gotchas
- Thinking the last rule always wins. Order is checked **last**.
- Forgetting that normal styles **outside** any layer beat normal styles inside layers.
- Thinking the order of class names in HTML matters. `class="a b"` and `class="b a"` behave the same.

### Interview Corner
**Q1. Explain the cascade.**
"The browser compares origin and importance, then inline styles, layers, specificity and finally source order."

**Q2. How do you override third-party CSS cleanly?**
"I import it into a low-priority cascade layer. My own styles then win without long selectors or `!important`."

---

## 7. Specificity

### Simple Definition
Specificity is a **score** for a selector, written as three columns: **(IDs, classes, elements)**. Attributes and pseudo-classes count as classes. Pseudo-elements count as elements.

### Real-World Analogy
Olympic medals: one gold ranks above any number of silvers. One ID beats any number of classes.

### Code Example
```css
p                        {}  /* 0,0,1 */
.price                   {}  /* 0,1,0 */
.card p.price            {}  /* 0,2,1 */
nav ul li a:hover        {}  /* 0,1,4 */
a[href^="https"]::after  {}  /* 0,1,2 */
#cart .item p            {}  /* 1,1,1 */
```

**Special cases**

| Selector | Specificity |
|---|---|
| `*` and combinators | Add nothing |
| `:where(...)` | Always zero |
| `:is()`, `:not()`, `:has()` | That of the most specific selector inside |

```css
:where(#app) .btn { }  /* 0,1,0 : the ID is ignored */
.btn:not(#save)   { }  /* 1,1,0 : the ID counts */
```

### Common Mistakes / Gotchas
- Adding the columns like a normal number. Eleven classes (0,11,0) still lose to one ID (1,0,0).
- Fixing conflicts by stacking more selectors, which starts a "specificity war".

### Interview Corner
**Q1. Which wins: `#nav a` or `.header .menu .list a`?**
"`#nav a` is 1,0,1. The other is 0,3,1. The ID selector wins."

**Q2. `:is()` vs `:where()`?**
"They match the same elements. `:is()` takes the specificity of its strongest argument, while `:where()` has zero, which suits base styles and libraries."

**Q3. How do you keep specificity manageable?**
"Use single classes, avoid IDs in styling, keep selectors short, and use `:where()` or cascade layers."

---

## 8. `!important`

### Simple Definition
`!important` lifts a declaration above normal declarations, whatever their specificity.

### Real-World Analogy
An emergency siren. It works well when rare, and nobody can cope when every car uses one.

### Code Example
```css
/* Reasonable use: a utility that must always hide */
.is-hidden { display: none !important; }

/* Reasonable use: override a third-party widget's inline style */
.chat-widget { z-index: 100 !important; }
```

### Common Mistakes / Gotchas
- Using it as the first fix. Check DevTools to see which rule is winning.
- Not knowing that it **reverses layer order**: among `!important` declarations, earlier layers beat later ones.
- Thinking nothing can beat it. Another important declaration with higher priority can.

### Interview Corner
**Q1. When is `!important` acceptable?**
"For utility classes, accessibility overrides, or third-party styles I cannot change."

**Q2. Two `!important` rules conflict. Which wins?**
"The normal cascade checks continue among them: inline first, then layers in reverse order, then specificity, then source order."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Combinators | Space = any depth, `>` = child, `+` = next sibling, `~` = later siblings |
| 2 | Pseudo | `:` is a state or position. `::` is a part or generated box (needs `content` for before/after). |
| 3 | Inheritance | Text styles mostly inherit; box styles do not. A direct rule beats inheritance. |
| 4 | Cascade | Importance → inline → layers → specificity → order |
| 5 | Specificity | (ID, class, element). `:where()` is zero. Avoid `!important` wars. |

---

## Practice Task
Score each selector, then check your answers: `.menu li`, `#main .title`, `input[type="text"]:focus`, `:where(.card) h3`.

**Answers:** 0,1,1 · 1,1,0 · 0,2,1 · 0,0,1

**Next:** Module 3: Box Model
