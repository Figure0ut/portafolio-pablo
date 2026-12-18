# Pablo Bernal (Figure0ut) — Software Engineering & Product Portfolio

[![React 19](https://img.shields.io/badge/React-19.0.0-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0.0-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-v6.1.0-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-v12.4.7-0055FF?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![i18next](https://img.shields.io/badge/i18n-EN_%7C_ES-26A69A?style=flat-square&logo=i18next)](https://react.i18next.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> A high-performance, architecturally sound personal brand portfolio engineered as an enterprise software product. Designed to demonstrate full-stack architecture, clean code principles, AI integration, and bilingual technical communication to recruiters and senior engineering leaders.

---

## 🌟 Live Demo & Brand

- **Production Website**: [figure0ut.github.io/portafolio-pablo](https://figure0ut.github.io/portafolio-pablo/)
- **Featured Case Study (StockAI)**: [stock-ai-phi-beryl.vercel.app](https://stock-ai-phi-beryl.vercel.app/)
- **GitHub Handle**: [@Figure0ut](https://github.com/Figure0ut)
- **LinkedIn**: [Pablo Bernal García](https://www.linkedin.com/in/pablobernal-dev/)
- **Contact**: `pablobernalg.c@gmail.com`

---

## 🚀 Key Features & Highlights

### 💼 Product-Grade Case Studies
Rather than simple card displays, every project is presented as an enterprise case study:
- **StockAI**: Enterprise Inventory & Predictive Analytics with Google Gemini AI & SQLite.
- **Zénika Club**: Full-Stack Platform Migration & System Management (React, Java, Spring Boot, PostgreSQL).
- **La Parrillita POS System**: Real-time inventory tracking & revenue loss margin reduction (Python, Django REST Framework, PostgreSQL, React).

### 🖥️ Interactive CLI Terminal (`figure0ut@dev:~$`)
- Built-in floating terminal modal accessible via navbar or hotkeys.
- Commands: `help`, `about`, `projects`, `skills`, `contact`, `snake`, `resume`, `clear`, `exit`.
- **Playable Retro Snake Game**: 20x15 grid Snake game rendered directly inside the terminal window using standard keyboard navigation (Arrow Keys / WASD).

### 🎮 Konami Code Easter Egg
- Listening for the classic key sequence `↑ ↑ ↓ ↓ ← → ← → B A` to trigger a secret **"Dev Matrix Mode"** toast and cyberpunk visual theme.

### 🌓 Dual Theme Engine (Dark / Light)
- Persistent theme state saved in `localStorage`.
- Smooth 300ms CSS variable transitions between deep Slate Dark (`#020617`) and crisp Light Slate (`#f8fafc`) with warm amber accents.

### 🌐 Internationalization (i18n)
- Seamless real-time language toggle between **English (Default)** and **Spanish**.
- Dynamic content translation for all metrics, case studies, experience timeline, and education details.

### 📈 Production SEO & Search Rich Snippets
- Enriched with **Schema.org Person JSON-LD** metadata (`alternateName: "Figure0ut"`).
- OpenGraph tags, Twitter Cards, `robots.txt`, `sitemap.xml`, and PWA `site.webmanifest`.
- Designed for 100/100 Lighthouse performance targets.

---

## 🛠️ Technology Stack

### Frontend & UI
- **Core**: React 19, JavaScript (ES Next)
- **Styling**: Tailwind CSS v4, Vanilla CSS Custom Variables, Glassmorphism
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Localization**: i18next, react-i18next, i18next-browser-languagedetector

### Backend & AI Ecosystem (Demonstrated in Case Studies)
- **Languages**: Python, Java, JavaScript/TypeScript, SQL
- **Frameworks**: FastAPI, Django REST Framework, Spring Boot, React
- **AI & Data**: Google Gemini AI API, PostgreSQL, Data Science Analytics
- **Infrastructure & Tools**: Docker, Git, Linux, Vercel, GitHub Actions

---

## 📂 Project Architecture

```text
portafolio-pablo/
├── .github/
│   └── workflows/
│       └── deploy.yml        # Automated GitHub Pages CI/CD pipeline
├── public/
│   ├── favicon.svg           # Custom F0 brand icon
│   ├── robots.txt            # Search engine crawler directives
│   ├── sitemap.xml           # XML Sitemap
│   └── site.webmanifest      # PWA Web Application Manifest
├── src/
│   ├── animations/           # Framer Motion variants (fade, blur, stagger)
│   ├── components/           # Reusable UI elements (Navbar, Footer, ThemeToggle, LangToggle, TerminalModal, KonamiEgg)
│   ├── context/              # ThemeContext (Dark / Light state)
│   ├── data/                 # Centralized profileData.js & project case studies
│   ├── hooks/                # Custom React hooks (useTheme, useLanguage)
│   ├── i18n/                 # Localization dictionaries (en.json, es.json, config.js)
│   ├── sections/             # Core sections (Hero, About, Projects, Experience, TechStack, Education, Contact)
│   ├── styles/               # Tailwind imports, CSS variables & global utility classes
│   ├── App.jsx               # Main application wrapper & providers
│   └── main.jsx              # Application entry point
├── index.html                # HTML5 Shell with Schema.org & OpenGraph metadata
├── vite.config.js            # Vite configuration with path aliases
└── package.json              # Project dependencies & scripts
```

---

## 💻 Local Development Setup

### Prerequisites
- **Node.js**: v20.x or higher
- **npm**: v10.x or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Figure0ut/portafolio-pablo.git
   cd portafolio-pablo
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173/`.

4. **Build production bundle**:
   ```bash
   npm run build
   ```

---

## 🚢 Automated CI/CD Deployment

This repository includes a GitHub Actions workflow in `.github/workflows/deploy.yml`. 

Whenever code is pushed to the `main` branch, GitHub Actions will:
1. Checkout source code & setup Node.js.
2. Install production dependencies.
3. Build the static distribution bundle with Vite.
4. Deploy the build artifacts to **GitHub Pages** automatically.

---

## 🧑‍💻 About Pablo Bernal (Figure0ut)

Software Engineering student at **Tecnológico de Antioquia** (previously **Universidad Nacional de Colombia**) with bilingual C2 proficiency (EF SET; Cambridge B2 First at C1, the exam's highest result). Combining medical & technical interpretation experience with scalable backend and full-stack software development.

- **Email**: `pablobernalg.c@gmail.com`
- **LinkedIn**: [linkedin.com/in/pablobernal-dev](https://www.linkedin.com/in/pablobernal-dev/)
- **GitHub**: [github.com/Figure0ut](https://github.com/Figure0ut)

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
