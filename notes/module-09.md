# Module 9: Visual Effects & Animation

**Goal:** Learn to make interfaces look polished and move smoothly, and explain your choices clearly in an interview.

## Contents
1. Backgrounds
2. Gradients
3. Shadows
4. Filters, Backdrop Filters and Blend Modes
5. 2D Transforms
6. 3D Transforms
7. Transitions
8. Timing Functions (Easing)
9. Keyframes and Animations
10. Smooth Animation Performance

---

## 1. Backgrounds

### Simple Definition
A **background** is what gets painted behind an element's content. It can be a color, one or more images, or both.

### Real-World Analogy
It is like wallpaper. You choose the picture, where it starts, whether it repeats, and whether it stretches to fit the wall.

### Code Example
```css
/* Shop banner: a dark overlay on top of a photo, so white text stays readable */
.shop-banner {
  min-height: 320px;
  color: white;

  background-color: #1f2937;            /* fallback if the image fails */
  background-image:
    linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.55)), /* top layer */
    url("summer-sale.jpg");             /* bottom layer */
  background-size: cover;               /* fill the box, cropping if needed */
  background-position: center;
  background-repeat: no-repeat;
}

/* A coupon icon inside an input. Shorthand: position / size */
.coupon-input {
  padding-left: 2.5rem;
  background: url("tag.svg") left 0.75rem center / 1rem no-repeat white;
}
```

| Property | What it controls |
|---|---|
| `background-size: cover` | Fills the whole box. Parts of the image may be cut off. |
| `background-size: contain` | Shows the whole image. Empty space may remain. |
| `background-attachment` | Whether the background scrolls with the page or stays fixed. |
| `background-clip` | How far the background is painted (border, padding, content or text). |
| `background-origin` | Where the image positioning starts from. |

### Common Mistakes / Gotchas
- The `background` **shorthand** (one property that sets many) resets everything you leave out. Writing `background: red` after `background-image` removes the image.
- With multiple backgrounds, the **first** one listed is on **top**.
- In the shorthand, size must come after position with a slash: `center / cover`.
- An empty element with only a background image has no height, so you see nothing.
- Use `<img>` with `alt` text for meaningful pictures such as product photos. Screen readers (software that reads the page aloud) do not announce background images.

### Interview Corner
**Q1. What is the difference between `cover` and `contain`?**
"`cover` scales the image to fill the whole box, so some of it may be cropped. `contain` scales it so the whole image is visible, so there may be empty space."

**Q2. When would you use a background image instead of an `<img>` tag?**
"I use a background image for decoration. I use `<img>` when the picture carries meaning, because it supports alt text, lazy loading and responsive sources."

**Q3. How do you put a dark overlay on a background image without an extra element?**
"I layer a semi-transparent linear gradient as the first background and the image as the second."

---

## 2. Gradients

### Simple Definition
A **gradient** is a smooth blend between two or more colors. CSS treats it as an image, so it goes in `background-image`.

### Real-World Analogy
A sunset sky, where orange slowly turns into pink and then dark blue.

