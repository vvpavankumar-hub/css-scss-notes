# Module 15: SCSS in Real Projects

**Goal:** Organise, theme and scope SCSS in production apps, and discuss trade-offs like a senior developer.

## Contents
1. The 7-1 Folder Pattern
2. Design Tokens
3. Theming
4. Migrating from `@import` to `@use`
5. Angular Component Styles and `:host`
6. `::ng-deep` and Safer Alternatives
7. CSS Modules
8. `.module.scss` in React and Next.js
9. SCSS vs Tailwind

---

## 1. The 7-1 Folder Pattern

### Simple Definition
Seven folders of partials and one main file that loads them.

### Real-World Analogy
A kitchen with labelled drawers and one menu that brings everything together.

### Code Example
```text
scss/
├── abstracts/    # variables, mixins, functions (no CSS output)
├── vendors/      # third-party styles
├── base/         # reset, typography
├── layout/       # header, footer, grid
├── components/   # buttons, cards, forms
├── pages/        # page-specific styles
├── themes/       # light, dark, brand themes
└── main.scss     # the single entry file
```
```scss
// main.scss
@use "vendors";
@use "base";
@use "layout";
@use "components";
@use "pages/checkout";
@use "themes";
// abstracts are loaded inside each partial that needs them
```
Each folder loaded by name needs an `_index.scss`.

### Common Mistakes / Gotchas
- Expecting `@use` in `main.scss` to share variables with other partials. It does not.
- Putting CSS output in `abstracts`, which duplicates it in component builds.
- Using all seven folders in a tiny project. In component frameworks, most styles live beside components.

### Interview Corner
**Q1. What is the 7-1 pattern?**
"Seven folders grouped by responsibility and one entry file that loads them."

**Q2. Why keep `abstracts` free of output?**
"It is loaded in many places, and in separately compiled files any CSS would be repeated."

**Q3. How would you adapt it for Angular or React?**
"I keep global abstracts, base and themes, and move component styles next to each component."

---

## 2. Design Tokens

### Simple Definition
**Design tokens** are named design decisions, such as colors and spacing, stored in one place.

### Real-World Analogy
A paint code. Everyone orders "Brand Blue 01" instead of guessing the shade.

### Code Example
```scss
// abstracts/_tokens.scss
// 1. Primitive tokens: raw values
$indigo-600: #4f46e5;
$red-700: #b91c1c;

// 2. Semantic tokens: meaning
$semantic: (
  "action": $indigo-600,
  "danger": $red-700,
);
```
```scss
// components/_button.scss
@use "sass:map";
@use "../abstracts/tokens" as t;

// 3. Component token: one component's own setting
.btn {
  --btn-bg: #{map.get(t.$semantic, "action")};
  background: var(--btn-bg);
}
```

### Common Mistakes / Gotchas
- Naming by appearance (`$blue`) where meaning (`action`) is needed.
- Hardcoding values in components, which bypasses the tokens.
- Creating a token for every single value.

### Interview Corner
**Q1. Primitive vs semantic tokens?**
"Primitives hold raw values. Semantic tokens describe purpose and point to primitives."

**Q2. Why use tokens?**
"Consistency, easy rebranding and a shared language with designers."

**Q3. How can web and mobile share tokens?**
"Keep them in a neutral format such as JSON and generate each platform's file with a tool like Style Dictionary."

---

## 3. Theming

### Simple Definition
**Theming** changes the look of an app without rewriting components.

### Real-World Analogy
Changing a phone's case. The phone stays the same.

### Code Example
```scss
// themes/_index.scss
$themes: (
  "light": ("bg": #ffffff, "text": #111827),
  "dark":  ("bg": #111827, "text": #f9fafb),
);

// Sass generates CSS variables, the browser switches them
@each $name, $tokens in $themes {
  $selector: '[data-theme="#{$name}"]';
  @if $name == "light" {
    $selector: ':root, #{$selector}';   // default theme
  }

  #{$selector} {
    color-scheme: #{$name};

    @each $key, $value in $tokens {
      --#{$key}: #{$value};
    }
  }
}

body { background: var(--bg); color: var(--text); }
```
```js
document.documentElement.dataset.theme = 'dark';
```

### Common Mistakes / Gotchas
- Generating a full copy of every component per theme bloats the CSS.
- Forgetting a default theme leaves variables undefined.
- SCSS alone cannot switch themes at runtime.

### Interview Corner
**Q1. How do you build multi-brand theming?**
"Tokens in Sass maps, emitted as CSS variables under a theme selector, with components reading only variables."

