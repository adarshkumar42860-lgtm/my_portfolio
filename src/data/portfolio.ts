// ============================================================
// CENTRAL DATA FILE — Update all your personal info here!
// ============================================================

export const personalInfo = {
  name: "Adarsh Kumar",
  tagline: "Building intelligent systems. Crafting digital experiences.",
  taglineAlt: "Software Developer. AI Engineer. Future Builder.",
  shortBio: "I'm a Computer Science student passionate about building intelligent systems that solve real-world problems. I explore the intersections of AI, software engineering, and emerging technologies.",
  aboutBio: `I'm Adarsh Kumar, a Computer Science student with a deep passion for Artificial Intelligence, Software Development, and emerging technologies.

I love building projects that sit at the intersection of AI and practical software engineering — from machine learning models to full-stack web applications. My journey in tech is driven by curiosity, problem-solving, and a continuous desire to learn.

I'm particularly interested in Generative AI, Large Language Models, and how they're reshaping software development. I also have a keen interest in Cybersecurity and Cloud Computing.

When I'm not coding, I'm exploring new papers in AI research, contributing to open-source projects, or experimenting with new frameworks and tools.`,
  location: "India", // Update this
  email: "adarshkumar@email.com", // Update this
  phone: "+91 XXXXX XXXXX", // Update this
  github: "https://github.com/adarshkumar", // Update this
  linkedin: "https://linkedin.com/in/adarshkumar", // Update this
  twitter: "https://twitter.com/adarshkumar", // Update this (optional)
  resumeUrl: "/resume.pdf", // Add your resume PDF to /public folder
  availability: "Open to opportunities",
  roles: [
    "Software Developer",
    "AI / ML Engineer",
    "Generative AI Developer",
    "Cybersecurity Enthusiast",
    "Cloud Computing Enthusiast",
  ],
};

export const education = [
  {
    id: "btech",
    degree: "B.Tech in Computer Science",
    specialization: "[Add your specialization, e.g., AI & ML]",
    institution: "[Your University/College Name]",
    location: "[City, State]",
    duration: "[Year] – [Year]",
    cgpa: "[Your CGPA / Percentage]",
    description: "Studying core computer science fundamentals including data structures, algorithms, operating systems, and database management, alongside specialized courses in AI, machine learning, and software engineering.",
    highlights: [
      "Relevant Coursework: Data Structures & Algorithms, Machine Learning, Artificial Intelligence, Database Systems, Computer Networks, Operating Systems",
      "[Add any academic achievements or activities]",
    ],
  },
  // Add more education entries here
];

export const projects = [
  {
    id: "1",
    slug: "project-one",
    title: "[Your Project Name]",
    shortDescription: "[A concise one-line description of what this project does]",
    description: `[Detailed description of your project. What problem does it solve? What technologies did you use? What was your role? What did you learn?]`,
    techStack: ["Python", "React", "TypeScript", "Node.js"],
    category: "AI / ML",
    tags: ["machine-learning", "nlp", "web-app"],
    githubUrl: "https://github.com/adarshkumar/project-one",
    liveUrl: "",
    featured: true,
    status: "In Progress", // "Completed" | "In Progress" | "Planning"
    year: "2024",
    gradient: "from-violet-500/20 to-purple-600/20",
  },
  {
    id: "2",
    slug: "project-two",
    title: "[Your Project Name]",
    shortDescription: "[A concise one-line description of what this project does]",
    description: `[Detailed description of your project. What problem does it solve? What technologies did you use? What was your role?]`,
    techStack: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    category: "Backend",
    tags: ["api", "backend", "database"],
    githubUrl: "https://github.com/adarshkumar/project-two",
    liveUrl: "",
    featured: true,
    status: "Completed",
    year: "2024",
    gradient: "from-cyan-500/20 to-blue-600/20",
  },
  {
    id: "3",
    slug: "project-three",
    title: "[Your Project Name]",
    shortDescription: "[A concise one-line description of what this project does]",
    description: `[Detailed description of your project.]`,
    techStack: ["JavaScript", "React", "Tailwind CSS"],
    category: "Web Dev",
    tags: ["frontend", "web", "ui"],
    githubUrl: "https://github.com/adarshkumar/project-three",
    liveUrl: "",
    featured: true,
    status: "Completed",
    year: "2023",
    gradient: "from-lime-500/20 to-green-600/20",
  },
  {
    id: "4",
    slug: "project-four",
    title: "[Your Project Name]",
    shortDescription: "[A concise one-line description of what this project does]",
    description: `[Detailed description of your project.]`,
    techStack: ["C++", "Python", "Linux"],
    category: "Systems",
    tags: ["systems", "security", "tools"],
    githubUrl: "https://github.com/adarshkumar/project-four",
    liveUrl: "",
    featured: false,
    status: "Planning",
    year: "2024",
    gradient: "from-orange-500/20 to-red-600/20",
  },
];

