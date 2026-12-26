# Module 14: Advanced SCSS

**Goal:** Use logic, data structures and built-in modules to generate CSS safely instead of writing it by hand.

## Contents
1. Conditions (`@if`, `@else`)
2. `@for` and `@while` Loops
3. `@each` Loops
4. Lists
5. Maps
6. Built-in Modules
7. Interpolation

---

## 1. Conditions (`@if`, `@else`)

### Simple Definition
A **condition** runs a block of code only when something is true.

### Real-World Analogy
"If it is raining, take an umbrella. Otherwise, wear sunglasses."

### Code Example
```scss
@use "sass:color";

@mixin button-theme($bg) {
  background: $bg;

  // Pick readable text for the background
  @if color.channel($bg, "lightness", $space: oklch) > 65% {
    color: #111827;
  } @else {
    color: #ffffff;
  }
}

.btn-warning { @include button-theme(#facc15); }  // dark text
.btn-primary { @include button-theme(#4338ca); }  // white text
```
Operators: `==`, `!=`, `<`, `>`, `and`, `or`, `not`.

### Common Mistakes / Gotchas
- Write `@else if`, not `@elseif`.
- `@if` runs at build time. It cannot react to clicks or screen size.
- `0` and empty strings are **true**. Only `false` and `null` are false.
- A lightness check is only a rough guide. Verify real contrast ratios.

### Interview Corner
**Q1. `@if` vs a media query?**
"`@if` decides what CSS is generated. A media query decides in the browser whether CSS applies."

**Q2. Where are conditions most useful?**
"Inside mixins and functions, to create variants and validate arguments."

**Q3. Which values are falsey in Sass?**
"Only `false` and `null`."

---

## 2. `@for` and `@while` Loops

### Simple Definition
A **loop** repeats code. `@for` counts through a range, and `@while` repeats as long as a condition is true.

### Real-World Analogy
`@for`: "Stamp 12 tickets." `@while`: "Keep filling the basket until the budget runs out."

### Code Example
```scss
@use "sass:math";

// 12-column grid helpers
@for $i from 1 through 12 {
  .col-#{$i} {
    width: math.percentage(math.div($i, 12));
  }
}

// Spacing that doubles each time: 4, 8, 16, 32
$space: 4px;
@while $space <= 32px {
  .gap-#{math.div($space, 1px)} { gap: $space; }
  $space: $space * 2;
}
```

| Syntax | Includes the last number? |
|---|---|
| `from 1 through 4` | Yes: 1, 2, 3, 4 |
| `from 1 to 4` | No: 1, 2, 3 |

### Common Mistakes / Gotchas
- Mixing up `through` and `to`.
- A `@while` that never becomes false hangs the build.
- Large loops create many classes that may never be used.

### Interview Corner
**Q1. `through` vs `to`?**
"`through` includes the end value and `to` excludes it."

**Q2. When would you use `@while`?**
"Rarely, when the next value is not a simple step of one, such as doubling."

**Q3. What is the downside of generating utilities with loops?**
"CSS bloat, so I generate only what the project needs."

---

## 3. `@each` Loops

### Simple Definition
`@each` repeats code once for every item in a list or map.

### Real-World Analogy
Printing a name badge for every guest on the list.

### Code Example
```scss
$status-colors: (
  "pending": #a16207,
  "shipped": #1d4ed8,
  "delivered": #15803d,
);

@each $name, $color in $status-colors {
  .order-status--#{$name} {
    color: $color;
    border: 1px solid currentColor;
  }
}

// A list of lists can be unpacked into several variables
@each $size, $pad, $font in (("sm", 0.5rem, 0.875rem), ("lg", 1rem, 1.25rem)) {
  .btn--#{$size} {
    padding: $pad;
    font-size: $font;
  }
}
```

### Common Mistakes / Gotchas
- Looping a map with one variable gives a key-value pair, not just the key.
- Generated class names cannot be found by searching the source. Add a comment.

### Interview Corner
**Q1. How do you generate variant classes?**
"I store the values in a map and use `@each` to create one modifier per entry."

**Q2. `@for` vs `@each`?**
"`@for` is for number ranges. `@each` is for collections."

**Q3. Why is this better than copying classes?**
"There is one source of truth. Adding an entry creates the class."

---

## 4. Lists

### Simple Definition
A **list** is an ordered group of values, separated by spaces, commas or slashes.

### Real-World Analogy
A numbered shopping list.

### Code Example
```scss
@use "sass:list";

$sizes: 4px, 8px, 16px;

@debug list.length($sizes);        // 3
@debug list.nth($sizes, 1);        // 4px
@debug list.nth($sizes, -1);       // 16px (last item)
@debug list.index($sizes, 8px);    // 2

$more: list.append($sizes, 32px);  // a new list

.card { padding: list.nth($sizes, 2) list.nth($sizes, 3); }
```

### Common Mistakes / Gotchas
- Counting starts at **1**. Index 0 is an error.
- Lists are **immutable** (they cannot be changed). Functions return a new list.
- `list.index` returns `null` when the item is not found.

### Interview Corner
**Q1. How do you get the last item?**
"`list.nth($list, -1)`."

**Q2. Does `list.append` change the original?**
"No. It returns a new list, so I assign the result."

**Q3. List vs map?**
"A list is accessed by position. A map is accessed by key."

---

## 5. Maps

### Simple Definition
A **map** stores pairs of keys and values.

### Real-World Analogy
A phone book: look up a name, get a number.

