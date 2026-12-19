export const portfolioData = {
  hero: {
    name: "PRATIK KUMAR",
    title: "Computer Science & Artificial Intelligence",
    subtitle: "Software Development • AI/ML • Computer Vision • Full Stack",
    location: "Delhi NCR / Greater Noida, India",
    status: "STATUS: ACTIVE • MISSION READY",
    health: "100%",
    armor: "100%",
    cash: "$1,840,000",
    wantedStars: 5,
    radioStation: "RADIO LOS SANTOS // TECH WAVE FM",
    terminalIp: "192.168.4.28 // PORT 8080",
    bio: "Computer Science & Engineering (Artificial Intelligence) developer with proven engineering expertise in Deep Learning, Computer Vision pipelines, Full-Stack web architectures, and real-time distributed applications. Transforming complex computational problems into elegant digital realities."
  },

  evolutionEras: [
    {
      id: "gta1",
      title: "GTA 1",
      year: "1997",
      subtitle: "2D Top-Down Retro Grid",
      tag: "ARCADE ORIGIN",
      accent: "#22c55e",
      bgClass: "from-green-950/40 via-black to-black",
      desc: "Pixelated vector streets, top-down radar telemetry, high-score arcade scoreboards, and early computational foundations.",
      badge: "8-BIT COMPILER",
      skillsHighlight: ["C", "Logic Architecture", "Algorithms"]
    },
    {
      id: "gta2",
      title: "GTA 2",
      year: "1999",
      subtitle: "Futuristic Cyberpunk Neon",
      tag: "NEON URBAN HUD",
      accent: "#00F0FF",
      bgClass: "from-cyan-950/40 via-black to-black",
      desc: "High-contrast electroluminescent HUD, tech-faction respect meters, automated terminal outputs, and cyber-grid telemetry.",
      badge: "RESPECT SYSTEM",
      skillsHighlight: ["Data Structures", "OOP", "SDLC"]
    },
    {
      id: "gta3",
      title: "GTA III",
      year: "2001",
      subtitle: "3D Open-World Revolution",
      tag: "LIBERTY CITY 3D",
      accent: "#38bdf8",
      bgClass: "from-slate-900 via-gray-950 to-black",
      desc: "Industrial city atmosphere, early 3D radar wireframes, dynamic mission pagers, and real-time transit computing.",
      badge: "3D WORLD ENGINE",
      skillsHighlight: ["JavaScript", "HTML5/CSS3", "RESTful APIs"]
    },
    {
      id: "gtavice",
      title: "GTA Vice City",
      year: "2002",
      subtitle: "80s Neon Sunset & Synthwave",
      tag: "PALM DREAMS & SUNSET",
      accent: "#FF2A85",
      bgClass: "from-pink-950/40 via-purple-950/30 to-black",
      desc: "Hot magenta and cyan neon gradients, synthwave audio aesthetics, vibrant typography, and creative frontend expression.",
      badge: "SYNTH AUDIO LAB",
      skillsHighlight: ["Bootstrap 5", "Responsive UI", "Audio UI"]
    },
    {
      id: "gtasa",
      title: "GTA San Andreas",
      year: "2004",
      subtitle: "West Coast Turf & Character RPG",
      tag: "SAN ANDREAS RPG",
      accent: "#FF6B00",
      bgClass: "from-amber-950/40 via-orange-950/20 to-black",
      desc: "Orange haze sunset, territory progression, RPG player stat bars (Stamina, Respect, Muscle), and full-scale mission maps.",
      badge: "OPEN WORLD PROGRESSION",
      skillsHighlight: ["Python", "OpenCV", "MongoDB", "Node.js"]
    },
    {
      id: "gta4",
      title: "GTA IV",
      year: "2008",
      subtitle: "Dark Urban Realism & Precision",
      tag: "METROPOLITAN PRECISION",
      accent: "#94a3b8",
      bgClass: "from-slate-950 via-zinc-950 to-black",
      desc: "High-contrast dark slate realism, physics telemetry, analytical data logs, and enterprise-grade software workflows.",
      badge: "REALISTIC ANALYTICS",
      skillsHighlight: ["Pandas", "NumPy", "EDA", "SQL"]
    },
    {
      id: "gta5",
      title: "GTA V",
      year: "2013+",
      subtitle: "Modern Ultra HUD & AI Integration",
      tag: "LOS SANTOS 4K AI",
      accent: "#FDB813",
      bgClass: "from-amber-950/30 via-yellow-950/20 to-black",
      desc: "Next-gen glassmorphic HUD, interactive smartphone modals, character wheel abilities, and cutting-edge Gemini Vision AI.",
      badge: "AI VISION ENGINE",
      skillsHighlight: ["Google Gemini Vision AI", "YOLOv8", "Deep Learning", "GCP"]
    }
  ],

  missions: [
    {
      id: "mission-01",
      number: "MISSION 01",
      title: "KHATASETU",
      tagline: "AI Ledger Intelligence for Kirana Shops",
      era: "GTA V LIVE OPS",
      eraBadge: "SHIPPED & LIVE",
      status: "MISSION COMPLETE",
      reward: "$500,000 • 10,000 RP",
      location: "Indian Kirana Grid / Cloud Ledger HQ",
      difficulty: "MASTER",
      brief: "Ship a live digital ledger for Indian kirana shopkeepers: photograph a handwritten paper khata page and Gemini Vision OCR extracts the ledger entries into a searchable digital ledger, with customer balances, transactions, and WhatsApp reminders.",
      technologies: [
        "Flutter",
        "FastAPI",
        "PostgreSQL",
        "Google Gemini Vision AI",
        "Render",
        "Neon"
      ],
      keyFeatures: [
        "Gemini Vision OCR reads handwritten khata photos and extracts ledger entries in ~20 seconds — cut from 5+ minutes with a background worker and a lite-first model cascade.",
        "JWT/bcrypt authentication with sessions that stay logged in across app restarts; customer balances, transactions, and WhatsApp reminders.",
        "Flutter app + FastAPI backend + Neon Postgres, deployed live with GitHub Actions Android APK builds — $0 running cost.",
        "Fuzzy name matching with a human review step before entries are saved, so a misread name never corrupts the ledger."
      ],
      github: "https://github.com/pratikeyyy/khatasetu",
      liveDemo: "https://pratikeyyy.github.io/khatasetu/",
      extraLinks: [
        { label: "BACKEND API", url: "https://khatasetu.onrender.com/" },
        { label: "ANDROID APK", url: "https://github.com/pratikeyyy/khatasetu/releases/download/v1.0.0/app-release.apk" }
      ],
      metrics: {
        ocr: "~20s OCR",
        auth: "JWT / bcrypt",
        platform: "Render + Neon",
        cost: "$0 / month"
      }
    },
    {
      id: "mission-02",
      number: "MISSION 02",
      title: "SAUDA",
      tagline: "AI Shopping Agent — AgentX",
      era: "GTA V AI AGENT",
      eraBadge: "AI SHOPPING AGENT",
      status: "MISSION COMPLETE",
      reward: "$450,000 • 9,000 RP",
      location: "Los Santos Commerce / AgentX HQ",
      difficulty: "MASTER",
      brief: "An AI shopping agent that turns an incomplete request into a ranked recommendation: it parses what the user wants, infers preferences, discovers and ranks products, and recommends the top 3 with reasons. Built for Techfest IIT Bombay AgentX; measured eval beats the baseline 2.02x with 100% accuracy on 300 requests.",
      technologies: [
        "Python",
        "FastAPI",
        "Render"
      ],
      keyFeatures: [
        "Parses an incomplete shopping request ('mom ke liye gift 2000 ke andar'), infers preferences, and discovers + ranks products.",
        "Transparent ranking with reasons — recommends the top 3 products and explains why each one fits.",
        "Measured eval: 300 requests, score 40.32 vs baseline 20.0 (2.02x), accuracy 1.000, 0 wrong commits; 22/22 tests pass.",
        "Live FastAPI service on Render with a working demo UI."
      ],
      github: "https://github.com/pratikeyyy/agentx-agentic-commerce",
      liveDemo: "https://sauda-agentx.onrender.com",
      metrics: {
        eval: "2.02x baseline",
        accuracy: "100% (300 req)",
        tests: "22/22 pass",
        platform: "Render"
      }
    },
    {
      id: "mission-03",
      number: "MISSION 03",
      title: "DELHI BUS TRACKER PRO",
      tagline: "Delhi Transit Map & Route Search",
      era: "GTA SAN ANDREAS RADAR",
      eraBadge: "FULL STACK TRANSIT",
      status: "MISSION COMPLETE",
      reward: "$400,000 • 8,000 RP",
      location: "National Capital Region / Delhi Transit Grid",
      difficulty: "MASTER",
      brief: "A full-stack Delhi bus tracker with route search, an interactive map, and a Node.js backend. Live positions are simulated demo data (hardcoded buses), not real GPS — the site says so honestly.",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Node.js",
        "Express"
      ],
      keyFeatures: [
        "Interactive map with route search across Delhi bus routes, stops, and timetables.",
        "Node.js + Express backend serving the transit data, with a Render deploy config.",
        "Live positions shown are simulated demo data (hardcoded buses) — clearly labelled on the site, not real GPS.",
        "Deployed live on GitHub Pages with a clean, responsive mobile layout."
      ],
      github: "https://github.com/pratikeyyy/delhi-bus-tracker-pro",
      liveDemo: "https://pratikeyyy.github.io/delhi-bus-tracker-pro/",
      metrics: {
        data: "Simulated demo",
        backend: "Node.js Express",
        deploy: "GitHub Pages",
        ui: "HTML5/CSS3/JS"
      }
    },
    {
      id: "mission-04",
      number: "MISSION 04",
      title: "REAL-TIME OBJECT DETECTOR",
      tagline: "Pretrained YOLOv8n Detection Demo",
      era: "GTA IV COMPUTER VISION",
      eraBadge: "VISION DEMO",
      status: "MISSION COMPLETE",
      reward: "$300,000 • 6,500 RP",
      location: "Liberty City Security Terminal",
      difficulty: "EXPERT",
      brief: "A live web demo of pretrained YOLOv8n object detection: upload an image or a short video clip and get annotated detections with confidence scores. Pretrained on COCO (80 classes) — no custom helmet/PPE training, no custom dataset.",
      technologies: [
        "Python",
        "YOLOv8",
        "Gradio",
        "OpenCV",
        "Render"
      ],
      keyFeatures: [
        "Upload an image and get annotated detections with bounding boxes, labels, and confidence scores (YOLOv8n, COCO 80 classes).",
        "Short-video upload: sampled frames are annotated into a detection video.",
        "Adjustable confidence threshold (default 0.3) with a live Gradio demo running on CPU on Render.",
        "Pretrained demo only — no custom helmet/PPE training and no helmet dataset; the demo is honest about what the model does."
      ],
      github: "https://github.com/pratikeyyy/Real-Time-Object-Detector",
      liveDemo: "https://realtime-object-detector.onrender.com",
      metrics: {
        model: "YOLOv8n (COCO)",
        mode: "Pretrained demo",
        platform: "Render (CPU)",
        ui: "Gradio"
      }
    },,
    {
      id: "mission-05",
      number: "MISSION 05",
      title: "EDGEFORGE",
      tagline: "ONNX Compression & Benchmark Tool",
      era: "GTA V AI RESEARCH",
      eraBadge: "EDGE AI RESEARCH",
      status: "MISSION COMPLETE",
      reward: "$350,000 • 8,000 RP",
      location: "Edge Device Lab / ONNX Runtime",
      difficulty: "MASTER",
      brief: "Which AI model fits on your device? EdgeForge benchmarks ONNX classifiers on your hardware and selects the smallest, fastest or most accurate model that meets your limits — with measured accuracy, size and latency for every precision/pruning variant.",
      technologies: [
        "Python",
        "PyTorch",
        "ONNX Runtime",
        "INT8 Quantization"
      ],
      keyFeatures: [
        "Measured on 153 ant/bee photos: ResNet-18 static INT8 kept 147 correct answers and cut median CPU latency from 15.16 to 4.11 ms.",
        "Same INT8 on MobileNetV3-Small dropped from 144 to 73 correct — compression can silently flip model decisions; linear-only quantization recovered the original count.",
        "Live dashboard compares 11 model variants under an accuracy budget, with an error explorer showing every changed prediction.",
        "Working paper, GPU replication notebook and recorded experiment data are in the repo — every number is measured, none invented."
      ],
      github: "https://github.com/pratikeyyy/EdgeForge",
      liveDemo: "https://pratikeyyy.github.io/EdgeForge/",
      extraLinks: [
        { label: "WORKING PAPER", url: "https://github.com/pratikeyyy/EdgeForge/blob/main/research/EdgeForge-Study.pdf" },
        { label: "VISION STUDY", url: "https://pratikeyyy.github.io/EdgeForge/vision.html" }
      ],
      metrics: {
        resnet: "147/153 INT8",
        latency: "15.16 → 4.11 ms",
        variants: "11 models",
        runtime: "ONNX Runtime"
      }
    }
  ],

  playerAbilities: {
    "Programming": [
      { name: "Python", level: "Expert", desc: "AI pipelines, OpenCV, ML modeling, Backend scripts" },
      { name: "JavaScript", level: "Advanced", desc: "Async event loops, DOM, Node.js, WebSockets" },
      { name: "C", level: "Core", desc: "Low-level memory management, algorithmic efficiency" },
      { name: "HTML5", level: "Master", desc: "Semantic markup, Canvas API, Web Audio, Accessibility" },
      { name: "CSS3", level: "Master", desc: "Modern Flexbox, Grid, Animations, Tailwind architectures" }
    ],
    "Frontend": [
      { name: "React", level: "Advanced", desc: "Component-based UI, hooks, state management" },
      { name: "Flutter", level: "Advanced", desc: "Cross-platform mobile apps, state management, Material UI" },
      { name: "Bootstrap 5", level: "Advanced", desc: "Component architecture, utilities, responsive grid" },
      { name: "Responsive Web Design", level: "Master", desc: "Mobile-first layouts, fluid typography, breakpoint systems" },
      { name: "Gradio", level: "Expert", desc: "Rapid AI web demos, interactive model inference interfaces" }
    ],
    "Backend": [
      { name: "FastAPI", level: "Expert", desc: "Python REST APIs, JWT auth, background tasks, SQLAlchemy" },
      { name: "Node.js", level: "Advanced", desc: "Event-driven runtime, microservices, stream processing" },
      { name: "Express.js", level: "Advanced", desc: "RESTful endpoints, middleware chains, authentication" }
    ],
    "AI / ML": [
      { name: "Deep Learning", level: "Advanced", desc: "Neural networks, convolutional architectures, embeddings" },
      { name: "Google Gemini Vision AI", level: "Expert", desc: "Multimodal visual reasoning, structured prompt engineering" },
      { name: "YOLOv8", level: "Expert", desc: "Real-time bounding-box detection, custom model training" },
      { name: "ByteTrack", level: "Advanced", desc: "Multi-object association, trajectory tracking" },
      { name: "Pandas", level: "Expert", desc: "Dataframe manipulation, data wrangling, aggregation" },
      { name: "NumPy", level: "Expert", desc: "Vectorized computations, multi-dimensional matrix operations" },
      { name: "Matplotlib", level: "Advanced", desc: "Statistical visualization, distribution plots" },
      { name: "Machine Learning", level: "Advanced", desc: "Supervised/unsupervised algorithms, evaluation metrics" }
    ],
    "Computer Vision": [
      { name: "OpenCV", level: "Expert", desc: "Image processing, video pipelines, matrix transformations, feature extraction" }
    ],
    "Databases": [
      { name: "PostgreSQL", level: "Advanced", desc: "Relational schema design, Neon Postgres, connection pooling" },
      { name: "MongoDB", level: "Advanced", desc: "NoSQL document stores, aggregation pipelines, schema indexing" },
      { name: "SQL", level: "Advanced", desc: "Relational queries, joins, table normalization, transactions" }
    ],
    "Developer Tools": [
      { name: "Git", level: "Advanced", desc: "Version control, branch management, merge conflict resolution" },
      { name: "GitHub", level: "Advanced", desc: "CI/CD actions, collaboration, open-source workflow" },
      { name: "Jupyter Notebook", level: "Expert", desc: "Interactive data science, rapid model experimentation" },
      { name: "Linux", level: "Advanced", desc: "Bash scripting, system administration, process management" }
    ],
    "Cloud": [
      { name: "Google Cloud Platform", level: "Intermediate", desc: "Vertex AI, Cloud Run, compute instances" },
      { name: "Hugging Face Spaces", level: "Expert", desc: "AI model deployment, Gradio hosting, Docker spaces" },
      { name: "AWS", level: "Intermediate", desc: "EC2 instances, S3 storage buckets, cloud compute" }
    ],
    "Core CS": [
      { name: "Data Structures & Algorithms", level: "Expert", desc: "Trees, graphs, dynamic programming, sorting optimization" },
      { name: "Object-Oriented Programming", level: "Master", desc: "Encapsulation, inheritance, polymorphism, design patterns" },
      { name: "Problem Solving", level: "Master", desc: "Analytical breakdown of complex engineering requirements" },
      { name: "SDLC", level: "Advanced", desc: "Agile methodologies, CI/CD deployment, code reviews" },
      { name: "RESTful APIs", level: "Master", desc: "HTTP methods, status codes, JSON payload contracts" },
      { name: "Database Management", level: "Advanced", desc: "ACID compliance, relational integrity, query optimization" }
    ]
  },

  techWantedLevel: [
    {
      stars: 1,
      name: "PROBLEM SOLVING",
      tagline: "Algorithmic Precision & Critical Logic",
      desc: "Demonstrated capacity to deconstruct high-complexity computational challenges into modular, mathematically sound solutions."
    },
    {
      stars: 2,
      name: "SOFTWARE DEVELOPMENT",
      tagline: "Production-Grade Code & System Design",
      desc: "Writing clean, maintainable, object-oriented code following industry standard SDLC best practices."
    },
    {
      stars: 3,
      name: "WEB DEVELOPMENT",
      tagline: "Full-Stack Web & Real-Time Sync",
      desc: "Engineering scalable web platforms with Node.js, Express, WebSockets, MongoDB, and modern responsive frontends."
    },
    {
      stars: 4,
      name: "COMPUTER VISION",
      tagline: "Real-Time Object Tracking & OpenCV",
      desc: "Deploying high-fps YOLOv8 and ByteTrack computer vision pipelines capable of real-time multi-object tracking."
    },
    {
      stars: 5,
      name: "AI / MACHINE LEARNING",
      tagline: "Multimodal Gemini Vision & Deep Learning",
      desc: "Mastery of cutting-edge multimodal AI models, Generative AI APIs, neural networks, and scalable data science workflows."
    }
  ],

  experience: [
    {
      id: "exp-01",
      role: "Frontend Development Intern",
      company: "Cognifyz Technologies",
      period: "Internship Term",
      type: "COMPLETED MISSION 01",
      location: "Remote / Tech HQ",
      era: "GTA IV URBAN PRECISION",
      badge: "MISSION PASSED",
      description: "Spearheaded frontend architecture enhancements and user interface engineering for core web products.",
      responsibilities: [
        "Engineered and optimized highly responsive, interactive web interfaces utilizing modern JavaScript, HTML5, and CSS3.",
        "Constructed modular, reusable UI components that enhanced development velocity and maintained cohesive design consistency.",
        "Diagnosed frontend bottlenecks, optimized rendering performance, and resolved cross-browser compatibility discrepancies.",
        "Collaborated closely with engineering leads to transform functional wireframes into accessible, high-performance web applications."
      ],
      skillsUsed: ["JavaScript", "HTML5", "CSS3", "Responsive UI", "Component Architecture"]
    },
    {
      id: "exp-02",
      role: "Data Analytics Intern",
      company: "Bluestock",
      period: "Internship Term",
      type: "COMPLETED MISSION 02",
      location: "Remote / Analytics Ops",
      era: "GTA SAN ANDREAS DATA INTEL",
      badge: "MISSION PASSED",
      description: "Led exploratory data science initiatives and automated analytics reporting pipelines on large-scale datasets.",
      responsibilities: [
        "Conducted in-depth Exploratory Data Analysis (EDA), data wrangling, and statistical validation pipelines utilizing Python, Pandas, and NumPy.",
        "Architected visual data dashboards with Matplotlib and data aggregation tools to surface critical operational metrics.",
        "Performed data cleaning and anomaly detection on raw datasets, enhancing data pipeline reliability and consistency.",
        "Prepared analytical reports and strategic presentations communicating quantitative data patterns to engineering stakeholders."
      ],
      skillsUsed: ["Python", "Pandas", "NumPy", "Matplotlib", "EDA", "Statistical Modeling"]
    }
  ],

  achievements: [
    {
      id: "cert-01",
      title: "Oracle Cloud Infrastructure — Generative AI Professional (2025)",
      issuer: "Oracle Cloud Infrastructure",
      year: "2025",
      badgeType: "PLATINUM TROPHY",
      icon: "Sparkles",
      color: "#FDB813",
      desc: "Advanced professional certification validating expertise in Large Language Models (LLMs), Generative AI architecture, prompt engineering, vector databases, and OCI GenAI cloud services."
    },
    {
      id: "cert-02",
      title: "Oracle Cloud Infrastructure — AI Foundations Associate (2025)",
      issuer: "Oracle Cloud Infrastructure",
      year: "2025",
      badgeType: "GOLD TROPHY",
      icon: "Brain",
      color: "#00F0FF",
      desc: "Foundational mastery of Machine Learning algorithms, Deep Learning frameworks, Computer Vision fundamentals, and cloud AI infrastructure on OCI."
    },
    {
      id: "cert-03",
      title: "IBM — Data Analysis with Python",
      issuer: "IBM",
      year: "Certified",
      badgeType: "SILVER TROPHY",
      icon: "BarChart3",
      color: "#22c55e",
      desc: "Demonstrated proficiency in statistical modeling, data wrangling, Pandas dataframes, NumPy arrays, Scikit-learn modeling, and data visualization pipelines."
    },
    {
      id: "cert-04",
      title: "CodeChef — Data Structures & Algorithms",
      issuer: "CodeChef",
      year: "Certified",
      badgeType: "MASTER TROPHY",
      icon: "Code2",
      color: "#FF2A85",
      desc: "Rigorous certification covering algorithmic problem solving, time/space complexity optimization, dynamic programming, graph theory, and core computer science fundamentals."
    }
  ],

  education: {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering (Artificial Intelligence)",
    institution: "ABES Institute of Technology (ABESIT), AKTU",
    period: "Aug 2024 – Apr 2028",
    cgpa: "7.49",
    status: "IN PROGRESS • 4-YEAR AI HONORS DEGREE",
    location: "Ghaziabad / Greater Noida, UP, India",
    milestones: [
      {
        year: "YEAR 1 (2024-2025)",
        title: "CS Foundations & AI Fundamentals",
        desc: "Core C programming, Object-Oriented Principles, discrete mathematics, Python data modeling, and early AI algorithm exploration."
      },
      {
        year: "YEAR 2 (2025-2026)",
        title: "Deep Learning & Full Stack Architecture",
        desc: "Advanced Data Structures & Algorithms, Computer Vision (YOLOv8 & OpenCV), Generative AI (Gemini Vision), WebSocket architectures, and Node.js microservices."
      },
      {
        year: "YEAR 3 (2026-2027)",
        title: "Autonomous Systems & Cloud AI",
        desc: "Distributed computing, cloud infrastructure (OCI/GCP), edge vision inference, and advanced neural architecture exploration."
      },
      {
        year: "YEAR 4 (2027-2028)",
        title: "Capstone Engineering & AI Leadership",
        desc: "Major AI engineering capstone deployment, enterprise software scaling, and graduation with B.Tech CSE (Artificial Intelligence)."
      }
    ]
  },

  safehouse: {
    title: "SAFEHOUSE // CONTACT PLAYER",
    location: "PRATIK KUMAR DIGITAL SAFEHOUSE • DELAYS: ZERO",
    tagline: "Mission Dispatch & Direct Encrypted Communication",
    email: "pratik.x.kumar@gmail.com",
    emailLink: "mailto:pratik.x.kumar@gmail.com",
    github: "https://github.com/pratikeyyy",
    linkedin: "https://www.linkedin.com/in/pratik-kumar0610/",
    status: "ONLINE & OPEN FOR OPPORTUNITIES",
    coordinates: "28.6280° N, 77.3649° E // NCR DISTRICT",
    missionPassedMessage: "MISSION ACCOMPLISHED — PRATIK KUMAR READY FOR DEPLOYMENT"
  }
};