**Q2. Why combine SCSS and CSS variables?**
"Sass generates the repetitive code, and variables allow runtime switching."

**Q3. How do you add a new theme?**
"I add one entry to the map with the same keys."

---

## 4. Migrating from `@import` to `@use`

### Simple Definition
Migration replaces the deprecated global `@import` with the module system.

### Real-World Analogy
Moving from one big pile of papers to labelled folders.

### Code Example
```scss
// Before
@import "variables";
@import "mixins";
.card { padding: $space; @include shadow; color: darken($brand, 10%); }
```
```scss
// After
@use "sass:color";
@use "variables" as v;
@use "mixins" as m;

.card {
  padding: v.$space;
  @include m.shadow;
  color: color.adjust(v.$brand, $lightness: -10%);
}
```
```bash
npx sass-migrator module --migrate-deps src/scss/main.scss
```

### Common Mistakes / Gotchas
- Every file must now declare its own dependencies.
- Configuration by setting a variable before importing becomes `@use ... with (...)`.
- `@import url(...)` and `.css` imports are plain CSS and are not the deprecated feature.
- Migrate in small steps and compare the compiled CSS before and after.

### Interview Corner
**Q1. Why was `@import` deprecated?**
"Global names clashed, origins were unclear and repeated imports duplicated CSS."

**Q2. How would you migrate a large codebase?**
"Run the migrator, fix warnings, compare the output and run visual regression tests."

**Q3. Does `@use` change the CSS output?**
"It can, because each module is included only once, so order and duplication may differ."

---

## 5. Angular Component Styles and `:host`

### Simple Definition
Angular scopes each component's styles to that component by default. `:host` targets the component's own element.

### Real-World Analogy
Each flat in a building has its own paint. `:host` is the flat's front door.

### Code Example
```ts
@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {}
```
```scss
// product-card.component.scss
@use "abstracts" as *;   // resolved through includePaths

:host {
  display: block;        // custom elements are inline by default
  border-radius: $radius;
}

:host(.featured) { border: 2px solid gold; }

:host-context([data-theme="dark"]) { background: #1f2937; }

.title { font-weight: 700; }  // only this component's .title
```
```json
"stylePreprocessorOptions": { "includePaths": ["src/scss"] }
```
The JSON goes in the build options of `angular.json`.

### Common Mistakes / Gotchas
- Forgetting `display: block` on `:host`, so width and margin behave oddly.
- **View encapsulation** (style scoping) is `Emulated` by default. Angular adds unique attributes to elements.
- Importing CSS-producing files into many components duplicates CSS.
- `:host-context` has limited native browser support. A CSS variable is often a cleaner choice.

### Interview Corner
**Q1. What are the main encapsulation modes?**
"`Emulated`, the default, scopes with attributes. `ShadowDom` uses the browser's Shadow DOM. `None` makes styles global."

**Q2. What does `:host` select?**
"The component's host element."

**Q3. Where do global styles go?**
"In the global stylesheet listed in `angular.json`."

---

## 6. `::ng-deep` and Safer Alternatives

### Simple Definition
`::ng-deep` switches off scoping for the selector after it, so styles can reach child components. Angular discourages it and marks it **deprecated** (kept for old code, not recommended for new code).

### Real-World Analogy
A master key that opens every flat. Convenient, but risky.

### Code Example
```scss
// Risky: without :host this leaks across the whole app
:host ::ng-deep .date-input { border-color: red; }
```
```scss
// Safer 1: the child exposes CSS variables
// child.component.scss
.date-input { border-color: var(--date-border, #d1d5db); }

// parent.component.scss
app-date-picker { --date-border: #b91c1c; }
```
```scss
// Safer 2: a clearly scoped rule in the global stylesheet
.checkout-page app-date-picker .date-input { border-color: #b91c1c; }
```

Other options:
- Give the child an `input()` for a variant and set a host class.
- Style projected content (`<ng-content>`) in the parent, which owns it.
- Use a UI library's official theming API.

### Common Mistakes / Gotchas
- A leaked style stays in the page after you leave the component.
- Depending on a library's internal class names breaks on upgrades.
- `ViewEncapsulation.None` is also global. Prefix its selectors.

### Interview Corner
**Q1. Why avoid `::ng-deep`?**
"It breaks encapsulation, can leak globally, couples the parent to the child's markup and is deprecated."

**Q2. What do you use instead?**
"CSS variables first, then component inputs, then scoped global styles."

**Q3. If you must use it in legacy code?**
"I always put `:host` before it and leave a comment."

---

## 7. CSS Modules

### Simple Definition
**CSS Modules** rename class names at build time so they are unique to one file.

