# Module 12: SCSS Basics

**Goal:** Set up Dart Sass, compile SCSS to CSS, and use variables, nesting, `&` and data types with confidence.

## Contents
1. What Are Sass and SCSS?
2. Setup
3. Compiling
4. Variables
5. Variable Scope, `!default` and `!global`
6. Nesting
7. The Parent Selector `&`
8. Data Types
9. Math and Operators

---

## 1. What Are Sass and SCSS?

### Simple Definition
**Sass** is a **preprocessor**: a tool that turns an extended style language into normal CSS. **SCSS** is its most popular syntax, which looks like CSS with extra powers.

### Real-World Analogy
Writing a recipe in shorthand, then having an assistant write it out in full for the cook. The cook (browser) only reads the full version.

### Code Example
```scss
// SCSS syntax (.scss): braces and semicolons
$primary: #4f46e5;

.btn-buy {
  background: $primary;
}
```
```sass
// Indented syntax (.sass): no braces or semicolons
$primary: #4f46e5

.btn-buy
  background: $primary
```
**Dart Sass** is the main, actively developed version of Sass.

### Common Mistakes / Gotchas
- Browsers cannot read `.scss` files. You must compile them.
- `node-sass` (built on LibSass) and Ruby Sass are obsolete. Use the `sass` package.
- Any normal CSS is generally valid SCSS, but not the other way round.

### Interview Corner
**Q1. Sass vs SCSS?**
"Sass is the language and tool. SCSS is one of its two syntaxes, the one that is close to CSS."

**Q2. Why use SCSS when CSS has variables and nesting?**
"SCSS adds build-time features such as modules, mixins, functions, loops and maps."

**Q3. Preprocessor vs postprocessor?**
"A preprocessor compiles another language into CSS. A postprocessor, such as PostCSS with Autoprefixer, transforms CSS."

---

## 2. Setup

### Simple Definition
Setup means installing the Sass compiler in your project.

### Real-World Analogy
Installing a translator app before you can translate.

### Code Example
```bash
mkdir shop-styles && cd shop-styles
npm init -y
npm install --save-dev sass
npx sass --version
```
```text
shop-styles/
├── src/scss/main.scss    # you edit this
├── dist/css/main.css     # generated
└── package.json
```

### Common Mistakes / Gotchas
- A global install can give teammates different versions. Install it per project.
- Never edit the generated CSS. The next compile overwrites it.
- Frameworks such as Vite, Angular and Next.js can compile SCSS for you, though you may still need to install `sass`.

### Interview Corner
**Q1. How do you add SCSS to a project?**
"I install `sass` as a development dependency and either use the CLI or let the build tool compile it."

**Q2. Why a development dependency?**
"It is needed only at build time. The browser receives plain CSS."

**Q3. What does your build tool add?**
"Automatic compiling, live reload, source maps and minification."

---

## 3. Compiling

### Simple Definition
**Compiling** converts SCSS files into CSS files.

### Real-World Analogy
Baking: you prepare the ingredients, and the oven turns them into the finished cake.

### Code Example
```json
{
  "scripts": {
    "sass:dev": "sass --watch src/scss/main.scss dist/css/main.css",
    "sass:build": "sass --style=compressed --no-source-map src/scss/main.scss dist/css/main.css"
  }
}
```
```bash
npm run sass:dev     # recompiles on every save
npm run sass:build   # small file for production
```
A **source map** is a helper file that lets browser developer tools show which SCSS line produced a CSS rule.

### Common Mistakes / Gotchas
- Linking `main.scss` in HTML. Link `main.css`.
- Forgetting `--watch` and wondering why changes do not appear.
- Ignoring deprecation warnings. They point to code that will break in a future version.

### Interview Corner
**Q1. What are the two output styles in Dart Sass?**
"`expanded`, the default and readable one, and `compressed` for production."

**Q2. What is a source map for?**
"Debugging. It maps compiled CSS back to the original SCSS."

**Q3. When is SCSS processed?**
"At build time, not in the user's browser."

---

## 4. Variables

### Simple Definition
An SCSS **variable** stores a value under a name starting with `$`. It is replaced with the value during compiling.

### Real-World Analogy
"Find and replace" done automatically before a document is printed.

### Code Example
```scss
$color-primary: #4f46e5;
$space: 1rem;
$radius: 8px;

.login-btn {
  background: $color-primary;
  padding: $space ($space * 2);
  border-radius: $radius;
}

// Passing an SCSS value into a CSS variable needs interpolation: #{ }
:root {
  --color-primary: #{$color-primary};
}
```
**Interpolation** (`#{ }`) inserts a value directly into the output.