### Code Example
```css
/* Checkout button */
.btn-checkout {
  background-image: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: white;
}

/* Soft glow behind a featured product */
.product-featured {
  background-image: radial-gradient(circle at top, #fef3c7, #ffffff 70%);
}

/* Free-shipping progress ring: 70% done */
.shipping-ring {
  width: 4rem;
  aspect-ratio: 1;
  border-radius: 50%;
  /* two stops at the same point create a hard edge */
  background: conic-gradient(#16a34a 0 70%, #e5e7eb 70% 100%);
}

/* Gradient-colored heading text */
.sale-title {
  background-image: linear-gradient(90deg, #db2777, #ea580c);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

The three main types:
- **Linear:** colors change along a straight line.
- **Radial:** colors spread out from a center point.
- **Conic:** colors rotate around a center, like a clock hand.

A **color stop** is a color plus the position where it sits.

### Common Mistakes / Gotchas
- `background-color: linear-gradient(...)` is invalid. A gradient is an image.
- Gradients cannot be transitioned smoothly by default. Fade a second layer with `opacity` instead.
- Gradient text can disappear in forced-colors (high contrast) modes. Test it, and keep it for large decorative headings.
- Check text contrast against **both** the lightest and darkest parts of the gradient.

### Interview Corner
**Q1. Name the types of CSS gradients.**
"Linear, radial and conic. Each also has a repeating version, such as `repeating-linear-gradient`."

**Q2. How do you make a striped pattern without an image?**
"I use `repeating-linear-gradient` with color stops that share the same position, which gives hard edges."

**Q3. How do you animate a gradient change on hover?**
"I put the second gradient on a pseudo-element and transition its opacity. Another option is to register a custom property with `@property` so the browser can interpolate it."

---

## 3. Shadows

### Simple Definition
A **shadow** adds depth around a box or text. CSS has `box-shadow`, `text-shadow` and the `drop-shadow()` filter.

### Real-World Analogy
A paper lifted slightly off a table casts a shadow. The higher you lift it, the bigger and softer the shadow.

### Code Example
```css
/* Product card: offset-x | offset-y | blur | spread | color */
.product-card {
  box-shadow:
    0 1px 2px rgb(0 0 0 / 0.08),
    0 4px 12px -2px rgb(0 0 0 / 0.10);  /* layered shadows look natural */
}

/* Pressed button: inset draws the shadow inside */
.btn-add:active {
  box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.3);
}

/* Text over a photo: offset-x | offset-y | blur | color */
.banner-title {
  text-shadow: 0 2px 4px rgb(0 0 0 / 0.6);
}

/* Follows the visible shape of a transparent PNG or SVG */
.cart-icon {
  filter: drop-shadow(0 2px 3px rgb(0 0 0 / 0.4));
}
```

- **Offset:** how far the shadow moves.
- **Blur:** how soft the edge is.
- **Spread:** how much the shadow grows or shrinks.

### Common Mistakes / Gotchas
- `box-shadow` takes **no layout space**. It can overlap neighbours or be clipped by a parent with `overflow: hidden`.
- `text-shadow` has no spread value.
- `box-shadow` follows the box (including rounded corners), not the shape of the image inside.
- Pure black, heavy shadows look harsh. Use low opacity.
- Do not use `box-shadow` as the only focus indicator, because it is removed in forced-colors mode. Use `outline`.

### Interview Corner
**Q1. `box-shadow` vs `filter: drop-shadow()`?**
"`box-shadow` follows the element's rectangular box and supports spread and inset. `drop-shadow` follows the visible pixels, so it suits icons and transparent images."

**Q2. Does a box shadow affect layout?**
"No. It is only painted, so it does not change the element's size or move other elements."

**Q3. How do you animate a shadow efficiently?**
"I put the larger shadow on a pseudo-element and animate its opacity, so the browser does not repaint the shadow on every frame."

---

## 4. Filters, Backdrop Filters and Blend Modes

### Simple Definition
A **filter** applies a visual effect such as blur or grayscale to an element. A **backdrop filter** affects what is *behind* the element, and a **blend mode** controls how overlapping colors mix.

### Real-World Analogy
A photo filter changes the photo itself. Frosted glass blurs what is behind it. Two sheets of colored plastic placed together create a new color.

### Code Example
```css
/* Out-of-stock product looks faded */
.product.is-sold-out img {
  filter: grayscale(1) opacity(0.6);
}

/* Frosted-glass sticky header */
.shop-header {
  position: sticky;
  top: 0;
  background: rgb(255 255 255 / 0.7);   /* must be see-through */
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}

