# Module 13: SCSS Modularity & Reuse

**Goal:** Split styles into clean modules and reuse code without repeating yourself.

## Contents
1. Partials
2. `@use`
3. `@forward`
4. Mixins
5. `@content`
6. Functions
7. `@extend`
8. Placeholder Selectors

---

## 1. Partials

### Simple Definition
A **partial** is an SCSS file meant to be loaded by other files. Its name starts with an underscore, so it is not compiled into its own CSS file.

### Real-World Analogy
Chapters of a book. Each is written separately and bound into one book.

### Code Example
```text
scss/
├── main.scss        # entry file, becomes main.css
├── _variables.scss  # partial
├── _buttons.scss    # partial
└── _cart.scss       # partial
```
```scss
// main.scss: leave out the underscore and extension
@use "buttons";
@use "cart";
```

### Common Mistakes / Gotchas
- Forgetting the underscore creates extra CSS files when you compile a whole folder.
- Do not keep both `_cart.scss` and `cart.scss` in one folder. Sass cannot choose.
- A partial does nothing until something loads it.

### Interview Corner
**Q1. What is a partial?**
"A file starting with an underscore that is loaded by other files and not compiled on its own."

**Q2. Why split SCSS into partials?**
"For organisation, reuse and fewer merge conflicts."

**Q3. Do partials cause extra HTTP requests?**
"No. They are combined into the compiled CSS."

---

## 2. `@use`

### Simple Definition
`@use` loads another file as a **module** (a file with its own private scope). You reach its members through a **namespace** (a prefix).

### Real-World Analogy
Two friends named Sam. You say "office Sam" or "school Sam" so nobody is confused.

### Code Example
```scss
// _theme.scss
$primary: #4f46e5 !default;
$radius: 8px !default;
$-internal-step: 10%;            // private: starts with - or _
```
```scss
// main.scss: configure defaults the first time the module is loaded
@use "theme" with ($primary: #0f766e);

.btn-buy {
  background: theme.$primary;    // namespace = file name
  border-radius: theme.$radius;
}
```
```scss
@use "theme" as t;               // short alias: t.$primary
@use "theme" as *;               // no prefix: $primary
```
Each line in the last block is an alternative for a different file.

### Common Mistakes / Gotchas
- `@use` must come before style rules, and cannot be nested inside them.
- Each file must `@use` what it needs. Members are not passed along automatically.
- `with (...)` only works on variables marked `!default`, and only before the module has been loaded.
- Too many `as *` lines bring back naming clashes.

### Interview Corner
**Q1. `@use` vs `@import`?**
"`@use` namespaces members, loads each file once and keeps private members private. `@import` puts everything in one global scope and is deprecated."

**Q2. How do you make a member private?**
"Start its name with a hyphen or underscore."

**Q3. If three files use the same module, is its CSS repeated?**
"No. A module is evaluated once and its CSS is included once."

---

## 3. `@forward`

### Simple Definition
`@forward` passes another module's members through your file, so others can load them from one place.

### Real-World Analogy
A reception desk that connects you to any department through one number.

### Code Example
```scss
// abstracts/_index.scss: one entry point for the folder
@forward "variables";
@forward "mixins" hide debug-outline;   // keep this one internal
@forward "functions" as fn-*;           // rem() becomes fn-rem()
```
```scss
// components/_card.scss
@use "../abstracts" as *;               // finds _index.scss

.card { border-radius: $radius; }
```

### Common Mistakes / Gotchas
- `@forward` does **not** make members usable in the forwarding file. Add `@use` as well if you need them there.
- Forwarding two members with the same name causes an error.
- `show` and `hide` control what is exposed. Use them to keep the public list small.

### Interview Corner
**Q1. `@use` vs `@forward`?**
"`@use` consumes a module in this file. `@forward` re-exports it to files that use this one."

**Q2. What is an index file?**
"An `_index.scss` that lets me load a folder by its name."

