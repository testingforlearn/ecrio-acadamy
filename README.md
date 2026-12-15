# Ecrio Academy — React Template

A modular, production-ready React + Vite academy landing & course catalog template modeled after Besomi Academy's structured hardware/AI learning experience and tailored specifically for **Ecrio** (`ecrio.com`).

## Features Included
- **Ecrio Academy Header & Footer** matching Ecrio's Edge AI & Real-Time Communications domain
- **Interactive Hero & SDK Pathway Cards** (`iota-e`, `iota-dm`, `iota-dg`, `3GPP IMS / Private 5G`)
- **Ecosystem Partner Strip** (Intel, Qualcomm, NVIDIA, Canonical, Edgecore Networks, 3GPP / GSMA)
- **Filterable & Searchable Course Catalog** with difficulty filters and interactive **Syllabus & Sandbox Enrollment Modal**
- **Hands-On Capstone Labs** (Worker Safety Vision, AI Field Responder, Smart Glass Inspection, Private 5G Network-in-a-Box)
- **Enterprise, University & ECE Certification Tabs**
- **Testimonials, FAQ Accordion & Cohort Request Form**

## Run Locally
```bash
npm install
npm run dev
```

## Integrating into `ecrio.com`
1. Copy `src/pages/EcrioAcademyPage.jsx`, `src/components/*`, `src/data/academyData.js`, and `src/styles/ecrio-academy.css` into your `ecrio.com` React codebase.
2. Import `./styles/ecrio-academy.css` and mount `<EcrioAcademyPage showChrome={false} />` inside your existing `ecrio.com` layout/header/footer (or `showChrome={true}` for standalone).