### Common Mistakes / Gotchas
- `--x: $color;` outputs the text `$color`. Use `#{$color}`.
- `$btn-color` and `$btn_color` are the **same** variable.
- Changing a variable affects only code that comes after it.
- SCSS variables cannot be changed with JavaScript.

### Interview Corner
**Q1. SCSS variables vs CSS variables?**
"SCSS variables are compile-time and do not exist in the browser. CSS variables are runtime, cascade and can be changed."

**Q2. When do you use each?**
"SCSS for build-time values such as breakpoints. CSS variables for theming that changes at runtime."

**Q3. Can an SCSS variable be used in a media query?**
"Yes, because it is replaced before the browser sees it. `var()` cannot be used in the condition."

---

## 5. Variable Scope, `!default` and `!global`

### Simple Definition
**Scope** is where a variable can be seen. `!default` sets a value only if none exists, and `!global` assigns to the top-level variable.

### Real-World Analogy
A house rule applies everywhere, while a room rule applies only in that room.

### Code Example
```scss
$accent: blue;             // global

.cart {
  $accent: green;          // new local variable
  color: $accent;          // green
}

.wishlist {
  color: $accent;          // blue
}

$radius: 4px;
$radius: 8px !default;     // ignored: already has a value

$has-discount: false;
@if true {
  $has-discount: true;     // control blocks update the global here
}

.promo {
  $accent: red !global;    // changes the global (use rarely)
}
```

### Common Mistakes / Gotchas
- Assigning inside a style rule creates a local variable, not an update.
- `!global` makes code hard to follow.
- `!default` also replaces a variable whose value is `null`.

### Interview Corner
**Q1. What does `!default` do?**
"It assigns only if the variable is undefined or null. Libraries use it so users can configure values."

**Q2. What does `!global` do?**
"It assigns to the global variable from inside a local scope."

**Q3. What is variable shadowing?**
"A local variable with the same name as a global one hides it inside that block."

---

## 6. Nesting

### Simple Definition
**Nesting** writes child selectors inside the parent, mirroring the HTML structure.

### Real-World Analogy
An outline: main points with sub-points indented below.

### Code Example
```scss
.navbar {
  display: flex;
  gap: 1rem;

  a {
    color: #111827;
    text-decoration: none;
  }

  > .cart-link { margin-left: auto; }

  // Nested properties share a prefix
  font: {
    family: system-ui, sans-serif;
    weight: 500;
  }
}
```
Compiled output (simplified):
```css
.navbar { display: flex; gap: 1rem; }
.navbar a { color: #111827; text-decoration: none; }
.navbar > .cart-link { margin-left: auto; }
.navbar { font-family: system-ui, sans-serif; font-weight: 500; }
```
Keep your own declarations **above** nested rules to avoid split blocks like the last line.

### Common Mistakes / Gotchas
- Deep nesting creates long, high-specificity selectors. Stay within about three levels.
- Nesting comma lists multiplies selectors and bloats the CSS.
- Copying the HTML tree exactly makes styles break when markup changes.

### Interview Corner
**Q1. What is the risk of deep nesting?**
"High specificity, large output and tight coupling to the HTML."

**Q2. Does nesting affect performance?**
"Mainly through bigger CSS files and longer selectors. Maintainability is usually the bigger problem."

**Q3. What is selector explosion?**
"Three parent selectors times three child selectors compile into nine combinations."

---

## 7. The Parent Selector `&`

### Simple Definition
`&` stands for the current parent selector.

### Real-World Analogy
Saying "my" in a sentence. It refers to whoever is speaking.

### Code Example
```scss
.product {
  padding: 1rem;

  &:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 0.1); }  // .product:hover
  &::after { content: ""; }                             // .product::after
  &.is-sold-out { opacity: 0.5; }                       // .product.is-sold-out

  &__title { font-weight: 700; }                        // .product__title
  &--featured { border: 2px solid gold; }               // .product--featured

  .dark-theme & { background: #1f2937; }                // .dark-theme .product
  & + & { margin-top: 1rem; }                           // .product + .product
}
```

### Common Mistakes / Gotchas
- `& .active` (with a space) means a child. `&.active` means the same element.
- `&__title` cannot be found by searching your code for `product__title`.
- Suffixes such as `&__title` work in SCSS but not in native CSS nesting.

### Interview Corner
**Q1. What is `&` used for?**
"Pseudo-classes, modifiers, BEM names and placing a parent context before the current selector."

