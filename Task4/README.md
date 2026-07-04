# ☕ Ember & Rye — Responsive Website (CSS Media Queries)

A fully responsive marketing site for a small-batch coffee roastery, built with plain **HTML5** and **CSS3** — no frameworks, no libraries. The original desktop layout (fixed multi-column grids, side-by-side sections) is preserved in spirit; media queries reflow it cleanly down to small mobile screens.

---

## 🎯 Objective

Convert a desktop-oriented layout into a professional, fully responsive website that adapts smoothly across phones, tablets, laptops, and desktop monitors — without changing the site's design language.

---

## ✨ Features

- Semantic HTML5 structure
- Sticky, responsive navigation with an animated hamburger menu on smaller screens
- Fluid typography using `clamp()` for headings
- Responsive image handling (`max-width: 100%`, `aspect-ratio`, `background-size: cover`)
- CSS Grid for card layouts, footer columns, and the split about/contact sections
- Flexbox for nav, buttons, and inline groupings
- Relative units throughout (`rem`, `%`, `vw`) instead of fixed pixels
- `box-sizing: border-box` globally to prevent overflow from padding/borders
- No horizontal scrolling at any breakpoint
- Hover effects and subtle motion (card lift, button lift, nav underline)
- Responsive forms (inputs/buttons expand to full width on mobile)
- Responsive footer (4 columns → 2 columns → 1 column)

---

## 📐 Responsive Breakpoints

The stylesheet is written **desktop-first**: base rules target 1200px+ and are progressively overridden with `max-width` media queries as the viewport shrinks.

| Breakpoint | Max-width | Target Device |
|---|---|---|
| Desktop | 1200px+ | Large monitors |
| Laptop | ≤ 992px | Laptops / small desktops |
| Tablet | ≤ 768px | iPads, Android tablets |
| Mobile | ≤ 576px | Large phones |
| Small Mobile | ≤ 425px | Small phones (iPhone SE, etc.) |

---

## 🛠 Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Media Queries, `clamp()`, custom properties)
- Vanilla JavaScript (only for the mobile nav toggle — ~12 lines)
- Google Fonts (Fraunces + Work Sans)

No Bootstrap. No Tailwind. No CSS frameworks.

---

## 📁 Folder Structure

```
Responsive-Website/
│
├── index.html
├── style.css
├── images/
│   ├── coffee-light.jpg
│   ├── coffee-medium.jpg
│   ├── coffee-dark.jpg
│   └── roastery.jpg
├── screenshots/
└── README.md
```

---

## ⚙️ Installation

No build tools or dependencies required.

```bash
git clone https://github.com/<your-username>/responsive-website.git
cd responsive-website
```

## ▶️ How to Run

Simply open `index.html` in any browser:

```bash
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

Or serve it locally (recommended for consistent font/asset loading):

```bash
npx serve .
# or
python3 -m http.server 8080
```

---

## 🧪 Testing Guide

Test the layout at each breakpoint using **Chrome DevTools** (`F12` → toggle device toolbar `Ctrl+Shift+M` / `Cmd+Shift+M`):

| Device | Approx. Width | What to Check |
|---|---|---|
| iPhone SE | 375px | Nav collapses to hamburger, cards stack in 1 column, no cut-off text |
| iPhone 14 Pro | 393px | Hero text scales smoothly, buttons full-width |
| Samsung Galaxy S20 | 360px | Footer fully stacked, form inputs fit within screen |
| iPad Mini | 768px | Cards show 2-per-row, about/contact sections stack |
| iPad Pro | 1024px | Laptop breakpoint: 2-column process grid, 2-column cards |
| Laptop | 1366px | Full desktop layout with 4-column process grid, 3-column cards |
| Desktop | 1920px | Content centers with `max-width: 1200px`, no excessive stretching |

**Checklist for every breakpoint:**
- [ ] No horizontal scrollbar appears
- [ ] No text is cut off or overlapping
- [ ] No image overflows its container or distorts
- [ ] Navigation is usable (hamburger opens/closes correctly on touch)
- [ ] Buttons and form fields are easily tappable (44px+ touch target)
- [ ] Section spacing feels intentional, not cramped or excessive

---

## 📸 Screenshots

Place before/after and multi-device screenshots inside `/screenshots` and reference them here:

```
![Mobile view](screenshots/mobile-view.png)
![Tablet view](screenshots/tablet-view.png)
![Desktop view](screenshots/desktop-view.png)
```

---

## 🎓 Learning Outcomes

- Understanding of mobile-first vs. desktop-first responsive strategies
- Practical use of CSS Grid and Flexbox for adaptive layouts
- Writing and organizing media queries at industry-standard breakpoints
- Building responsive navigation patterns (hamburger menus)
- Using relative units and fluid typography (`clamp()`) for scalable design
- Preventing common responsive bugs: overflow, oversized images, cut-off text
- Structuring a front-end project for readability and GitHub submission

---

## 🚀 Future Improvements

- Add a dark-mode toggle using CSS custom properties
- Add real form handling (backend or a service like Formspree)
- Lazy-load images with the `loading="lazy"` attribute for performance
- Add a scroll-triggered reveal animation using `IntersectionObserver`
- Convert images to `.webp` with `<picture>` fallbacks for smaller file sizes
- Add automated visual regression testing across breakpoints (e.g., Percy, Playwright)

---

## 🔀 GitHub Push Commands

```bash
git init
git add .
git commit -m "Initial responsive website submission"
git branch -M main
git remote add origin https://github.com/<your-username>/responsive-website.git
git push -u origin main
```

---

## 👤 Author

**Your Name**
GitHub: [your-username](https://github.com/your-username)

## 📄 License

This project is licensed under the **MIT License**.
