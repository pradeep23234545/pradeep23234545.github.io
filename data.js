// ---------------------------------------------------------------
// Edit your portfolio content here. No build step needed.
// ---------------------------------------------------------------

const PROJECTS = [
  {
    slug: "tern",
    title: "Tern",
    subtitle: "Self-hosted private search engine",
    category: ["Privacy", "DevOps"],
    tech: ["SearXNG", "Docker Compose", "Valkey", "Caddy", "Jinja2", "JavaScript"],
    github: "https://github.com/pradeep23234545/tern-search",
    demo: null,
    summary: "A self-hosted metasearch engine built on SearXNG with a custom, Chrome-inspired interface. Searches go through a server you control and pull results from Brave, Google, DuckDuckGo, Wikipedia and more.",
    points: [
      "Categories for web, images, videos, news, maps, music, IT, science and files, plus JSON, CSV and RSS output.",
      "Light, dark and OLED themes, keyboard navigation, autocomplete, language/time filters and pagination.",
      "Image proxy, no-referrer policy, locally served assets and no ads or analytics in the interface.",
      "Deployed with Docker Compose on Ubuntu (WSL2), Valkey for caching and bot protection, optional Caddy for HTTPS."
    ],
    note: "Reduces browser-level profiling. It is not full anonymity: upstream engines still see the queries and the server's IP."
  },
  {
    slug: "research-agent",
    title: "AI Research Agent",
    subtitle: "ReAct agent that researches the live web",
    category: ["AI"],
    tech: ["Python", "Groq API", "DuckDuckGo", "Rich", "pytest", "Ruff", "GitHub Actions"],
    github: "https://github.com/pradeep23234545/AI-Research-Agent",
    demo: null,
    summary: "A command-line research assistant that reasons and acts in a loop: it searches the web from several angles, de-duplicates sources and writes a Markdown report with numbered citations.",
    points: [
      "Multi-step ReAct loop with repeated-query detection, using a Groq LLM for reasoning and DuckDuckGo for search.",
      "Source collection and de-duplication before synthesis, with inline citations and a linked Sources section.",
      "Configurable model, search steps and result counts; reports can be saved as Markdown.",
      "pytest suite with fake LLM/search backends, Ruff linting and GitHub Actions CI."
    ]
  },
  {
    slug: "gmail-classifier",
    title: "AI Gmail Classifier",
    subtitle: "Email filtering and prioritisation agent",
    category: ["AI", "Data"],
    tech: ["Python", "scikit-learn", "TF-IDF", "Gmail API", "OAuth"],
    github: "https://github.com/pradeep23234545/AI_Based_GMAIL_Classifier",
    demo: null,
    summary: "A background agent that sorts new Gmail messages into six categories, explains each decision and assigns a priority, then optionally applies labels on a schedule.",
    points: [
      "Categories: Primary, Social, Promotions, Spam, Finance/Bills and Job/Academic.",
      "Rule-based layer plus ML: compares Naive Bayes, Linear SVM and Decision Tree on TF-IDF features and picks by macro-F1.",
      "Human-readable explanations and Low/Medium/High/Critical priority scoring.",
      "Feedback-and-retrain loop. Starts in dry-run mode and only asks for gmail.modify, never send or delete."
    ]
  },
  {
    slug: "steam",
    title: "Steam Game Discovery",
    subtitle: "Recommendation and analytics dashboard",
    category: ["Data"],
    tech: ["Python", "Streamlit", "Pandas", "Plotly", "scikit-learn (PCA)"],
    github: "https://github.com/pradeep23234545/Steam-Game-Discovery-System",
    demo: null,
    summary: "An interactive Streamlit dashboard to explore, compare and get recommendations for Steam games.",
    points: [
      "Filters by genre, play style, price, positive ratings and free-to-play status.",
      "Recommendations scored on genre overlap, ratings and price similarity; trending titles and hidden gems.",
      "Game DNA radar charts and a 2-D similarity map built with Principal Component Analysis.",
      "Charts for price distribution, ratings and price versus popularity."
    ]
  },
  {
    slug: "resume-to-portfolio",
    title: "Resume-to-Portfolio",
    subtitle: "AI portfolio generator",
    category: ["AI", "Web"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase", "Gemini", "Vercel"],
    github: "https://github.com/pradeep23234545/portfolio-from-resume",
    demo: "https://portfolio-from-resume-two.vercel.app",
    summary: "A full-stack web app that turns a resume PDF, a LinkedIn export and public GitHub data into an editable, publishable portfolio.",
    points: [
      "Gemini drafts the About text, headlines, project descriptions, SEO copy and grouped skills.",
      "Live editor for profile, projects, education, experience, skills and links.",
      "Modern, Minimal and Creative templates with colour and font options; drafts, preview and publish.",
      "Email/password auth with optional GitHub OAuth, backed by Supabase/PostgreSQL."
    ]
  },
  {
    slug: "zaika-loft",
    title: "The Zaika Loft",
    subtitle: "Restaurant website concept",
    category: ["Web"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/pradeep23234545/restaurant-ecommerce-platform",
    demo: "https://pradeep23234545.github.io/restaurant-ecommerce-platform/",
    summary: "A responsive single-page restaurant site with a categorised menu, a working cart and a checkout flow.",
    points: [
      "Breakfast, Lunch, Dinner, Desserts, Beverages and Chef's Specials menus.",
      "Add items, change quantities and see subtotals and a running total.",
      "Cash on Delivery and a UPI-style checkout form with validation.",
      "Front-end demo only: no backend or real payments."
    ]
  }
];

// Timeline: education and activities
const JOURNEY = [
  { when: "Jul 2024 – Jul 2028 (expected)", title: "B.Tech, Computer Science and Business Systems",
    where: "Ramrao Adik Institute of Technology, DY Patil University, Navi Mumbai",
    text: "Coursework includes Object-Oriented Programming, Computer Networks, Software Engineering and Strategic Management.", type: "edu" },
  { when: "Jul – Sep 2026", title: "NPTEL Soft Skill Development (Elite)",
    where: "IIT Kharagpur · NPTEL", text: "8-week course, consolidated score of 78%.", type: "learn" },
  { when: "Sep 2026", title: "Root Quest 2.0 Ethical Hacking Workshop",
    where: "IETE-RAIT, Dept. of Computer Science & Engineering", text: "Cybersecurity, ethical hacking techniques and responsible digital practices.", type: "learn" },
  { when: "Aug 2025", title: "Object-Oriented Programming Using Java",
    where: "Campus Credentials", text: "Two-day workshop, completed and passed.", type: "learn" },
  { when: "Oct 2024", title: "Open-source contributor, Hacktoberfest 2024",
    where: "Google Developer Groups (GDG)", text: "Contributed to public repositories and built collaborative Git and GitHub skills.", type: "work" },
  { when: "Mentorship", title: "Web3 Mentorship Program",
    where: "Launched Global × Kshitij", text: "Blockchain fundamentals and decentralised technologies. Certificate of Course Completion.", type: "work" },
  { when: "2023 – 2024", title: "Class XII (CBSE), PCM · 82%",
    where: "Kendriya Vidyalaya, Hisar Cantt, Haryana", type: "edu" },
  { when: "2021 – 2022", title: "Class X · 85%",
    where: "Kendriya Vidyalaya, Punjab Lines, Meerut Cantt", type: "edu" }
];

// Certificates. file: path under assets/certificates, or null if not uploaded.
const CERTS = [
  { title: "Microsoft Azure Essentials Professional Certificate", issuer: "Microsoft & LinkedIn Learning", date: "Sep 2026",
    cat: "Cloud", skills: ["Microsoft Azure", "Cloud Computing"], file: "azure-essentials.pdf" },
  { title: "SQL and Relational Databases 101 (DB0101EN)", issuer: "IBM Skills Network · Cognitive Class", date: "Nov 2026",
    cat: "Data", skills: ["SQL", "Relational Databases"], file: "ibm-sql-db0101en.pdf",
    verify: "https://courses.cognitiveclass.ai/certificates/d7887b31f6114c3890d5e06d1169f014" },
  { title: "Building Generative AI Apps to Talk to Your Data", issuer: "Snowflake × GeeksforGeeks", date: null,
    cat: "AI", skills: ["Generative AI", "Data apps"], file: "generative-ai-apps.pdf" },
  { title: "Soft Skill Development (Elite, 78%)", issuer: "NPTEL · IIT Kharagpur", date: "Jul–Sep 2026",
    cat: "Professional", skills: ["Communication", "Soft skills"], file: "nptel-soft-skills.pdf" },
  { title: "Introduction to Data Analytics", issuer: "Simplilearn SkillUp", date: "Nov 2026",
    cat: "Data", skills: ["Data Analytics"], file: "intro-data-analytics.pdf" },
  { title: "Power BI for Beginners", issuer: "Simplilearn SkillUp (Microsoft course)", date: "Nov 2026",
    cat: "Data", skills: ["Power BI", "Dashboards"], file: "power-bi-beginners.pdf" },
  { title: "Learning Data Analytics: 1 Foundations", issuer: "LinkedIn Learning", date: "Nov 2026",
    cat: "Data", skills: ["Data Analytics"], file: "linkedin-data-analytics-foundations.pdf" },
  { title: "Introduction to Career Skills in Data Analytics", issuer: "LinkedIn Learning", date: "Nov 2026",
    cat: "Data", skills: ["Data Analytics", "Tech Career Skills"], file: "linkedin-career-skills-data-analytics.pdf" },
  { title: "Preparing to Get a Job in Data Analytics", issuer: "LinkedIn Learning", date: "Nov 2026",
    cat: "Data", skills: ["Interview Preparation", "Analytics"], file: "linkedin-job-data-analytics.pdf" },
  { title: "Mentorship Program on WEB3", issuer: "Launched Global", date: null,
    cat: "Web3", skills: ["Web3", "Blockchain"], file: "web3-mentorship.pdf" },
  { title: "Object-Oriented Programming Using Java", issuer: "Campus Credentials", date: "Aug 2025",
    cat: "Programming", skills: ["Java", "OOP"], file: "java-oop-workshop.pdf" },
  { title: "Root Quest 2.0 Ethical Hacking Workshop", issuer: "IETE-RAIT", date: "Sep 2026",
    cat: "Security", skills: ["Cybersecurity", "Ethical hacking"], file: "root-quest-ethical-hacking.pdf" },
  { title: "Digital Marketing Professional Certificate", issuer: "Unified Mentor", date: "Aug 2026",
    cat: "Professional", skills: ["Digital Marketing"], file: null },
  { title: "Arcade – GEAR Program", issuer: "Google Cloud", date: null,
    cat: "Cloud", skills: ["Google Cloud"], file: null },
  { title: "Google Developer Program – Premium Tier", issuer: "Google", date: null,
    cat: "Professional", skills: ["Google Developer"], file: null }
];
