# Portfolio Customization Guide

## Quick Reference — What to Update

### 1. Personal Info (`src/data/portfolio.ts`)

```typescript
export const personalInfo = {
  name: "Adarsh Kumar",           // ← Your name
  email: "your@email.com",        // ← Your real email
  phone: "+91 ...",               // ← Your phone
  location: "City, India",        // ← Your location
  github: "https://github.com/...", // ← Your GitHub
  linkedin: "https://linkedin.com/in/...", // ← Your LinkedIn
  resumeUrl: "/resume.pdf",       // ← Place resume in public/
}
```

### 2. Add a Real Project

```typescript
{
  id: "1",
  slug: "my-awesome-project",   // URL slug: /projects/my-awesome-project
  title: "My Awesome Project",
  shortDescription: "One-line description",
  description: `Detailed multi-paragraph description.`,
  techStack: ["Python", "React", "FastAPI"],
  category: "AI / ML",          // Used for filtering
  tags: ["machine-learning"],
  githubUrl: "https://github.com/...",
  liveUrl: "https://...",        // Leave "" if no live demo
  featured: true,                // Shows on home page
  status: "Completed",           // "Completed" | "In Progress" | "Planning"
  year: "2024",
  gradient: "from-violet-500/20 to-purple-600/20", // Card background
}
```

### 3. Add Experience

```typescript
{
  id: "1",
  type: "internship",
  title: "Software Development Intern",
  company: "Company Name",
  location: "City / Remote",
  duration: "June 2024 – August 2024",
  description: "What you did...",
  responsibilities: ["Built X", "Improved Y", "Learned Z"],
  techStack: ["Python", "Django"],
  current: false,
}
```

### 4. Add Certifications

```typescript
{
  id: "1",
  title: "Google IT Automation with Python",
  issuer: "Google / Coursera",
  date: "October 2024",
  credentialId: "ABC123",
  credentialUrl: "https://coursera.org/verify/...",
  description: "Covers Python scripting, Git, and automation.",
  tags: ["Python", "Automation"],
  icon: "award",
}
```

### 5. Configure Contact Form (EmailJS)

In `src/pages/Contact.tsx`, find the comment block and replace:

```typescript
import emailjs from '@emailjs/browser'

const result = await emailjs.sendForm(
  'YOUR_SERVICE_ID',    // from EmailJS dashboard
  'YOUR_TEMPLATE_ID',   // from EmailJS dashboard  
  formRef.current!,
  'YOUR_PUBLIC_KEY'     // from EmailJS dashboard
)
```

## Color Customization

Colors are defined in `tailwind.config.js`. Main accent colors:

| Token | Hex | Usage |
|---|---|---|
| `accent-violet` | `#7c3aed` | Primary CTAs, active states |
| `accent-cyan` | `#06b6d4` | Secondary accents |
| `accent-lime` | `#84cc16` | Availability badge, success |
| `accent-purple` | `#a855f7` | Tertiary accents |

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/projects` | All Projects |
| `/projects/:slug` | Project Detail |
| `/skills` | Skills |
| `/experience` | Experience |
| `/certifications` | Certifications |
| `/contact` | Contact |