/* Tint a product photo with the brand color */
.category-tile {
  background: url("shoes.jpg") center / cover, #4f46e5;
  background-blend-mode: multiply;
}
```

- `mix-blend-mode` blends an element with what is behind it.
- `background-blend-mode` blends an element's own background layers.

### Common Mistakes / Gotchas
- `backdrop-filter` shows nothing if the element's background is fully solid.
- `filter` affects the element **and all its children**. A child cannot undo a parent's blur.
- A filter other than `none` creates a **stacking context** (a separate group for `z-index` layering) and can change how `position: fixed` children behave.
- Large blurs are expensive, especially on low-end phones.

### Interview Corner
**Q1. `filter` vs `backdrop-filter`?**
"`filter` changes the element and its children. `backdrop-filter` changes the content behind the element, visible through a transparent background."

**Q2. `opacity: 0.5` vs a semi-transparent background color?**
"`opacity` fades the whole element including its text. An alpha color fades only that color."

**Q3. Why did my fixed child stop sticking to the viewport?**
"An ancestor probably has a `filter` or `transform`. That makes the ancestor the containing block, so the child is positioned relative to it."

---

## 5. 2D Transforms

### Simple Definition
A **transform** visually moves, rotates, scales or skews an element. Other elements stay where they were.

### Real-World Analogy
Picking up a sticky note and tilting it. The other notes on the board do not move.

### Code Example
```css
/* Card lifts and grows slightly on hover */
.product-card:hover {
  transform: translateY(-6px) scale(1.02);
}

/* Center a login popup */
.login-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);  /* % refers to the element's own size */
}

/* Dropdown arrow flips when the menu is open */
.menu-button[aria-expanded="true"] .arrow {
  rotate: 180deg;                    /* individual transform property */
}

/* "SALE" ribbon */
.sale-ribbon {
  transform: rotate(-45deg);
  transform-origin: center;          /* the pivot point */
}
```

| Function | Effect |
|---|---|
| `translate(x, y)` | Moves |
| `scale(n)` | Resizes |
| `rotate(deg)` | Turns |
| `skew(x, y)` | Slants |

Modern CSS also has separate `translate`, `rotate` and `scale` properties, so you can change one without overwriting the others.

### Common Mistakes / Gotchas
- A second `transform` declaration **replaces** the first. It does not add to it.
- **Order matters.** `rotate(45deg) translateX(100px)` moves along the rotated axis, so the result differs from the reverse order.
- Transforms do not work on plain inline elements such as `<span>`. Use `display: inline-block`.
- A scaled element can overlap neighbours, and scaled text may look blurry briefly.

### Interview Corner
**Q1. `transform: translate()` vs changing `top` and `left`?**
"`top` and `left` change layout and need a positioned element. `translate` only moves the rendered result, so it is usually much cheaper to animate."

**Q2. How does `translate(-50%, -50%)` center an element?**
"`top` and `left` at 50% place the element's corner at the center. The translate then pulls it back by half of its own width and height."

**Q3. Does a transformed element leave its original space?**
"No. The layout keeps the original space. Only the visual position changes."

---

## 6. 3D Transforms

### Simple Definition
**3D transforms** move or rotate elements in depth, along a Z axis that points toward you.

### Real-World Analogy
Flipping a playing card: you see the front, it turns, and you see the back.

### Code Example
```html
<div class="pay-card">
  <div class="pay-card__inner">
    <div class="pay-card__front">Card number</div>
    <div class="pay-card__back">CVV</div>
  </div>
</div>
```
```css
.pay-card { perspective: 800px; }        /* how strong the 3D depth looks */

.pay-card__inner {
  display: grid;                         /* lets both faces share one cell */
  transform-style: preserve-3d;          /* keep children in 3D space */
  transition: transform 0.6s ease;
}

.pay-card__front,
.pay-card__back {
  grid-area: 1 / 1;
  padding: 2rem;
  border-radius: 12px;
  color: white;
  background: #1e3a8a;
  backface-visibility: hidden;           /* hide the face turned away */
}

.pay-card__back { transform: rotateY(180deg); }