export const skills = {
  programming: [
    { name: "Python", level: 90, category: "Programming" },
    { name: "C", level: 75, category: "Programming" },
    { name: "C++", level: 75, category: "Programming" },
    { name: "Java", level: 70, category: "Programming" },
    { name: "JavaScript", level: 80, category: "Programming" },
    { name: "TypeScript", level: 75, category: "Programming" },
    { name: "SQL", level: 70, category: "Programming" },
  ],
  ai_ml: [
    { name: "Machine Learning", level: 80, category: "AI / ML" },
    { name: "Deep Learning", level: 70, category: "AI / ML" },
    { name: "Natural Language Processing", level: 70, category: "AI / ML" },
    { name: "Generative AI", level: 75, category: "AI / ML" },
    { name: "LLMs", level: 70, category: "AI / ML" },
    { name: "TensorFlow / PyTorch", level: 65, category: "AI / ML" },
    { name: "scikit-learn", level: 80, category: "AI / ML" },
  ],
  web: [
    { name: "React", level: 80, category: "Web Dev" },
    { name: "Node.js", level: 70, category: "Web Dev" },
    { name: "FastAPI", level: 65, category: "Web Dev" },
    { name: "HTML / CSS", level: 85, category: "Web Dev" },
    { name: "Tailwind CSS", level: 80, category: "Web Dev" },
    { name: "REST APIs", level: 75, category: "Web Dev" },
  ],
  tools: [
    { name: "Git & GitHub", level: 85, category: "Tools & DevOps" },
    { name: "Linux / Bash", level: 75, category: "Tools & DevOps" },
    { name: "Docker", level: 60, category: "Tools & DevOps" },
    { name: "VS Code", level: 90, category: "Tools & DevOps" },
    { name: "Jupyter Notebook", level: 85, category: "Tools & DevOps" },
    { name: "Postman", level: 75, category: "Tools & DevOps" },
  ],
  cloud_security: [
    { name: "AWS (Basics)", level: 55, category: "Cloud & Security" },
    { name: "Google Cloud (Basics)", level: 50, category: "Cloud & Security" },
    { name: "Network Security", level: 60, category: "Cloud & Security" },
    { name: "Linux Security", level: 65, category: "Cloud & Security" },
  ],
  cs_fundamentals: [
    { name: "Data Structures", level: 85, category: "CS Fundamentals" },
    { name: "Algorithms", level: 80, category: "CS Fundamentals" },
    { name: "Operating Systems", level: 75, category: "CS Fundamentals" },
    { name: "DBMS", level: 70, category: "CS Fundamentals" },
    { name: "Computer Networks", level: 65, category: "CS Fundamentals" },
    { name: "OOP", level: 85, category: "CS Fundamentals" },
  ],
};

export const experience = [
  {
    id: "1",
    type: "internship", // "internship" | "freelance" | "part-time" | "full-time" | "volunteer"
    title: "[Your Role/Position]",
    company: "[Company/Organization Name]",
    location: "[Location / Remote]",
    duration: "[Start Month Year] – [End Month Year]",
    description: "[Brief description of what you did, technologies used, and impact achieved]",
    responsibilities: [
      "[Key responsibility or achievement 1]",
      "[Key responsibility or achievement 2]",
      "[Key responsibility or achievement 3]",
    ],
    techStack: ["Python", "React"],
    current: false,
  },
  // Add more experience entries — or leave empty until you have real experience
];

export const certifications = [
  {
    id: "1",
    title: "[Certification Name]",
    issuer: "[Issuing Organization, e.g., Google, Coursera, AWS]",
    date: "[Month Year]",
    credentialId: "[Credential ID if any]",
    credentialUrl: "[URL to verify certificate]",
    description: "[Brief description of what this certification covers]",
    tags: ["Machine Learning", "Python"],
    icon: "award", // lucide icon name
  },
  // Add more certifications
];

export const socialLinks = [
  { label: "GitHub", href: personalInfo.github, icon: "github" },
  { label: "LinkedIn", href: personalInfo.linkedin, icon: "linkedin" },
  { label: "Twitter", href: personalInfo.twitter, icon: "twitter" },
  { label: "Email", href: `mailto:${personalInfo.email}`, icon: "mail" },
];
