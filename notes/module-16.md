# Module 16: Interview Mastery

**Goal:** Revise Modules 1–15 and practise answering, predicting, debugging and building under interview conditions.

## Contents
1. How to Answer
2. Rapid-Fire Questions
3. Predict the Output
4. Debugging Scenarios
5. Senior-Level Questions
6. Machine Coding Tasks
7. Mock Interview and Scorecard
8. Final Cheat Sheet

---

## 1. How to Answer

Use four short steps: **define** it, say **when you use it**, give an **example**, name one **trade-off**.

> "Container queries style a component by its container's width. I use them for cards that appear in both a sidebar and a main area. For example, the card switches to two columns at 400px. The catch is that the container cannot take its width from its content."

If you do not know something, say so, then explain how you would find out.

---

## 2. Rapid-Fire Questions

Cover the answer column and reply aloud in one sentence.

### CSS
| Question | Answer |
|---|---|
| Order of the cascade? | Importance, inline, layers, specificity, source order (`@scope` proximity comes before order) |
| `border-box`? | Width includes padding and border |
| `em` vs `rem`? | Local font size vs root font size |
| `relative` vs `absolute`? | Keeps its space vs leaves the flow |
| Why does sticky fail? | No offset, ancestor overflow or no room in the parent |
| Flexbox vs Grid? | One dimension vs two |
| `auto-fit` vs `auto-fill`? | Collapses empty tracks vs keeps them |
| Media vs container query? | Viewport or device vs an ancestor |
| `:is()` vs `:where()`? | Takes argument specificity vs zero |
| Cheapest to animate? | `transform` and `opacity` |
| `display: none` vs `visibility: hidden`? | No space vs space kept |
| Core Web Vitals? | LCP, INP, CLS |

### SCSS and projects
| Question | Answer |
|---|---|
| `$var` vs `--var`? | Build time vs runtime |
| `@use` vs `@forward`? | Consume vs re-export |
| Mixin vs function? | Outputs styles vs returns a value |
| Mixin vs `@extend`? | Copies declarations vs groups selectors |
| Placeholder? | `%name`, output only when extended |
| `through` vs `to`? | Includes the end vs excludes it |
| `:host`? | The Angular component's own element |
| Why avoid `::ng-deep`? | It breaks style scoping and is deprecated |

---

## 3. Predict the Output

Answer all ten before checking.

**1.** `#a p { color: red; }` and `.x.y.z p { color: blue; }` match the same paragraph. Colour?

**2.** One block has `margin-bottom: 30px`, the next has `margin-top: 20px`. Gap?

**3.** `width: 200px; padding: 20px; border: 5px solid;` with `content-box`. Visible width?

**4.** Parent font size is 20px. Child has `font-size: 0.5em; padding: 2em`. Padding?

**5.** A 600px flex row, no gap, three empty items with `flex: 1`, `flex: 2`, `flex: 3`. Widths?

**6.** `@layer ui { #btn { color: red; } }` and unlayered `button { color: green; }`. Colour of `<button id="btn">`?

**7.** A tooltip has `z-index: 999` inside a parent with `z-index: 1`. A sibling of that parent has `z-index: 2`. Which is on top?

**8.** `:where(#main) .link { color: red; }` then `.link { color: blue; }`. Colour?

**9.** A 1000px grid: `grid-template-columns: 100px 1fr 3fr; gap: 20px`. Column widths?

**10.** `@for $i from 1 to 3 { .m-#{$i} { margin: $i * 4px; } }`. Classes generated?

### Answers
1. Red. One ID beats any number of classes.
2. 30px, because the margins collapse.
3. 250px.
4. 20px. The child's font size is 10px.
5. 100px, 200px, 300px.
6. Green. Unlayered normal styles beat layered ones.
7. The sibling. The tooltip is trapped in its parent's stacking context (the parent is positioned).
8. Blue. Both score 0,1,0, so the later rule wins.
9. 100px, 215px, 645px.
10. `.m-1` (4px) and `.m-2` (8px).

---

## 4. Debugging Scenarios

| Problem | Check | Usual fix |
|---|---|---|
| Horizontal scrollbar on mobile | Elements wider than the viewport | `max-width: 100%`, remove fixed widths or `100vw` |
| Ellipsis fails in a flex item | Automatic minimum size | `min-width: 0` |
| `z-index` ignored | Position and stacking contexts | Fix the parent's layer |
| Fixed modal scrolls with the page | Ancestor `transform` or `filter` | Move it out, or use `<dialog>` |
| Page jumps while loading | Images or ads without reserved space | `width`/`height` or `aspect-ratio` |
| Style not applying | DevTools: crossed-out or invalid rule | Fix selector, specificity or syntax |
| Angular style not reaching a child | View encapsulation | CSS variables or a component input |
| SCSS variable undefined | Missing `@use` or namespace | `@use "tokens" as t;` then `t.$name` |