**Q3. Why is this useful in a design system?**
"Consumers load one stable entry point while I reorganise the files behind it."

---

## 4. Mixins

### Simple Definition
A **mixin** is a reusable block of styles that can take **arguments** (inputs). You add it with `@include`.

### Real-World Analogy
A rubber stamp with a blank space: same design each time, with your own details filled in.

### Code Example
```scss
@use "sass:map";

@mixin flex-center($direction: row, $gap: 0) {
  display: flex;
  flex-direction: $direction;
  justify-content: center;
  align-items: center;
  gap: $gap;
}

.empty-cart { @include flex-center(column, 1rem); }
.toolbar    { @include flex-center($gap: 0.5rem); }  // named argument

// Accept any number of values
@mixin transition($props...) {
  transition: $props;
}
.btn { @include transition(color 0.2s, scale 0.15s); }

// Generate a variant from a map
$status: ("success": #15803d, "danger": #b91c1c);

@mixin badge($type) {
  background: map.get($status, $type);
  color: white;
}
.badge-sold-out { @include badge("danger"); }
```

### Common Mistakes / Gotchas
- Every `@include` **copies** the styles, so large mixins used often make bigger CSS.
- Required arguments must come before optional ones.
- A mixin with no difference between uses may be better as a shared class.

### Interview Corner
**Q1. What is a mixin?**
"A reusable group of declarations or rules, optionally with arguments."

**Q2. Mixin vs function?**
"A mixin outputs styles and is used with `@include`. A function returns a single value."

**Q3. Does repeated output hurt performance?**
"Usually little, because compression handles repetition well. I still keep mixins small."

---

## 5. `@content`

### Simple Definition
`@content` marks the spot inside a mixin where the caller's own styles are placed.

### Real-World Analogy
A photo frame. The frame stays the same and you choose the picture.

### Code Example
```scss
@use "sass:map";

$breakpoints: ("md": 48rem, "lg": 64rem);

@mixin respond($size) {
  @media (min-width: map.get($breakpoints, $size)) {
    @content;
  }
}

.product-grid {
  display: grid;
  grid-template-columns: 1fr;

  @include respond("md") { grid-template-columns: repeat(2, 1fr); }
  @include respond("lg") { grid-template-columns: repeat(4, 1fr); }
}
```

### Common Mistakes / Gotchas
- Without `@content` in the mixin, passing a block is an error.
- A misspelled breakpoint key returns `null` and produces a broken media query.
- The block sees variables where it was **written**, not inside the mixin.

### Interview Corner
**Q1. What is `@content` used for?**
"Wrapping caller styles, for example in media queries, hover checks or theme selectors."

**Q2. Write a breakpoint mixin.**
"I keep breakpoints in a map, look up the key, wrap `@content` in a media query and raise an error for unknown keys."

**Q3. Can a mixin pass values to the block?**
"Yes, with `@content($value)` and `@include name using ($value)`."

---

## 6. Functions

### Simple Definition
A **function** calculates and returns one value, using `@function` and `@return`.

### Real-World Analogy
A currency converter: give it an amount, get an amount back.

### Code Example
```scss
@use "sass:math";

@function rem($px, $base: 16px) {
  @if math.unit($px) != "px" {
    @error "rem() expects a px value, got #{$px}.";
  }
  @return math.div($px, $base) * 1rem;
}

.price {
  font-size: rem(24px);      // 1.5rem
  margin-bottom: rem(8px);   // 0.5rem
}
```

### Common Mistakes / Gotchas
- A function without `@return` on some path causes an error.
- Functions should not output styles. Use a mixin for that.
- A misspelled function name is not reported. Sass treats it as plain CSS and prints it as is.
- `@function` is compile-time, so it cannot read browser values such as screen width.

### Interview Corner
**Q1. When do you write a function?**
"When I need a computed value, such as unit conversion or a spacing scale."

**Q2. How do you validate input?**
"I check it with `@if` and stop the build with `@error`."