**Q2. How do you write BEM in SCSS?**
"I nest `&__element` and `&--modifier` inside the block."

**Q3. `&:hover` vs `:hover` inside a rule?**
"`&:hover` styles the element itself. In SCSS, a bare `:hover` styles hovered descendants."

---

## 8. Data Types

### Simple Definition
A **data type** is the kind of value you are working with, such as a number or a color.

### Real-World Analogy
Sorting groceries into fruit, drinks and snacks, because each is handled differently.

### Code Example
```scss
@use "sass:meta";
@use "sass:list";
@use "sass:map";

$width: 240px;                        // number (with unit)
$font: "Inter";                       // string
$brand: #4f46e5;                      // color
$rounded: true;                       // boolean
$border: null;                        // null (means "no value")
$spacing: (4px, 8px, 16px);           // list
$colors: (                            // map: key and value pairs
  "success": #16a34a,
  "danger": #dc2626,
);

@debug meta.type-of($width);          // number
@debug list.nth($spacing, 1);         // 4px (counting starts at 1)
@debug map.get($colors, "danger");    // #dc2626

.badge {
  font-family: $font, sans-serif;
  border: $border;                    // line is not output
  color: map.get($colors, "success");
}
```

### Common Mistakes / Gotchas
- Only `false` and `null` count as false. `0` and `""` count as **true**.
- List positions start at **1**, not 0.
- `map.get` returns `null` for a missing key, so the declaration silently disappears.
- `@use` lines must come before other rules.

### Interview Corner
**Q1. Name the SCSS data types.**
"Numbers, strings, colors, booleans, null, lists and maps. There are also calculations, functions and mixins as values."

**Q2. What happens when a property value is `null`?**
"Sass leaves that declaration out of the CSS."

**Q3. How do you check a value's type?**
"With `meta.type-of()` from the `sass:meta` module."

---

## 9. Math and Operators

### Simple Definition
SCSS can calculate values while compiling.

### Real-World Analogy
Working out each person's share of a bill before handing out the slips.

### Code Example
```scss
@use "sass:math";
@use "sass:color";

$columns: 12;
$primary: #4f46e5;

.col-4 {
  width: math.percentage(math.div(4, $columns));   // 33.333...%
}

.btn-pay {
  background: $primary;

  &:hover {
    background: color.scale($primary, $lightness: -15%);  // darker
  }
}

// Units known only in the browser: use calc()
.checkout-main {
  min-height: calc(100vh - 64px);
}
```

### Common Mistakes / Gotchas
- Using `/` for division is deprecated. Use `math.div()`.
- `darken()` and `lighten()` are deprecated. Use `color.scale()` or `color.adjust()`.
- `10px + 2em` is an error in Sass arithmetic. Use `calc()`.
- `10px * 10px` gives `px*px`, which is not a valid CSS value.

### Interview Corner
**Q1. How do you divide in modern Sass?**
"With `math.div()`, because `/` is used as a separator in CSS."

**Q2. Sass math vs CSS `calc()`?**
"Sass calculates at build time. `calc()` calculates in the browser, so it can mix units."

**Q3. `color.scale` vs `color.adjust`?**
"`adjust` changes a channel by a fixed amount. `scale` changes it proportionally towards its limit."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Setup & compiling | `npm install -D sass`; browsers only read the compiled CSS |
| 2 | Variables & scope | `$name` is compile-time; `!default` sets if empty; `#{}` for CSS variables |
| 3 | Nesting & `&` | Max about three levels; `&__title` builds BEM names |
| 4 | Data types | Only `false` and `null` are false; lists start at 1 |
| 5 | Math & colors | `math.div()` and `color.scale()`, not `/` and `darken()` |

---

## Practice Task

**Style a login form** in SCSS with a color variable, a BEM block called `login`, an element `login__input`, a modifier `login--compact` and a darker button on hover.

### Answer
```scss
@use "sass:color";

$primary: #4f46e5;
$space: 1rem;

.login {
  display: grid;
  gap: $space;
  padding: $space * 2;

  &--compact {
    gap: $space * 0.5;
    padding: $space;
  }

  &__input {
    padding: $space * 0.75;
    border: 1px solid #d1d5db;

    &:focus-visible { outline: 2px solid $primary; }
  }

  &__btn {
    padding: $space * 0.75;
    border: 0;
    background: $primary;
    color: white;

    &:hover { background: color.scale($primary, $lightness: -15%); }
  }
}
```

**Stretch challenge:** Run the compiler with `--style=compressed` and compare the output size with the expanded version.

---

**Next:** Module 13: SCSS Modularity & Reuse
