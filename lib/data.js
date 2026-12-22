export const personalInfo = {
    name: "Chaitanya Raj",
    title: "Full Stack AI Software Engineer",
    subtitle: "GoLang • PERN • AI/ML",
    email: "chaitanya21.raj@gmail.com",
    phone: "6206116770",
    github: "chaitanraj",
    linkedin: "Chaitanya Raj",
    location: "Greater Noida, India",
    resumeUrl: "/Chaitanya_Raj_SWE.pdf",
};

export const terminalLines = [
    "> Hello, I'm Chaitanya Raj",
    "> Full Stack AI Software Engineer",
    "> Building scalable MERN/PERN apps + AI systems",
    "> Deploying Dockerized services & low-latency APIs (<1s)",
    "> Scroll to explore my work...",
];

export const aboutText = `Full-Stack AI Engineer with more than a year of experience shipping fast, reliable products in production. Go (Golang) is now the main backend language, alongside React.js, Next.js, Node.js, and PostgreSQL, with hands-on work in LLMs and RAG to build smarter products.

Focused on scalable backends, event-driven systems, and clean interfaces, owning features end to end from requirement gathering to delivery. Experience includes Go services and CRM modules for client teams, a webhook delivery platform on Redis Streams, and AI-powered finance analytics with anomaly detection.`;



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
            "Architected a full-stack AI finance platform featuring automated expense tracking, predictive spending analytics, and anomaly detection with ≈90% categorization accuracy.",
            "Optimized forecasting and categorization models, processing 1,000+ records per user with <1s inference latency.",
            "Designed a LangChain-powered RAG chatbot using ChromaDB for semantic Q&A with grounded responses.",
            "Automated document ingestion with PDF parsing, chunking, and HuggingFace embeddings to enable scalable vector search and retrieval.",
            "Containerized ML services using Docker and Docker Compose, reducing environment setup time from hours to under 10 minutes and improving deployment consistency.",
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
            "Built an event-driven webhook delivery platform in Go (Golang) using REST APIs, PostgreSQL, and Redis Streams to accept, queue, and deliver events asynchronously.",
            "Applied the transactional outbox pattern in PostgreSQL to prevent event loss between database and queue.",
            "Coordinated 10 concurrent goroutines with Redis consumer groups, reclaiming stalled jobs after 60 seconds.",
            "Engineered at-least-once delivery with exponential backoff, jitter, and a dead letter queue after 5 attempts, delivering 51 of 51 test events at a 30% simulated failure rate.",
            "Secured webhooks with HMAC-SHA256 and shipped a Next.js dashboard for event monitoring and one-click replay.",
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
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Manifest V3", "Tailwind CSS"],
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
        company: "NyneOS Technologies Pvt. Ltd.",
        role: "Engineer Intern",
        duration: "March 2026 – Present",
        bullets: [
            "Developed Go (Golang) backend services and REST APIs for 5+ client teams, from requirement gathering to delivery.",
            "Programmed CRM modules, including rule-based incentive calculation for sales teams.",
            "Created a feedback analysis engine in Python and Flask with sentiment analysis, text-to-speech, and translation.",
            "Delivered responsive React.js interfaces integrated with Go services and REST APIs.",
            "Configured authentication, database management, and secure media storage using Supabase and AWS S3.",
            "Resolved 100+ bugs in collaboration with QA engineers, improving application stability before release."
        ],
    },
    {
        company: "SynDx Labs",
        role: "Co-Founder & Founding Engineer",
        duration: "March 2026 – Sep 2026",
        bullets: [
            "Co-founded a medical technology startup building software that turns raw EEG recordings into structured, clinically meaningful insights.",
            "Lead product direction and technical architecture across the platform, from EEG data ingestion to insight generation.",
            "Driving clinical validation and regulatory groundwork ahead of market launch, building for trust in healthcare from day one.",
            "Shaping the product vision around making brain data one of the most usable signals in medicine."
        ],
    },
    {
        company: "Ignou Tutor",
        role: "Node.js Developer Intern",
        duration: "Jan 2026 – March 2026",
        bullets: [
            "Transformed a site of under 10 pages into a full ed tech platform with a store, product pages, and user profiles using Node.js, TypeScript, and MySQL.",
            "Owned the complete user onboarding module, covering sign-up, login, and profile setup.",
            "Integrated Razorpay payments with webhooks for the online store.",
            "Launched revenue management and monetization features, along with supporting REST APIs.",
            "Implemented SEO and a sitemap of 8,000+ pages, with 7,300+ indexed and 68,000+ organic clicks in 3 months."
        ],
    },

];

export const education = {
    university: "Bennett University, Greater Noida",
    degree: "B.Tech in Computer Science",
    year: "(2027)",
    gpa: "8.40 (current)",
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

export const aboutParts = [
    {
        key: "syndx",
        side: "left",
        color: "pink",
        traceWidth: 4,
        titleSize: 22,
        icon: "rocket",
        tag: "Co-Founder",
        title: "SynDx Labs",
        line: "Co-founded and built a medical AI startup",
        detail:
            "We turn raw EEG recordings into structured insights for clinicians. As the Co Founder and founding engineer I designed the architecture, from data ingestion to the final report, and led product direction with my co-founders.",
        link: { label: "Visit syndxlabs.com", href: "https://syndxlabs.com" },
    },
    {
        key: "startups",
        side: "left",
        color: "orange",
        icon: "briefcase",
        tag: "Experience",
        title: "Shipped code for 3+ startups",
        line: "Fintech • EdTech • HealthTech",
        detail:
            "From financial apps to an EdTech product built from the ground up, I've owned features end to end: client calls, requirements, the backend, the interface and the fixes with QA.",
        link: { label: "See my experience", href: "#experience" },
    },
    {
        key: "work",
        side: "left",
        color: "purple",
        traceWidth: 2.5,
        icon: "handshake",
        tag: "How I work",
        title: "Close to the problem, end to end",
        line: "Clients • Specs • Code • QA",
        detail:
            "I like sitting in the client call, shaping the spec with the team, building it, and staying with QA until it's right. Small, steady releases over big rewrites.",
        link: { label: "Work with me", href: "#contact" },
    },
    {
        key: "back",
        side: "right",
        color: "orange",
        icon: "server",
        tag: "Backend",
        title: "Deep in backend-heavy systems",
        line: "Go • Flask • PostgreSQL • Redis",
        detail:
            "Most of my work lives in the backend: APIs, event-driven pipelines, queues and databases that keep running when things go wrong.",
        link: { label: "See my experience", href: "#experience" },
    },
    {
        key: "front",
        side: "right",
        color: "pink",
        icon: "layout",
        tag: "Design",
        title: "Interfaces people enjoy using",
        line: "React • Next.js • TypeScript",
        detail:
            "I care how things look and feel, not just how they work. This portfolio is where I experiment with interaction design.",
        link: { label: "See my projects", href: "#projects" },
    },
    {
        key: "ai",
        side: "right",
        color: "purple",
        icon: "cpu",
        tag: "AI",
        title: "LLMs, RAG and ML models",
        line: "Python • LangChain • scikit-learn ",
        detail:
            "I build with LLMs, RAG and classic ML, from categorising and forecasting data to RAG assistants that answer questions over it.",
        link: {
            label: "Open FinSight-AI",
            href: projects.find((project) => project.title === "FinSight-AI")?.live ?? "#",
        },
    },
];