### Code Example
```scss
@use "sass:map";

$theme: (
  "colors": ("primary": #4f46e5, "danger": #b91c1c),
  "radius": 8px,
);

// Nested lookup
.btn { background: map.get($theme, "colors", "primary"); }

// Update returns a new map
$theme: map.set($theme, "radius", 12px);

// Combine nested maps without losing other keys
$theme: map.deep-merge($theme, ("colors": ("success": #15803d)));

// A safe getter that fails loudly on a bad key
@function theme-color($name) {
  @if not map.has-key($theme, "colors", $name) {
    @error "Unknown color `#{$name}`.";
  }
  @return map.get($theme, "colors", $name);
}

.alert { color: theme-color("danger"); }
```

### Common Mistakes / Gotchas
- `map.get` on a missing key returns `null`, so the property silently vanishes.
- `map.merge` is **shallow**: a nested map is replaced, not combined.
- Duplicate keys in a map are an error.
- Use quoted keys consistently. Some unquoted words, such as `red`, are read as colors.

### Interview Corner
**Q1. `map.merge` vs `map.deep-merge`?**
"`merge` replaces nested maps. `deep-merge` combines them level by level."

**Q2. Where do you use maps?**
"For design tokens, breakpoints, z-index scales and theme variants."

**Q3. How do you handle a missing key?**
"I wrap the lookup in a function that checks `map.has-key` and calls `@error`."

---

## 6. Built-in Modules

### Simple Definition
Sass ships with **modules** of ready-made tools, loaded with `@use "sass:name"`.

### Real-World Analogy
A toolbox with separate drawers for screwdrivers, spanners and tape.

### Code Example
```scss
@use "sass:math";
@use "sass:string";
@use "sass:color";
@use "sass:meta";

$brand: #4f46e5;

.banner {
  width: math.div(100%, 3);
  z-index: math.ceil(9.2);                       // 10
  background: color.adjust($brand, $alpha: -0.8);
  border-color: color.mix(white, $brand, 40%);
}

@debug string.to-upper-case("sale");             // "SALE"
@debug string.index("btn-primary", "-");         // 4
@debug meta.type-of($brand);                     // color
```

| Module | Used for |
|---|---|
| `sass:math` | Division, rounding, units |
| `sass:color` | Adjusting and mixing colors |
| `sass:string` | Text handling |
| `sass:list` / `sass:map` | Collections |
| `sass:meta` | Type checks and dynamic features |
| `sass:selector` | Working with selectors |

### Common Mistakes / Gotchas
- Forgetting the `@use` line.
- Old global functions such as `map-get()` are deprecated. Use `map.get()`.
- The older three-argument `if()` function is deprecated in recent versions. Prefer `@if`.

### Interview Corner
**Q1. Why are functions namespaced now?**
"To show where they come from and to avoid clashing with CSS functions."

**Q2. Name some built-in modules.**
"math, color, string, list, map, meta and selector."

**Q3. How do you upgrade old Sass code?**
"I run the Sass migrator tool, then review the output and remaining warnings."

---

## 7. Interpolation

### Simple Definition
**Interpolation**, written `#{ }`, inserts a value into selectors, property names, strings or CSS functions.

### Real-World Analogy
A mail merge: "Dear ___" filled with each person's name.

### Code Example
```scss
$prefix: "shop";
$side: "left";
$header: 64px;
$bp: 48rem;

.#{$prefix}-alert {                       // selector
  border-#{$side}: 4px solid orange;      // property name
}

.#{$prefix}-main {
  min-height: calc(100vh - #{$header});   // inside calc()
}

@media (min-width: #{$bp}) {              // media query
  .#{$prefix}-sidebar { display: block; }
}

:root { --header-height: #{$header}; }    // CSS variable
```

### Common Mistakes / Gotchas
- Interpolating a number and unit, such as `#{$n}px`, produces text, not a number. Use `$n * 1px`.
- It is required for CSS variable values, but unnecessary in normal declarations.
- Overusing it makes selectors impossible to search for.

### Interview Corner
**Q1. What is interpolation?**
"Inserting a Sass value into places such as selectors and property names using `#{}`."

**Q2. When is it required?**
"In dynamic selectors, dynamic property names and custom property values."

**Q3. How do you turn 10 into 10px?**
"Multiply by `1px`, which keeps it a number."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Conditions | Build-time only; only `false` and `null` are false |
| 2 | Loops | `through` includes the end, `to` does not; `@each` for collections |
| 3 | Lists & maps | Index starts at 1; functions return new values; `deep-merge` for nested |
| 4 | Built-in modules | `@use "sass:map"` then `map.get()` |
| 5 | Interpolation | `#{}` for selectors, property names and CSS variables |

---

## Practice Task

**Generate margin-top utilities** from a map so that you get `.mt-sm`, `.mt-md` and `.mt-lg`, plus responsive versions such as `.lg-mt-md` from 64rem up.

### Answer
```scss
$spacing: ("sm": 0.5rem, "md": 1rem, "lg": 2rem);

@mixin spacing-utilities($prefix: "") {
  @each $name, $value in $spacing {
    .#{$prefix}mt-#{$name} { margin-top: $value; }
  }
}

@include spacing-utilities;

@media (min-width: 64rem) {
  @include spacing-utilities("lg-");
}
```

**Stretch challenge:** Extend the mixin to generate `padding-top` classes too, using a second map of property names.

---

**Next:** Module 15: SCSS in Real Projects
