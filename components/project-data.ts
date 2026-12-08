export const filters = [
  { value: "all", label: "All projects" },
  { value: "ai", label: "AI / ML" },
  { value: "data", label: "Data & databases" },
  { value: "software", label: "Software" },
] as const;

export const projects = [
  {
    category: "ai",
    mark: "RAG",
    kicker: "AI & NLP",
    title: "Multilingual RAG QA App",
    description:
      "Retrieval-augmented question answering with semantic vector retrieval and multilingual input.",
    stack: "Streamlit · LangChain · FAISS · Gemini",
  },
  {
    category: "software",
    mark: "API",
    kicker: "Fintech / Backend",
    title: "Recurring Donation System",
    description:
      "bKash tokenized payment integration with donation records, agreement handling and recurring payment workflows.",
    stack: "FastAPI · PostgreSQL · bKash API",
  },
  {
    category: "data",
    mark: "SQL",
    kicker: "Analytics / Databases",
    title: "Customer Behavior & Inventory Analysis",
    description:
      "SQL-driven analytical exploration of customer patterns and inventory using relational data and window functions.",
    stack: "PostgreSQL · SQL",
  },
  {
    category: "data",
    mark: "ERD",
    kicker: "Data architecture",
    title: "E-commerce ER Design",
    description:
      "Relational schema and DDL implementation featuring triggers, indexing, and data integrity.",
    stack: "PostgreSQL · ERD · DDL",
  },
  {
    category: "software",
    mark: "BOT",
    kicker: "Automation",
    title: "Push SMS Service Telebot",
    description:
      "Internal operational workflow automation with optimized database queries and Telegram integration.",
    stack: "Python · Flask · MySQL · Telethon",
  },
  {
    category: "software",
    mark: "API",
    kicker: "Service operations",
    title: "SMS StatusHub",
    description:
      "Software for monitoring SMS service status through API-integrated operational workflows.",
    stack: "Python · Flask · MySQL · REST",
  },
  {
    category: "ai",
    mark: "ML",
    kicker: "Applied machine learning",
    title: "Electronics Recommendation System",
    description:
      "AI training project exploring product recommendation for consumer electronics.",
    stack: "Machine learning · Python",
  },
  {
    category: "ai",
    mark: "CV",
    kicker: "Computer vision",
    title: "Cattle Weight Estimation",
    description:
      "AI training work investigating image-based cattle weight estimation.",
    stack: "Image processing · ML",
  },
  {
    category: "data",
    mark: "DB",
    kicker: "Database applications",
    title: "Formula 1 Championship",
    description:
      "Relational database application for championship information.",
    stack: "Oracle APEX · PL/SQL · Data Modeler",
  },
  {
    category: "software",
    mark: "WEB",
    kicker: "Web application",
    title: "Formula 1 Car Racing",
    description: "Django-based web project for Formula 1 racing.",
    stack: "Django · JavaScript · MySQL",
  },
  {
    category: "software",
    mark: "WEB",
    kicker: "Web application",
    title: "Online News Portal",
    description: "Web-based news publishing project.",
    stack: "PHP · MySQL · JavaScript",
  },
  {
    category: "software",
    mark: "WEB",
    kicker: "Web application",
    title: "Good Game Shop",
    description: "Database-backed shopping application.",
    stack: "Django · PL/SQL",
  },
  {
    category: "software",
    mark: "API",
    kicker: "Web application",
    title: "Crack the Shop",
    description: "REST-based web application developed with Django.",
    stack: "Django · SQLite · REST",
  },
  {
    category: "software",
    mark: "JAVA",
    kicker: "Java / systems",
    title: "Automated Teller Machine",
    description:
      "Java implementation using socket programming and file-based data.",
    stack: "Java · Sockets · Interfaces",
  },
] as const;
