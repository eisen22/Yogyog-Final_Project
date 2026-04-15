# Yogyog-Final_Project

Portfolio website for **Ariel Dontogan Yogyog Jr.** — IT Student, Network Security.

Built with **React JS**, **Tailwind CSS**, and **JavaScript (React Hooks)**.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
├── App.js                  # Main app with Hero section + dark mode logic
├── index.js                # Entry point
├── index.css               # Tailwind directives + CSS custom properties
└── components/
    ├── Navbar.js           # Fixed nav with dark mode toggle
    ├── AboutMe.js          # About section
    ├── Education.js        # Education cards
    ├── Experience.js       # Timeline experience
    ├── Skills.js           # Skill tag groups
    └── Contact.js          # Contact form with validation (React hooks)
```

---

## Features

- **Dark mode toggle** — implemented via React `useState` + CSS custom properties
- **Smooth scroll** navigation
- **Form validation** using `useState` hook — checks name, email format, and message
- **Fade-in animations** on scroll using `IntersectionObserver`
- **Responsive layout** — adapts to mobile and desktop
- **Sage green & off-white** minimalist color palette with *DM Serif Display* + *DM Sans* typography

---

## Deployment

Build for production:

```bash
npm run build
```

Then deploy the `build/` folder to **Vercel**, **Netlify**, or **GitHub Pages**.