**Say your method aloud:** reproduce, inspect in DevTools, isolate, fix the cause, test other screens.

---

## 5. Senior-Level Questions

**Q1. How would you structure styles for a large Angular app?**
"Global tokens, base styles and themes in one place, component styles beside components, CSS variables for theming, a low specificity rule and Stylelint in the build."

**Q2. How would you improve slow CSS?**
"I measure first with Lighthouse and the Performance panel. Then I remove unused CSS, split by route, reduce render-blocking files and fix expensive animations."

**Q3. How would you add dark mode to an existing product?**
"I audit hardcoded colours, replace them with semantic variables, add a theme attribute, follow the system setting by default and check contrast."

**Q4. How do you handle browser support?**
"I agree the target browsers, check Baseline, build a working fallback and layer newer features with `@supports`."

**Q5. Tell me about a hard CSS bug you fixed.**
Prepare one real story: situation, your action, result, and what you changed to prevent it.

---

## 6. Machine Coding Tasks

Time limit: 15 minutes each. Try before reading the solution.

### Task 1: Responsive card grid with buttons aligned at the bottom
```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: 24px;
}
.card        { display: flex; flex-direction: column; }
.card__button { margin-top: auto; }
```

### Task 2: App layout with header, sidebar, content and footer
```css
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr auto;
  grid-template-areas: "header" "main" "footer";
}
.app__header  { grid-area: header; }
.app__main    { grid-area: main; }
.app__footer  { grid-area: footer; }
.app__sidebar { display: none; }

@media (width >= 48rem) {
  .app {
    grid-template-columns: 240px 1fr;
    grid-template-areas: "header header" "sidebar main" "footer footer";
  }
  .app__sidebar { display: block; grid-area: sidebar; }
}
```
Follow-up: the sidebar is hidden on phones, so say how users would reach it (for example, a menu button).

### Task 3: Button variants in SCSS
```scss
@use "sass:color";

$variants: ("primary": #4338ca, "danger": #b91c1c);

.btn {
  padding: 0.75rem 1.25rem;
  border: 0;
  border-radius: 8px;
  color: white;

  &:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }

  @each $name, $bg in $variants {
    &--#{$name} {
      background: $bg;
      &:hover:not(:disabled) { background: color.scale($bg, $lightness: -15%); }
    }
  }
}
```

### Task 4: Accessible loading spinner
```html
<div class="loader" role="status">
  <span class="loader__ring" aria-hidden="true"></span>
  Loading…
</div>
```
```css
.loader       { display: flex; align-items: center; gap: 8px; }
.loader__ring {
  width: 1.25rem;
  aspect-ratio: 1;
  border: 3px solid #c7d2fe;
  border-top-color: #4338ca;
  border-radius: 50%;
}
@media (prefers-reduced-motion: no-preference) {
  .loader__ring { animation: spin 0.8s linear infinite; }
}
@keyframes spin { to { rotate: 360deg; } }
```

---

## 7. Mock Interview and Scorecard

| Round | Time | Do this |
|---|---|---|
| Rapid fire | 10 min | 10 questions from section 2 |
| Output | 10 min | 5 questions from section 3 |
| Debugging | 10 min | Explain 2 scenarios aloud |
| Coding | 20 min | 1 task from section 6 |
| Discussion | 10 min | 2 questions from section 5 |

Score each round from 0 to 2: **0** could not answer, **1** needed hints, **2** clear and correct. Out of 10: **8 or more** is strong, **5–7** means revise weak modules, **below 5** means repeat the mock after revision.

---

## 8. Final Cheat Sheet

| Area | Remember | Module |
|---|---|---|
| Cascade | Importance, layers, specificity, order | 2 |
| Box model | `border-box`; vertical margins collapse | 3 |
| Units | `rem`, `dvh`, `clamp()` | 4 |
| Position | Stacking context limits `z-index` | 5 |
| Layout | Flex for one direction, Grid for two | 6, 7 |
| Responsive | Mobile-first and container queries | 8 |
| Motion | `transform`, `opacity`, reduced motion | 9 |
| Modern | `:has()`, layers, `@supports` | 10 |
| Quality | Focus, contrast, Core Web Vitals, BEM | 11 |
| SCSS | `@use`, mixins, functions, maps | 12–14 |
| Projects | Tokens, theming, `:host`, CSS Modules | 15 |

**Course complete.**