**Q3. `@error`, `@warn` and `@debug`?**
"`@error` stops compiling, `@warn` shows a warning and continues, `@debug` prints a value."

---

## 7. `@extend`

### Simple Definition
`@extend` makes one selector share the styles of another by adding it to that selector's list.

### Real-World Analogy
Adding your name to an existing group ticket instead of buying a copy.

### Code Example
```scss
.message {
  padding: 1rem;
  border: 1px solid;
}

.message-error {
  @extend .message;
  color: #b91c1c;
}
```
Compiled output:
```css
.message, .message-error { padding: 1rem; border: 1px solid; }
.message-error { color: #b91c1c; }
```

### Common Mistakes / Gotchas
- You cannot extend an outer selector from inside `@media`.
- It changes selectors elsewhere in the file, which can surprise you.
- It also carries over nested and combined selectors, which may bloat the output.
- You cannot extend a complex selector such as `.card .title`.

### Interview Corner
**Q1. `@extend` vs `@include`?**
"`@extend` groups selectors and takes no arguments. `@include` copies styles and accepts arguments."

**Q2. Which do you prefer?**
"Mixins, because they are predictable. I use `@extend` only for closely related selectors."

**Q3. Why does `@extend` fail in a media query?**
"Sass would have to move the selector outside the query, which would change its meaning."

---

## 8. Placeholder Selectors

### Simple Definition
A **placeholder** starts with `%`. It is meant only for extending and produces no CSS by itself.

### Real-World Analogy
A template document that is never sent, only copied from.

### Code Example
```scss
// _placeholders.scss
%card-base {
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.1);
}
```
```scss
// _cards.scss
@use "placeholders";

.product-card { @extend %card-base; }
.order-card   { @extend %card-base; }
```

### Common Mistakes / Gotchas
- An unused placeholder never appears in the CSS.
- You must `@use` the file that defines it. No namespace is written before `%`.
- Placeholders cannot take arguments.
- Names beginning `%-` or `%_` are private to their file.

### Interview Corner
**Q1. What is a placeholder selector?**
"A `%` selector that exists only to be extended and is not output on its own."

**Q2. Why extend a placeholder instead of a class?**
"It avoids emitting an unused class and avoids dragging in unrelated rules tied to that class."

**Q3. Mixin or placeholder?**
"A placeholder for identical static styles. A mixin when values differ or a media query is involved."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Partials | `_name.scss`; loaded by others, not compiled alone |
| 2 | `@use` & `@forward` | `@use` consumes with a namespace; `@forward` re-exports |
| 3 | Mixins | `@include` copies styles; takes arguments and `@content` |
| 4 | Functions | Return one value with `@return`; output no styles |
| 5 | `@extend` & `%` | Groups selectors; no arguments; not across media queries |

---

## Practice Task

**Build a mini button system** with:
1. A `_tokens.scss` partial holding a map of button colors.
2. A `_mixins.scss` partial with a `button-variant($color)` mixin.
3. A `_buttons.scss` partial that uses a placeholder for shared styles.
4. A `main.scss` that loads the buttons.

### Answer
```scss
// _tokens.scss
$buttons: ("primary": #4f46e5, "danger": #b91c1c);
```
```scss
// _mixins.scss
@use "sass:color";

@mixin button-variant($color) {
  background: $color;
  color: white;

  &:hover { background: color.scale($color, $lightness: -15%); }
}
```
```scss
// _buttons.scss
@use "sass:map";
@use "tokens";
@use "mixins";

%btn-base {
  padding: 0.75rem 1.25rem;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}

.btn-primary {
  @extend %btn-base;
  @include mixins.button-variant(map.get(tokens.$buttons, "primary"));
}

.btn-danger {
  @extend %btn-base;
  @include mixins.button-variant(map.get(tokens.$buttons, "danger"));
}
```
```scss
// main.scss
@use "buttons";
```

Module 14 shows how to generate these classes with a loop.

---

**Next:** Module 14: Advanced SCSS
