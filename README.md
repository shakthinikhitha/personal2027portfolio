# Shakthi Nikhitha V — Developer Portfolio

A placement-oriented personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**. Designed for recruiters, HR professionals, and hiring managers to review technical skills, internship experience, academic projects, education, and resume details.

---

## Project Overview

- **Candidate:** Shakthi Nikhitha V (`BCA Student | Aspiring Software Developer`)
- **College:** Mount Carmel College, Bengaluru (Expected Graduation: 2027, CGPA: 7.5)
- **Internship Highlight:** App Developer / Python Developer Intern at **SraAI Enterprise Pvt. Ltd.** (June 2026 – November 2026) — Purchase Bill and Sales Invoice Data Extraction System (Python, Flask)
- **Academic Projects:** TouchStone – Buyer-Broker Deal Workspace (React.js, Supabase) and Escape Room Game
- **Design Palette:** Midnight Blue (`#172554`), Vibrant Red (`#E63946`), Dark Slate (`#0F172A`), Light Surface (`#F8FAFC`), White (`#FFFFFF`), Muted Grey (`#64748B`)

---

## Technologies Used

- **Frontend:** React 18, Vite, JavaScript (ES Modules)
- **Styling:** Tailwind CSS v3 (mobile-first responsive layout)
- **Icons:** Lucide React
- **Deployment Target:** Vercel (configured via `vercel.json`)

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   └── avatar-3d.jpg              # Stylized 3D illustrated developer avatar
│   └── resume/
│       └── Shakthi-Nikhitha-V-Resume.pdf
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── Profile3DVisual.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ResumeSection.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── SkillsSection.jsx
│   │   └── StrengthsLanguagesSection.jsx
│   ├── data/
│   │   └── portfolioData.js           # Central data & placeholder URLs
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useRevealOnScroll.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## Updating Placeholders & Assets

1. **GitHub & LinkedIn URLs:**
   - Update `githubUrl` and `linkedinUrl` in `src/data/portfolioData.js`, **or** set `VITE_GITHUB_URL` and `VITE_LINKEDIN_URL` in `.env` (or Vercel Environment Variables).
   - You can also add project-level `githubUrl` and `liveUrl` values inside `PROJECTS` in `src/data/portfolioData.js`.
2. **Profile Visual:**
   - Currently uses a stylized 3D illustrated developer avatar at `public/images/avatar-3d.jpg`.
   - To replace it with your own photograph, save your photo inside `public/images/` and update `PROFILE.avatarPath` in `src/data/portfolioData.js`.
3. **Resume PDF:**
   - Served from `public/resume/Shakthi-Nikhitha-V-Resume.pdf` (copied from `nikhitha resume.pdf`).

---

## Local Development

### Prerequisites
- Node.js (v18 LTS or v20+ recommended) and `npm`

### Installation & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Create production build (outputs to dist/)
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deployment on Vercel

1. Push this repository to a GitHub repository.
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import the GitHub repository (Vercel automatically detects Vite via `vercel.json`).
4. *(Optional)* Add `VITE_GITHUB_URL` and `VITE_LINKEDIN_URL` under **Settings → Environment Variables**.
5. Click **Deploy**. The site builds with `npm run build` and serves from `dist/`.
