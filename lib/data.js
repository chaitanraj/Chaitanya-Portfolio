export const personalInfo = {
    name: "Chaitanya Raj",
    title: "Full Stack AI Software Engineer",
    subtitle: "MERN • PERN • AI/ML",
    email: "chaitanya21.raj@gmail.com",
    phone: "6206116770",
    github: "chaitanraj",
    linkedin: "Chaitanya Raj",
    location: "Greater Noida, India",
    resumeUrl: "/resume.pdf",
};

export const terminalLines = [
    "> Hello, I'm Chaitanya Raj",
    "> Full Stack AI Software Engineer",
    "> Building scalable MERN/PERN apps + AI systems",
    "> Deploying Dockerized services & low-latency APIs (<1s)",
    "> Scroll to explore my work...",
];

export const aboutText = `Full Stack - AI Developer focused on building scalable, real-world web applications with clean UI and strong backend architecture. Mainly working with React, Next.js, Node.js, Express, MongoDB, and PostgreSQL, while also integrating AI/ML to build smarter products.

Focused on writing maintainable code, optimizing performance, and shipping production-ready features. Experience includes AI-powered analytics, anomaly detection systems, and Docker-based deployment workflows.`;



export const techStack = {
    languages: [
        { name: "Java", level: "Intermediate" },
        { name: "JavaScript", level: "Strong" },
        { name: "Python", level: "Strong" },
        { name: "TypeScript", level: "Strong" },
        { name: "HTML", level: "Strong" },
        { name: "CSS", level: "Strong" },
        { name: "Go", level: "Intermediate" },
    ],
    frameworks: [
        { name: "React.js", level: "Strong" },
        { name: "Next.js", level: "Strong" },
        { name: "Node.js", level: "Strong" },
        { name: "Express.js", level: "Strong" },
        { name: "Flask", level: "Intermediate" },
        { name: "Tailwind CSS", level: "Strong" },
    ],
    databases: [
        { name: "MongoDB", level: "Strong" },
        { name: "PostgreSQL", level: "Strong" },
        { name: "MySQL", level: "Intermediate" },
        { name: "VectorDb", level: "Intermediate" },
        { name: "Prisma ORM", level: "Strong" },
        { name: "Sequelize ORM", level: "Intermediate" },
        { name: "Redis", level: "Intermediate" },
    ],
    aiml: [
        { name: "Prophet", level: "Intermediate" },
        { name: "pandas", level: "Strong" },
        { name: "LangChain", level: "Strong" },
        { name: "NumPy", level: "Strong" },
        { name: "Isolation Forest", level: "Intermediate" },
    ],
    devops: [
        { name: "Docker", level: "Strong" },
        { name: "Docker Compose", level: "Strong" },
        { name: "Git", level: "Strong" },
        { name: "GitHub", level: "Strong" },
        { name: "Render", level: "Intermediate" },
        { name: "Vercel", level: "Strong" },
    ],
    others: [
        { name: "REST APIs", level: "Strong" },
        { name: "Async/Await", level: "Strong" },
        { name: "Routing", level: "Strong" },
        { name: "Chrome Extensions", level: "Intermediate" },
    ],
};

export const orbitTechs = [
    { name: "React", icon: "react", description: "UI library for modern apps" },
    { name: "Node.js", icon: "nodejs", description: "JavaScript runtime for backend" },
    { name: "MongoDB", icon: "database", description: "NoSQL document database" },
    { name: "PostgreSQL", icon: "database", description: "Powerful relational database" },
    { name: "Docker", icon: "container", description: "Containerization platform" },
    { name: "Next.js", icon: "nextjs", description: "React framework for production" },
    { name: "Tailwind", icon: "palette", description: "Utility-first CSS framework" },
    { name: "Python", icon: "code", description: "AI/ML & scripting language" },
    { name: "TypeScript", icon: "braces", description: "Typed JavaScript superset" },
];