.pay-card:focus-within .pay-card__inner,
.pay-card:hover .pay-card__inner {
  transform: rotateY(180deg);
}
```
`:focus-within` matches only if something inside the card can receive focus, such as an input.

### Common Mistakes / Gotchas
- Forgetting `perspective` makes the rotation look flat.
- `perspective` goes on the **parent**.
- `overflow: hidden`, `filter` or `opacity` below 1 on the `preserve-3d` element flattens the 3D effect.
- Hidden faces can still be read by screen readers and may still be focusable. Handle that in real forms.

### Interview Corner
**Q1. What does `perspective` do?**
"It sets the viewer's distance from the screen plane. A smaller value gives a stronger 3D effect."

**Q2. How do you build a card flip?**
"Perspective on the wrapper, `preserve-3d` on the inner element, two stacked faces with `backface-visibility: hidden`, the back pre-rotated 180 degrees, then rotate the inner element."

**Q3. `perspective` property vs `perspective()` function?**
"The property is set on the parent and gives its children a shared viewpoint. The function is used inside `transform` and applies to that one element."

---

## 7. Transitions

### Simple Definition
A **transition** makes a property change gradually instead of instantly. It needs a change to happen, such as a hover, a focus or a class being added.

### Real-World Analogy
A dimmer switch: the light fades up instead of snapping on.

### Code Example
```css
.btn-add {
  background: #2563eb;
  color: white;
  /* property | duration | timing | delay */
  transition:
    background-color 0.2s ease,
    transform 0.15s ease-out;
}

.btn-add:hover  { background: #1d4ed8; }
.btn-add:active { transform: scale(0.96); }

/* Cart drawer: JavaScript toggles the .is-open class */
.cart-drawer {
  translate: 100% 0;
  visibility: hidden;                 /* keeps hidden links unfocusable */
  transition: translate 0.3s ease, visibility 0.3s;
}

.cart-drawer.is-open {
  translate: 0 0;
  visibility: visible;
}

/* Open an FAQ answer to its natural height */
.faq-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}
.faq-answer > div { overflow: hidden; }   /* required for the trick */
.faq-item.is-open .faq-answer { grid-template-rows: 1fr; }
```

### Common Mistakes / Gotchas
- Put `transition` on the **base** state, not only on `:hover`. Otherwise it animates in but snaps back.
- Avoid `transition: all`. It can animate things you did not intend.
- `height: 0` to `height: auto` does not transition by default. Use the grid trick above.
- Changing from `display: none` will not transition with this basic setup. Module 10 covers `@starting-style`.

### Interview Corner
**Q1. What are the four parts of a transition?**
"Property, duration, timing function and delay. In the shorthand, the first time value is the duration and the second is the delay."

**Q2. Transition vs animation?**
"A transition goes from one state to another when something changes. A keyframe animation can have many steps, can loop, and can start on its own."

**Q3. How do you know when a transition has finished?**
"I listen for the `transitionend` event in JavaScript. It fires once per property, and it does not fire if the transition is cancelled."

---

## 8. Timing Functions (Easing)

### Simple Definition
A **timing function** controls the speed of an animation over time, for example starting fast and ending slowly.

### Real-World Analogy
A car does not reach full speed instantly. It speeds up, cruises and brakes.

### Code Example
```css
.toast        { transition: translate 0.3s ease-out; }  /* entering: ends gently */
.toast.leaving{ transition: translate 0.2s ease-in; }   /* leaving: speeds away */

