# ✨ Vaibhav Kushwaha — 3D Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://portfolio-woad-phi-22.vercel.app)
[![CI Status](https://img.shields.io/github/actions/workflow/status/vaibhavk-2801/Portfolio/ci.yml?branch=main&style=for-the-badge&label=CI%20Build)](https://github.com/vaibhavk-2801/Portfolio/actions)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)

> An interactive, dark-themed **3D Full-Stack Developer Portfolio** built with React 19, Three.js, GSAP, Lenis smooth scrolling, and Tailwind CSS v4 — featuring a real-time WebGL hero scene, 3D tilt project cards, downloadable PDF resume, EmailJS contact integration, and automated CI/CD.

---

## 🌟 Key Features

- **Interactive 3D Hero Scene (`Three.js`):** Real-time WebGL canvas featuring a central wireframe-accented torus knot, floating polyhedra, orbiting rings, dynamic lighting, and a 2,000-particle starfield with mouse parallax.
- **Buttery Smooth Scrolling (`Lenis` + `GSAP ScrollTrigger`):** Momentum-based smooth scrolling synchronized with GSAP scroll animations and navbar anchor navigation.
- **Animated Loading Screen & Custom Cursor:** Starry entrance loader with progress bar and a dual-ring custom cursor with interactive hover states.
- **3D Tilt Showcase & Filterable Projects:** Category filters (`all`, `fullstack`, `frontend`, `backend`), mouse-reactive 3D card tilt with radial hover glow, and private/public repository badges (featuring **CampusConnect**).
- **Skills & Tech Ticker:** Scroll-triggered animated proficiency bars across Frontend, Backend, and DevOps & Tools, paired with an infinite tech stack marquee.
- **One-Click Resume Download:** Direct PDF download/preview (`Vaibhav_Kushwaha_Resume.pdf`) right from the hero section.
- **Reliable Contact Form (`EmailJS` + `mailto:` Fallback):** Powered by `@emailjs/browser` using environment variables, with an automatic pre-filled email fallback button if the client fails to reach the EmailJS service.
- **Automated CI/CD:** GitHub Actions workflow validates `eslint` and production `vite build` on every push/PR to `main`, with automatic production deployments on Vercel.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS 4 |
| **3D & Motion** | Three.js, GSAP (`ScrollTrigger`), Lenis Smooth Scroll |
| **Contact & Icons** | `@emailjs/browser` (v4), Custom SVGs |
| **Code Quality** | ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |
| **CI / CD & Hosting** | GitHub Actions (`.github/workflows/ci.yml`), Vercel (`vercel.json`) |

---

## 📂 Project Structure

```text
Portfolio/
├── .github/
│   └── workflows/
│       └── ci.yml                  # GitHub Actions CI (ESLint + Vite Build)
├── public/
│   ├── Vaibhav_Kushwaha_Resume.pdf # Downloadable Resume PDF
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx               # 3D tilt profile card & bio
│   │   ├── Contact.jsx             # EmailJS form + mailto fallback
│   │   ├── CustomCursor.jsx        # Interactive dual-ring cursor
│   │   ├── Footer.jsx              # Footer navigation & links
│   │   ├── Hero.jsx                # Typewriter roles, stats & resume CTA
│   │   ├── HeroScene.jsx           # Three.js WebGL background scene
│   │   ├── Loader.jsx              # Starry splash preloader
│   │   ├── Navbar.jsx              # Glassmorphic sticky navbar + mobile menu
│   │   ├── Projects.jsx            # Filterable 3D tilt project grid
│   │   └── Skills.jsx              # Animated skill bars & infinite ticker
│   ├── App.jsx                     # Lenis setup & layout composition
│   ├── index.css                   # Tailwind v4 theme tokens & animations
│   └── main.jsx
├── .env.example                    # Environment variables template
├── .gitignore
├── eslint.config.js
├── package.json
├── vercel.json                     # Vercel SPA rewrite configuration
└── vite.config.js
```

---

## 🚀 Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/vaibhavk-2801/Portfolio.git
cd Portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and add your [EmailJS](https://www.emailjs.com/) credentials:
```bash
cp .env.example .env
```

```ini
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

### 4. Run locally
```bash
npm run dev
```

### 5. Lint & Production Build
```bash
npm run lint
npm run build
```

---

## ⚙️ CI/CD Pipeline

- **Continuous Integration (GitHub Actions):** Every push or pull request targeting `main` runs `npm ci`, `npm run lint`, and `npm run build` via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).
- **Continuous Deployment (Vercel):** Connected to the `main` branch for automatic production builds and preview deployments using [`vercel.json`](vercel.json). Set the three `VITE_EMAILJS_*` environment variables in your Vercel project settings before deploying.

---

## 📄 Author & Live Link

- **Author:** Vaibhav Kushwaha ([@vaibhavk-2801](https://github.com/vaibhavk-2801))
- **Live Portfolio:** [portfolio-woad-phi-22.vercel.app](https://portfolio-woad-phi-22.vercel.app)
- **Email:** vaibhavkushwah2801@gmail.com
