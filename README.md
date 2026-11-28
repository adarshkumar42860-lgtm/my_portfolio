# Adarsh Kumar — Portfolio

A premium, futuristic personal developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Stack
- **React 18** + **TypeScript**
- **Vite** (lightning-fast bundler)
- **Tailwind CSS** (utility-first styling)
- **React Router v6** (client-side routing)
- **Lucide React** (icons)
- **EmailJS** (contact form, optional)

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── CustomCursor.tsx
│       └── ScrollToTop.tsx
├── data/
│   └── portfolio.ts        ← ✏️ UPDATE ALL YOUR INFO HERE
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── ProjectDetail.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## ✏️ How to Customize

**All personal data lives in one file:**
```
src/data/portfolio.ts
```

Edit the following exports:
- `personalInfo` — name, bio, links, email, etc.
- `education` — your degrees and institutions
- `projects` — your real projects
- `skills` — your skills and proficiency levels
- `experience` — your work experience / internships
- `certifications` — your certificates and credentials

## Contact Form Setup (EmailJS)

1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Create a service and email template
3. In `src/pages/Contact.tsx`, uncomment the EmailJS code
4. Replace `YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID`, `YOUR_PUBLIC_KEY`

## Add Your Resume

Place your resume PDF at:
```
public/resume.pdf
```

## Add Your Photo

If you have a profile photo, place it at:
```
public/profile.jpg
```
Then update the About page to show it instead of the initials avatar.

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Upload the dist/ folder to Netlify
```

### GitHub Pages
Add `base: '/your-repo-name/'` to `vite.config.ts`, then push to GitHub.

---

Built with passion by Adarsh Kumar.