/* Cart badge with a small overshoot (bounce) */
.cart-badge {
  transition: scale 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.cart-badge.bump { scale: 1.3; }

/* Jumps through frames instead of sliding: a 6-frame sprite loader */
.sprite-loader {
  width: 48px;
  height: 48px;
  background: url("loader-strip.png") 0 0 / 288px 48px;
  animation: play 0.8s steps(6) infinite;
}
@keyframes play {
  to { background-position-x: -288px; }
}
```

| Value | Feel | Good for |
|---|---|---|
| `linear` | Constant speed | Spinners, progress |
| `ease` (default) | Slow, fast, slow | General use |
| `ease-in` | Slow start | Elements leaving |
| `ease-out` | Slow end | Elements entering |
| `cubic-bezier()` | Custom curve | Brand motion |
| `steps()` | Jumps | Sprites, typing effect |

### Common Mistakes / Gotchas
- `linear` movement of UI panels feels robotic.
- UI motion that is too long feels slow. About 150 to 300 ms is a common range.
- In `cubic-bezier()`, the first and third numbers must be between 0 and 1. The second and fourth may go outside, which creates overshoot.

### Interview Corner
**Q1. What is the default timing function?**
"`ease`."

**Q2. When do you use `ease-out` and `ease-in`?**
"`ease-out` for elements entering, so they respond quickly and settle gently. `ease-in` for elements leaving."

**Q3. What does `steps()` do?**
"It splits the animation into fixed jumps with no smooth blending. It is used for sprite animation and typewriter effects."

---

## 9. Keyframes and Animations

### Simple Definition
`@keyframes` defines the steps of a movement. The `animation` property plays those steps on an element.

### Real-World Analogy
A dance routine: the keyframes are the poses, and the animation settings say how fast and how many times to perform it.

### Code Example
```css
/* Loading spinner on the login button */
.spinner {
  width: 1.25rem;
  height: 1.25rem;
  border: 3px solid #c7d2fe;
  border-top-color: #4f46e5;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { rotate: 360deg; }
}

/* Shake the form on a wrong password */
.login-form.has-error {
  animation: shake 0.4s ease-in-out;
}
@keyframes shake {
  25% { translate: -8px 0; }
  75% { translate: 8px 0; }
}

/* Product cards appear one after another */
.product-card {
  animation: fade-up 0.4s ease-out both;
  animation-delay: calc(var(--i, 0) * 80ms);  /* set style="--i: 2" in HTML */
}
@keyframes fade-up {
  from { opacity: 0; translate: 0 16px; }
}

/* Respect users who asked their system for less motion */
@media (prefers-reduced-motion: reduce) {
  .login-form.has-error,
  .product-card { animation: none; }
}
```

| Property | Meaning |
|---|---|
| `animation-duration` | Length of one cycle |
| `animation-delay` | Wait before starting |
| `animation-iteration-count` | Number of repeats, or `infinite` |
| `animation-direction` | `normal`, `reverse`, `alternate` |
| `animation-fill-mode` | Styles applied before and after: `forwards`, `backwards`, `both` |
| `animation-play-state` | `running` or `paused` |

### Common Mistakes / Gotchas
- Without `forwards` or `both`, the element snaps back to its normal style when the animation ends.
- A missing duration means `0s`, so you see no movement.
- Re-adding a class that is already there does not restart an animation. Remove it on `animationend`, then add it again next time.
- A shake is not an error message. Always show text too.

### Interview Corner
**Q1. What does `animation-fill-mode: forwards` do?**
"It keeps the styles from the final keyframe after the animation ends."

**Q2. How do you pause an animation on hover?**
"I set `animation-play-state: paused` on the hover selector."

**Q3. Which wins: an animation or a normal CSS declaration?**
"A running animation overrides normal declarations, but an `!important` declaration overrides the animation."

---

## 10. Smooth Animation Performance

### Simple Definition
Smooth animation means the browser can draw each new **frame** (one picture on screen) in time. At 60 frames per second, that is about 16.7 ms per frame.

### Real-World Analogy
Sliding a finished photo across a table is quick. Redrawing the photo at every position is slow.

The browser works in stages:
- **Layout:** calculate sizes and positions.
- **Paint:** fill in pixels.
- **Composite:** combine layers into the final screen.

Animating `transform` and `opacity` can usually skip layout and paint.

### Code Example
```css
/* Avoid: changes layout on every frame */
.notice-slow {
  position: relative;
  left: -100%;
  transition: left 0.3s;
}
.notice-slow.is-visible { left: 0; }

/* Better: compositor-friendly */
.notice {
  translate: -100% 0;
  opacity: 0;
  transition: translate 0.3s ease-out, opacity 0.3s;
}
.notice.is-visible {
  translate: 0 0;
  opacity: 1;
}

/* Hint only for an element that is about to move */
.cart-drawer.is-preparing {
  will-change: translate;
}
```

### Common Mistakes / Gotchas
- Animating `width`, `height`, `top` or `margin` often causes stutter (called **jank**).
- `will-change` on everything wastes memory. Use it only after you find a real problem.
- `transform` is not automatically free. Very large layers can still be slow.
- Test on a real mid-range phone and use the browser's Performance panel.

### Interview Corner
**Q1. Which properties are cheapest to animate?**
"Mainly `transform` and `opacity`, because the browser can often handle them in the compositing step."

**Q2. What is `will-change`?**
"A hint that a property is about to change, so the browser can prepare. I use it sparingly and remove it afterwards."

**Q3. An animation is janky. How do you debug it?**
"I record it in the Performance panel, look for repeated layout or paint work, and replace layout properties with transforms. I also check for JavaScript blocking the main thread."

---

## Quick Revision Cheat Sheet

| # | Topic | Remember this |
|---|---|---|
| 1 | Backgrounds & gradients | First layer is on top; a gradient is an image; shorthand resets what you omit |
| 2 | Shadows & filters | `box-shadow` follows the box, `drop-shadow` follows the shape; `backdrop-filter` needs transparency |
| 3 | Transforms | No layout change; order matters; 3D needs `perspective` on the parent |
| 4 | Transitions & animations | Transition = state change; keyframes = many steps, loops, auto-start |
| 5 | Performance & motion | Prefer `transform` and `opacity`; respect `prefers-reduced-motion` |

---

## Practice Task

**Build an "Add to Cart" product card** with:
1. A card that lifts and gets a stronger shadow on hover.
2. A button that shrinks slightly when pressed.
3. A "NEW" badge that pulses three times.
4. No movement for users who prefer reduced motion.

Try it yourself first.

### Answer
```html
<article class="card">
  <span class="card__badge">NEW</span>
  <h2>Wireless Headphones</h2>
  <p>₹2,499</p>
  <button class="card__btn" type="button">Add to Cart</button>
</article>
```
```css
.card {
  position: relative;
  isolation: isolate;                 /* keeps the ::after layer inside */
  max-width: 18rem;
  padding: 1.5rem;
  border-radius: 12px;
  background: white;
  color: #111827;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.1);
  transition: translate 0.2s ease-out;
}

.card::after {                        /* stronger shadow, hidden at first */
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  box-shadow: 0 12px 28px rgb(0 0 0 / 0.18);
  opacity: 0;
  transition: opacity 0.2s ease-out;
}

.card:hover { translate: 0 -6px; }
.card:hover::after { opacity: 1; }

.card__badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
  background: #b91c1c;
  color: white;
  font-size: 0.75rem;
  animation: pulse 0.8s ease-in-out 3;
}

.card__btn {
  padding: 0.75rem 1.25rem;
  border: 0;
  border-radius: 8px;
  background: #1d4ed8;
  color: white;
  cursor: pointer;
  transition: scale 0.1s ease-out;
}
.card__btn:active { scale: 0.96; }
.card__btn:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }

@keyframes pulse {
  50% { scale: 1.15; }
}

@media (prefers-reduced-motion: reduce) {
  .card,
  .card::after,
  .card__btn { transition: none; }
  .card:hover { translate: none; }
  .card__btn:active { scale: none; }
  .card__badge { animation: none; }
}
```

**Stretch challenge:** Show a spinner inside the button while the item is being added. Disable the button during that time and change its text to "Adding…".

---

**Next:** Module 10: Modern CSS
