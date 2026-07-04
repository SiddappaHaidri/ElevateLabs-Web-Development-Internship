# 🎤 Interview Preparation — 25 Questions & Answers

### 1. What is Responsive Web Design?
An approach where a single website layout adapts fluidly to different screen sizes and devices using flexible grids, flexible images, and CSS media queries, rather than serving separate sites per device.

### 2. What are Media Queries and how do they work?
CSS3 rules that conditionally apply styles based on device characteristics (most commonly viewport width), using the `@media` syntax, e.g. `@media (max-width: 768px) { ... }`.

### 3. What is the Viewport Meta Tag and why is it necessary?
`<meta name="viewport" content="width=device-width, initial-scale=1.0">` tells mobile browsers to render the page at the device's actual width instead of a default desktop-sized virtual viewport, which is essential for responsive CSS to take effect.

### 4. What's the difference between mobile-first and desktop-first design?
Mobile-first starts with base styles for small screens and adds complexity via `min-width` queries as screens grow; desktop-first starts with the full desktop layout and simplifies it via `max-width` queries as screens shrink.

### 5. Why might you choose desktop-first over mobile-first?
When retrofitting an existing desktop site into a responsive one — the desktop design already exists and is the source of truth, so it makes sense to treat it as the base and adapt downward, as done in this project.

### 6. What is Flexbox and when would you use it?
A one-dimensional CSS layout model for distributing and aligning items along a row or column. Ideal for navigation bars, button groups, and any layout that needs items to sit inline and wrap gracefully.

### 7. What is CSS Grid and how does it differ from Flexbox?
A two-dimensional layout model that handles rows and columns simultaneously. Flexbox is best for a single line/direction of items; Grid is best for full page or section layouts with defined rows and columns, like a card gallery.

### 8. What are relative CSS units, and why prefer them over pixels?
Units like `rem`, `%`, `vw`, and `vh` scale relative to a root font size, a parent element, or the viewport — making layouts flexible across screen sizes, unlike fixed `px` values which don't adapt.

### 9. What does `box-sizing: border-box` do and why is it important for responsive design?
It makes an element's declared width/height include its padding and border, rather than adding them on top. This prevents unexpected overflow and horizontal scrolling, which is critical when working with percentage-based widths.

### 10. How do you make images responsive?
At minimum, `img { max-width: 100%; height: auto; }` ensures images shrink within their container while preserving aspect ratio. For art-directed or cropped images, `background-size: cover` with a fixed `aspect-ratio` is often used instead.

### 11. What is the `<picture>` element used for?
It lets you serve different image sources (different crops, resolutions, or formats like WebP) depending on viewport size or browser support, giving more control than a single `<img src>`.

### 12. What causes unwanted horizontal scrolling on mobile, and how do you fix it?
Common causes: fixed-width elements wider than the viewport, unconstrained images, negative margins, or elements ignoring `box-sizing`. Fixes include `max-width: 100%`, `overflow-x: hidden` as a safety net, and auditing fixed-width elements.

### 13. What is the difference between Adaptive and Responsive Design?
Responsive design uses fluid grids and CSS breakpoints so the *same* layout continuously adapts to any width. Adaptive design serves a small number of fixed, distinct layouts targeted at specific screen-size buckets, switching between them rather than flowing continuously.

### 14. How do you test responsive designs without physical devices?
Using browser developer tools' device emulation (e.g., Chrome DevTools' device toolbar), which simulates various screen sizes, pixel densities, and touch input, plus resizing the browser window manually to check fluid behavior between breakpoints.

### 15. What is the purpose of breakpoints, and how do you decide where to place them?
Breakpoints mark viewport widths where the current layout starts to break down visually. Rather than targeting exact devices, they're usually placed where the *content itself* starts looking cramped or awkward — common reference points (1200/992/768/576/425) approximate real device classes.

### 16. What is `clamp()` and how does it help with responsive typography?
`clamp(min, preferred, max)` lets a CSS value (often `font-size`) scale fluidly between a minimum and maximum bound based on a preferred value (often using `vw`), avoiding the need for many separate media-query font-size overrides.

### 17. How would you build a responsive navigation bar?
Show a horizontal nav on wide screens; below a chosen breakpoint, hide it behind a hamburger icon that toggles a collapsible menu (often an absolutely positioned panel), as implemented in this project's `.nav-toggle` / `.site-nav.is-open` pattern.

### 18. What are some common responsive design bugs and how do you catch them?
Cut-off text, overflowing images, horizontal scrollbars, unreadable tiny text, and overlapping elements — caught by systematically testing every breakpoint with real device presets and manually resizing the viewport.

### 19. What is Chrome DevTools' Device Toolbar and how do you use it?
A responsive design testing tool (toggle with `Ctrl+Shift+M` / `Cmd+Shift+M`) that simulates specific device screen sizes, pixel ratios, and touch events directly inside the browser, without needing physical devices.

### 20. What's the difference between `min-width` and `max-width` in media queries?
`min-width` applies styles when the viewport is *at least* that wide (used in mobile-first designs to add complexity going up); `max-width` applies styles when the viewport is *at most* that wide (used in desktop-first designs to simplify going down).

### 21. Why avoid CSS frameworks like Bootstrap for a learning project like this?
Writing raw Flexbox, Grid, and media queries builds a genuine understanding of how responsive layout actually works, rather than relying on pre-built utility classes — a skill that transfers to any framework used later.

### 22. What is `aspect-ratio` in CSS and why is it useful for responsive media?
The `aspect-ratio` property (e.g., `aspect-ratio: 4 / 3`) reserves consistent proportions for an element regardless of its rendered width, preventing layout shift and keeping images/media visually consistent across breakpoints.

### 23. How do CSS custom properties (variables) help with responsive design?
Defining tokens like colors, spacing, or max-widths as `:root` custom properties (`--color-gold`, `--max-width`) centralizes design decisions, so responsive tweaks (like adjusting a shared radius or spacing value) only need to happen in one place.

### 24. What does `overflow-x: hidden` do, and is it a good long-term fix for horizontal scrolling?
It hides any horizontal overflow, stopping the scrollbar from appearing. It's useful as a safety net, but it's better treated as a symptom fix — the real fix is finding and constraining whatever element is causing the overflow in the first place.

### 25. How would you make a form responsive?
Use `width: 100%` on inputs/textareas so they fill their container, stack labels above inputs rather than beside them on small screens, ensure touch targets (inputs, buttons) are large enough to tap comfortably, and let the submit button expand to full width on mobile.
