# 📡 Contact Form with JavaScript Validation

A responsive, professionally-designed contact form built with **HTML5, CSS3, and Vanilla JavaScript (ES6)** — no frameworks, no libraries, no backend. Built as an internship-level project demonstrating client-side form validation, DOM manipulation, and modern UI design.

---

## 🎯 Objective

Build a fully client-validated contact form that:
- Accepts Name, Email, Phone, Subject, and Message
- Validates every field in real time using JavaScript and Regular Expressions
- Blocks submission until all rules pass
- Shows clear, per-field error messages
- Displays a success confirmation on valid submission
- Looks and feels like a polished, production-ready UI

No server, database, or API calls are involved — this is a pure front-end demo.

---

## ✨ Features

- ✅ Real-time validation as the user types
- ✅ Regex-based email validation
- ✅ Phone number validation (exactly 10 digits, numeric only)
- ✅ Required-field checks for Name, Email, Subject, Message
- ✅ Minimum length checks (Name ≥ 3 chars, Message ≥ 10 chars)
- ✅ Inline error messages that appear/disappear automatically
- ✅ Invalid fields are visually highlighted (red border + shake animation)
- ✅ Valid fields get a subtle success highlight
- ✅ Auto-focus jumps to the first invalid field on submit
- ✅ Live character counter for the message field
- ✅ Submit button loading spinner (simulated network delay)
- ✅ Animated success banner with a "signal pulse" micro-interaction
- ✅ Reset button clears the form and all validation states
- ✅ Dark / light mode toggle (persisted via localStorage)
- ✅ Fully responsive — mobile, tablet, and desktop
- ✅ Accessible: visible focus states, `aria-live` success region, semantic labels

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic form structure |
| CSS3 | Styling, gradients, animations, responsive layout |
| JavaScript (ES6) | Validation logic, DOM manipulation, event handling |
| Google Fonts | Space Grotesk (display), Inter (body), JetBrains Mono (utility) |

No Bootstrap, Tailwind, React, Vue, or jQuery is used.

---

## 📁 Folder Structure

```
Contact-Form-Validation/
├── index.html          # Form markup
├── style.css            # Styling, theme tokens, animations
├── script.js            # Validation logic & interactivity
├── README.md             # Project documentation
└── screenshots/          # Project screenshots (add your own)
```

---

## 🚀 Installation

1. Download or clone this repository:
   ```bash
   git clone https://github.com/<your-username>/Contact-Form-Validation.git
   ```
2. Navigate into the project folder:
   ```bash
   cd Contact-Form-Validation
   ```

No `npm install` or build step is required — this is plain HTML/CSS/JS.

---

## ▶️ How to Run

**Option 1 — Open directly**
Double-click `index.html` to open it in your browser.

**Option 2 — VS Code Live Server (recommended)**
1. Open the folder in VS Code.
2. Install the "Live Server" extension.
3. Right-click `index.html` → **Open with Live Server**.

---

## ✅ Validation Rules

| Field | Rule |
|---|---|
| Name | Required, minimum 3 characters |
| Email | Required, must match a valid email pattern (regex) |
| Phone | Required, exactly 10 digits, numbers only |
| Subject | Required |
| Message | Required, minimum 10 characters |

If any rule fails, the form does **not** submit, an inline error appears below the field, and the field is highlighted. The browser focuses the first invalid field automatically.

---

## 📸 Screenshots

> Add screenshots of the desktop view, mobile view, error states, and success state inside the `screenshots/` folder, then reference them here:

```markdown
![Desktop view](screenshots/desktop.png)
![Mobile view](screenshots/mobile.png)
![Validation errors](screenshots/errors.png)
![Success state](screenshots/success.png)
```

---

## 📚 Learning Outcomes

Through this project, the following concepts were practiced:

- Structuring accessible, semantic HTML forms
- Writing and testing Regular Expressions for real-world input validation
- DOM selection and manipulation using vanilla JavaScript
- Attaching and managing multiple event listeners (`input`, `submit`, `reset`, `click`)
- Using `event.preventDefault()` to control form submission behavior
- Building real-time UI feedback loops (error/success states)
- Designing a responsive UI with CSS custom properties (design tokens)
- Implementing dark/light theming with `localStorage` persistence
- Creating CSS keyframe animations (shake, pulse, spinner, rise-in)

---

## 🔮 Future Improvements

- Connect to a real backend (Node.js/Express or a form service like Formspree)
- Add honeypot or CAPTCHA-based spam protection
- Add file attachment support
- Internationalize validation messages (i18n)
- Add unit tests for validation functions (Jest)
- Add toast notifications instead of a static success banner

---

## 👤 Author

**[Your Name]**
Web Development Intern
[Your GitHub] · [Your LinkedIn] · [Your Portfolio]

---

## 📄 License

This project is open-source and free to use for learning purposes.