### Real-World Analogy
Adding a flat number to a name, so two "Sharmas" get the right post.

### Code Example
```scss
// Button.module.scss
.button { padding: 0.75rem 1rem; }

.primary {
  composes: button;      // reuse another local class
  background: #4f46e5;
  color: white;
}

:global(.modal-open) .button { pointer-events: none; }
```
```text
Compiled class name (example): Button_primary__x7Fq2
```

### Common Mistakes / Gotchas
- Element selectors such as `button {}` are not scoped.
- Dynamic strings that skip the `styles` object will not match.
- A misspelled class gives `undefined` without an error.

### Interview Corner
**Q1. What problem do CSS Modules solve?**
"Global class name clashes."

**Q2. CSS Modules vs Angular encapsulation?**
"Modules rename classes. Emulated encapsulation adds attributes to elements and selectors."

**Q3. What is `composes`?**
"It combines class names from other rules without copying declarations."

---

## 8. `.module.scss` in React and Next.js

### Simple Definition
A `.module.scss` file is SCSS with CSS Modules scoping.

### Real-World Analogy
A private toolbox that belongs to one component.

### Code Example
```bash
npm install --save-dev sass
```
```tsx
// ProductCard.tsx
import styles from './ProductCard.module.scss';

export function ProductCard({ name, soldOut }: { name: string; soldOut: boolean }) {
  const classes = [styles.card, soldOut && styles.soldOut]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={classes}>
      <h3 className={styles.title}>{name}</h3>
    </article>
  );
}
```
```scss
// ProductCard.module.scss
.card    { padding: 1rem; }
.soldOut { opacity: 0.5; }
.title   { font-size: 1.25rem; }
```
Import global styles once, for example in the root layout of the Next.js App Router.

### Common Mistakes / Gotchas
- Hyphenated names need `styles['sold-out']`. camelCase is easier.
- Importing global output into every module duplicates CSS.
- Relying on the order in which module files load.

### Interview Corner
**Q1. How do you use SCSS in Next.js?**
"Install `sass`, then import global files in the layout and `.module.scss` files in components."

**Q2. How do you apply conditional classes?**
"By building a string, or with a helper such as `clsx`."

**Q3. Why SCSS Modules over CSS-in-JS?**
"Styles are built ahead of time with no runtime styling cost, and they work well with server rendering."

---

## 9. SCSS vs Tailwind

### Simple Definition
SCSS helps you write your own CSS. **Tailwind** gives you ready-made utility classes to use in markup.

### Real-World Analogy
Cooking from ingredients versus assembling a meal from prepared portions.

### Code Example
```scss
.btn-buy { padding: 0.5rem 1rem; border-radius: 0.5rem; background: #4f46e5; color: white; }
```
```html
<button class="rounded-lg bg-indigo-600 px-4 py-2 text-white">Buy</button>
```

| Point | SCSS | Tailwind |
|---|---|---|
| Styles live in | Stylesheets | Markup |
| Consistency | Your discipline and tokens | Built-in scale and theme |
| CSS growth | Grows with features | Grows slowly, unused classes not generated |
| Complex selectors | Natural | Can become awkward |

### Common Mistakes / Gotchas
- Calling one "better" without discussing the project.
- Building Tailwind class names dynamically, such as `bg-${color}-600`. They are not detected.
- Tailwind v4 is not designed to run through Sass. Keep them separate.

### Interview Corner
**Q1. Which would you choose?**
"It depends. Tailwind suits fast, component-based work. SCSS suits existing codebases and complex custom styling."

**Q2. Can they coexist?**
"Yes, in separate files, during a gradual migration, with care over reset and specificity."

**Q3. How do you handle repetition in Tailwind?**
"I extract a component instead of copying class lists."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Structure | 7-1: grouped folders, one entry file, no output in abstracts |
| 2 | Tokens & theming | Sass maps generate CSS variables; variables switch at runtime |
| 3 | Migration | `@import` to `@use`; use `sass-migrator` and compare output |
| 4 | Angular | `:host` for the element; avoid `::ng-deep`, prefer CSS variables |
| 5 | React & Tailwind | `.module.scss` scopes classes; choose tools by project needs |

---

## Practice Task

**Refactor this Angular style** so it does not use `::ng-deep`.
```scss
::ng-deep .star-rating .star { color: orange; }
```

### Answer
```scss
// star-rating.component.scss
.star { color: var(--star-color, #9ca3af); }

// product-page.component.scss
app-star-rating { --star-color: #d97706; }
```
The child decides what can be customised, and nothing leaks to other stars.

---

**Next:** Module 16: Interview Mastery