export const projects = [
    {
        title: "FinSight-AI",
        description: "Full-stack AI finance platform with automated expense tracking, RAG-based financial assistant, monthly + category-wise spending forecasts, and anomaly detection with ~90% categorization accuracy.",
        image: "/projects/finsight.png",
        bullets: [
            "Automated expense categorization with ML (~90% accuracy)",
            "Monthly spending prediction + category-wise forecasting",
            "RAG-based finance assistant using LangChain + ChromaDB",
            "Behavior-based anomaly detection (3× fewer false alerts)",
            "Dockerized AI services for scalable deployment",
        ],

        tech: ["Next.js", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "LangChain", "VectorDb", "RAG", "Prisma ORM", "Python", "Flask", "Docker", "Docker Compose", "Railway", "Vercel"],
        github: "https://github.com/chaitanraj/FinSight-AI",
        live: "https://usefinsightai.vercel.app/",
    },
    {
        title: "HookFlow",
        description: "Webhook relay in Go with a live Next.js dashboard. Events are stored in Postgres, queued on Redis Streams, and delivered with signed requests, retries with backoff, dead letters and one-click replay.",
        image: "/projects/hookflow.png",
        imageClassName: "object-contain",
        bullets: [
            "Transactional outbox in Postgres so no event is lost between save and queue",
            "Redis Streams consumer group with a pool of 10 concurrent delivery workers",
            "At-least-once delivery: exponential backoff (2s to 16s) with jitter, 5 attempts, then dead letter",
            "HMAC-SHA256 signed requests so receivers can verify every webhook",
            "Live dashboard: status filters, per-attempt delivery inspector, one-click replay of dead letters",
            "Load tested with a 30% injected failure rate: 51 of 51 events delivered through retries",
        ],
        tech: ["Go", "PostgreSQL", "Redis Streams", "Next.js", "Tailwind CSS", "Docker Compose", "Neon", "Render", "Vercel"],
        github: "https://github.com/chaitanraj/HookFlow-Webhook",
        live: "https://hookflow-azure.vercel.app",
    },

    {
        title: "Buddy",
        description: "Full-stack MERN ride-sharing platform with GPS accurate ride matching , in-app chat between matched riders for coordination and persistent ride history so users can review upcoming trips and trip details anytime.",
        image: "/projects/buddy.png",
        bullets: [
            "Real-time driver–rider matching with in-app chat for coordination",
            "Reduced ride confirmation time from ~2 minutes to under 30 seconds",
            "Persistent ride history with quick trip review and 1-click rescheduling",
            "High-concurrency backend handling 100+ simultaneous users",
            "Containerized deployment workflow using Docker Compose"
        ],
        tech: ["React.js", "CSS", "Docker", "Docker Compose", "Node.js", "Express", "MongoDB", "Render", "Vercel"],
        github: "https://github.com/chaitanraj/BUDDY-main",
        live: "https://buddy-ride.vercel.app/",
    },
    {
        title: "AgriConnect",
        description: "AI-driven agricultural analytics suite using MERN + Flask to process 1,000+ daily field images and deliver intelligent irrigation insights.",
        image: "/projects/agriconnect.png",
        bullets: [
            "Vision Transformer + Gaussian Process model (87% accuracy)",
            "EVPI/EVPPI decision framework for irrigation recommendations",
            "Geospatial crop monitoring across 500+ acres",
            "Automated PDF reporting replacing manual analysis",
        ],
        tech: ["React.js", "CSS", "Node.js", "Flask", "Express", "MongoDB", "Framer Motion"],
        github: "https://github.com/chaitanraj/AgriConnect_SIH2025",
        live: "https://useagriconnect.vercel.app/",
    },
    {
        title: "CyberOps",
        description: "Cybersecurity-focused phishing detection platform with a Chrome extension to analyze suspicious URLs and help users avoid malicious websites in real time.",
        image: "/projects/cyber-ops.png",
        bullets: [
            "Real-time phishing URL detection with risk scoring",
            "Chrome extension for instant website safety checks",
            "Designed clean UI for quick verification before sharing personal data"
        ],
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Chrome Extension", "Tailwind CSS"],
        github: "https://github.com/chaitanraj/Cyber-Ops",
        live: null,
    },
    {
        title: "ChronoPlan",
        description:
            "Modern task management + calendar planning app with clean scheduling UI, smart date navigation, and productivity-focused workflows like Today jump and quick task creation.",
        image: "/projects/calendar.png",
        bullets: [
            "Calendar-based task scheduling with smooth date navigation",
            "One-click Today button for instant jump to current day",
            "Task creation, editing, completion tracking + priority flow",
            "Minimal UI focused on clarity and daily productivity",
        ],
        tech: ["Vanilla JS", "CSS", "HTML"],
        github: "https://github.com/chaitanraj/ChronoPlan",
        live: null,
    },


];

export const experience = [
    {
        company: "Ignou Tutor",
        role: "Node.js Developer Intern",
        duration: "Jan 2026 – March 2026",
        bullets: [
            "Built end-to-end revenue management features using Node.js, TypeScript, and MySQL for 3+ platform modules.",
            "Created and maintained 10+ RESTful APIs supporting backend services and dashboard operations.",
            "Revamped the website UI across 25+ pages to improve user experience and platform presentation.",
            "Implemented monetization features that enabled new revenue-generation workflows for the platform.",
            "Collaborated with 5+ engineers on code reviews, debugging, and performance optimization."
        ],
    },
    {
        company: "SynDx Labs",
        role: "Co-Founder & Founding Engineer",
        duration: "March 2026 – Present",
        bullets: [
            "Co-founded a medical technology startup building software that turns raw EEG recordings into structured, clinically meaningful insights.",
            "Lead product direction and technical architecture across the platform, from EEG data ingestion to insight generation.",
            "Driving clinical validation and regulatory groundwork ahead of market launch, building for trust in healthcare from day one.",
            "Shaping the product vision around making brain data one of the most usable signals in medicine."
        ],
    },
    {
        company: "NyneOS Technologies Pvt. Ltd.",
        role: "Engineer Intern",
        duration: "March 2026 – Present",
        bullets: [
            "Engineered 5+ backend services using Go (Golang) and responsive UI components using React.js.",
            "Integrated Supabase for database management, authentication, and backend operations.",
            "Architected scalable file storage solutions using AWS S3 for secure media management.",
            "Collaborated with QA teams to resolve 20+ bugs and improve application stability.",
            "Collaborated with 3+ clients’ teams to gather requirements and deliver tailored software solutions.",
            "Utilized GitHub and CI/CD pipelines for version control and deployments."
        ],
    },
    
];

export const education = {
    university: "Bennett University, Greater Noida",
    degree: "B.Tech in Computer Science",
    year: "(2027)",
    gpa: "8.20 (current)",
};

export const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Stack", href: "#stack" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
];

export const contactText = `I'm currently looking for internship and full-time opportunities where I can contribute as a Full Stack Developer and grow by working on real-world products. If you're looking for someone who can build complete applications with clean code, strong logic, and scalable architecture — let's connect.`;
