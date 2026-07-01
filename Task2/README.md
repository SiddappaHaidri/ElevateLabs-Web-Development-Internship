# 📝 TaskFlow — Modern To-Do List Web Application

A fully functional, internship-showcase-quality To-Do List built with **pure HTML, CSS, and Vanilla JavaScript** — no frameworks, no libraries.

---

## 🎯 Objective

To build a responsive, visually polished task management application that demonstrates strong fundamentals in DOM manipulation, event handling, local storage, and modern UI design — entirely without relying on external frameworks like React, Vue, Bootstrap, or jQuery.

---

## ✨ Features

### Core Functionality
- ➕ Add new tasks with input validation (empty/whitespace tasks are blocked)
- ✅ Mark tasks as complete / incomplete (toggle)
- 🗑️ Delete individual tasks with a smooth removal animation
- ⚡ Instant UI updates — zero page reloads

### Bonus Features
- ⌨️ Press **Enter** to add a task
- 🔢 Live **Total / Pending / Completed** task counters
- 📅 Real-time **current date**
- ⏰ Real-time **current time** (updates every second)
- 💾 **LocalStorage persistence** — tasks survive page refresh
- 🧹 **Clear All Tasks** button with a confirmation modal
- 🔍 **Filter tabs** — view All / Pending / Completed tasks
- 🔔 **Toast notifications** for Add, Delete, Complete, and Empty Input events
- 🎬 Smooth CSS animations and hover micro-interactions throughout

### UI/UX Highlights
- Gradient animated background with floating blurred "blobs"
- Glassmorphism card design (frosted glass effect)
- Rounded corners, soft shadows, and depth
- Custom circular checkbox with check animation
- Fully responsive — works on mobile, tablet, and desktop
- Clean, professional Poppins typography

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure & accessibility |
| CSS3 | Styling, animations, glassmorphism, responsive layout |
| Vanilla JavaScript (ES6+) | DOM manipulation, app logic, LocalStorage |

**No frameworks or libraries used** — no Bootstrap, no Tailwind, no React, no Vue, no jQuery.

---

## 📁 Folder Structure

```
Todo-App/
│
├── index.html              # Main HTML structure
├── style.css                # All styling, animations, responsive design
├── script.js                 # Application logic & DOM manipulation
├── README.md                # Project documentation (this file)
│
└── assets/
    └── screenshots/          # App screenshots for documentation
```

---

## 🚀 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/Todo-App.git
   ```
2. **Navigate into the project folder:**
   ```bash
   cd Todo-App
   ```

No build tools, no `npm install`, no dependencies — it's pure front-end code.

---

## ▶️ How to Run

**Option 1 — Open directly:**
Double-click `index.html` to open it in your browser.

**Option 2 — Live Server (recommended for development):**
If using VS Code, install the "Live Server" extension, right-click `index.html`, and select **"Open with Live Server"**.

**Option 3 — Local Python server:**
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## 📸 Project Screenshots

> Add your screenshots to `assets/screenshots/` and reference them here, e.g.:
>
> ![App Screenshot](assets/screenshots/main-view.png)

---

## 🧠 Learning Outcomes

Building this project reinforced the following concepts:

- DOM creation, traversal, and manipulation without any abstraction layer
- Event delegation for efficiently handling dynamically created elements
- Managing application state with a single source of truth (the `tasks` array)
- Persisting data client-side using the `localStorage` API
- Writing clean, modular, well-commented JavaScript functions
- Designing a modern UI using CSS custom properties, gradients, and glassmorphism
- Building fully responsive layouts using Flexbox, Grid, and media queries
- Creating smooth UX through CSS keyframe animations and transitions

---

## 🔮 Future Enhancements

- 🗂️ Task categories/tags (Work, Personal, Urgent)
- 📆 Due dates and reminders with browser notifications
- 🖱️ Drag-and-drop task reordering
- 🌓 Dark mode toggle
- 🔄 Edit existing tasks inline
- ☁️ Cloud sync via a backend API (Node.js/Firebase)
- 🔍 Search/filter by keyword
- 📊 Productivity statistics and charts

---

## 👤 Author

**[Your Name]**
Front-End Web Developer | Internship Candidate

- GitHub: [your-username](https://github.com/your-username)
- LinkedIn: [your-linkedin](https://linkedin.com/in/your-linkedin)
- Email: your.email@example.com

---

## 📄 License

This project is open source and available for educational and portfolio purposes.

---

⭐ If you found this project useful, consider giving it a star on GitHub!
