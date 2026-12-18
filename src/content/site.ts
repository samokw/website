import type { SiteContent } from "./types";

export const site: SiteContent = {
  meta: {
    title: "sam's portfolio",
    description:
      "Samuel Okwusiuno, a software engineering graduate from the University of Guelph. Projects and notes on automation, infrastructure, and site reliability.",
  },
  name: "samuel okwusiuno",
  hero: {
    greeting: "hi, i'm sam",
    lines: [
      "previously worked on ai operations @ opendoor",
      "i’m into site reliability, cloud infrastructure, and chelsea fc.",
    ],
    portrait: {
      src: "/IMG_7316.jpeg",
      alt: "Sunset over water",
      width: 200,
      height: 200,
    },
  },
  currently: [
    {
      lead: "recent software engineering graduate from",
      org: "University of Guelph",
      orgUrl: "https://www.uoguelph.ca/",
      tail: ".",
    },
  ],
  previously: [],
  projects: [
    {
      name: "Housing Index",
      url: "https://metropolitan.foundre.app",
      sourceUrl: "https://github.com/samokw/metropolitan",
      summary: "A dashboard for comparing housing starts and labour market trends in Toronto and Hamilton.",
      technology: "Python, MariaDB, Spring Boot, React, TypeScript, Linux, Docker Compose",
      description: [
        "I built Python pipelines to load Statistics Canada data into MariaDB. The first version took over eight minutes to import 113,001 labour records.",
        "Batching the SQL writes brought database round trips down from 226,000 to 23. The same import then took about two seconds.",
        "I deployed the app to a Linux VPS with GitHub Actions, Docker Compose, and Caddy. I set up Prometheus, Grafana, alerts, and external health checks and measured 99.981% uptime over 30 days.",
      ],
    },
    {
      name: "MLH Production Engineering Hackathon",
      url: "https://github.com/samokw/PE-Hackathon-2026",
      summary: "At the April 2026 hackathon, I worked on how to tell when a URL shortener was failing and how to get it running again.",
      technology: "Python, Flask, PostgreSQL, Prometheus, Grafana, Loki, systemd",
      description: [
        "I added metrics for request volume, errors, and latency, then connected Grafana to Loki so I could inspect structured logs alongside those metrics.",
        "I automated deployments to a DigitalOcean virtual machine with GitHub Actions. Each deployment restarted the service through systemd.",
        "I wrote a runbook for outages and spikes in HTTP 5xx errors, including how to inspect service logs and check PostgreSQL health.",
      ],
    },
    {
      name: "Foundre Preview Environments",
      summary: "A prototype for giving reviewers a separate preview of each pull request.",
      technology: "Go, GitHub webhooks, Kubernetes",
      description: [
        "I built a Go service that listens for GitHub webhooks and generates three Kubernetes manifests for each preview. A Deployment defines what runs, a Service connects to it, and an Ingress routes web traffic to it.",
      ],
    },
    {
      name: "APEX – Accessibility Scanner with XRPL Escrow",
      url: "https://github.com/samokw/apex",
      summary:
        "Full-stack WCAG/AODA accessibility scanner with code-level fix suggestions and XRPL escrow payments.",
      technology:
        "Next.js, Prisma, SQLite, Playwright, axe-core, Docker, XRPL, Claude API",
      description: [
        "Built a full-stack accessibility scanning platform that automates 36+ WCAG and AODA compliance checks using Playwright and axe-core, with a scoring system to rate site accessibility.",
        "Containerized the scanning service with Docker and built a structured Claude API prompt pipeline to parse axe-core violation JSON, classify WCAG failure types, and return actionable code-level fixes ranked by severity.",
        "Added an XRPL escrow flow for scan payments, with automatic payout on success and refunds on timeout.",
        "Won 2nd place in the Ripple XRP Challenge and 3rd place in the BFN Venture Challenge at NSBE Hacks 2026, earning $1.5K+ in prizes.",
      ],
    },
    {
      name: "Student Web Project Gallery",
      url: "https://github.com/SammyMcNab/ClassFolio",
      summary:
        "Serverless platform where students upload and publish web projects to public links.",
      technology:
        "AWS Lambda, API Gateway, DynamoDB, S3, Python, React",
      description: [
        "Students upload a ZIP file through a presigned S3 link. Five Python Lambda functions handle authentication, project management, deployment, and analytics.",
        "I added input validation and status tracking so students could see whether a deployment failed during upload, processing, or publishing.",
      ],
    },
    {
      name: "FixtureShere",
      url: "https://github.com/samokw/Premier-League-Dashboard",
      summary:
        "Full-stack stats and visualizations for 20,000+ fixtures on AWS.",
      technology:
        "Spring Boot, ReactJS, SQL, Supabase, AWS EC2, S3, CloudFront, Route 53",
      image: "/prem.png",
      description: [
        "Engineered a full-stack solution using Spring Boot and ReactJS, enabling users to efficiently access and analyze statistics for 20,000+ fixtures through custom API endpoints and interactive data visualizations.",
        "Optimized content delivery speed by 20% through strategic deployment on AWS EC2 (backend) and S3 (frontend), while enhancing security with CloudFront caching and HTTPS integration.",
        "Developed a responsive, data-driven dashboard with React and Material UI, decreasing user search time for match data by 80%",
      ],
    },
    {
      name: "Alphanetic",
      url: "https://github.com/samokw/typeracer",
      summary: "Phonetic alphabet learning app from a competitive hackathon.",
      technology: "Python, ReactJS, Material UI",
      image: "/alpha.png",
      description: [
        "Developed a user-friendly educational app for phonetic alphabet translation, featuring real-time processing and personalized learning paths, securing Top 5 placement in the education section among 20+ teams in that category in a competitive hackathon.",
        "Engineered a highly responsive frontend using ReactJS and Material UI, resulting in a 0.5-second decrease in average task completion time and positive user feedback for intuitive design.",
      ],
    },
    {
      name: "Chess Web Application",
      url: "https://github.com/samokw/chess",
      summary: "Multiplayer chess variant with C core and Python server.",
      technology:
        "Python, C (SWIG), HTTPServer, JavaScript (Chessboard.js), Bootstrap, SQLite",
      image: "/chess.png",
      description: [
        "Developed a multiplayer chess variant application combining C-based game logic wrapped with SWIG and a Python HTTPServer backend, enabling real-time gameplay and player matchmaking.",
        "Engineered an interactive frontend using Chessboard.js and Bootstrap, delivering real-time board updates, move replays, and intuitive game analysis.",
        "Implemented robust C functions for move validation, rule enforcement, and time tracking, ensuring precise gameplay and optimal performance.",
        "Integrated AJAX polling and SQLite to achieve seamless data synchronization, reducing latency and enhancing multiplayer experience.",
      ],
    },
    {
      name: "Coronavirus Statistics Visualization",
      url: "https://github.com/samokw/PROJECTL02-CIS2250-2/tree/main/PROJECTL02-CIS2250-2/Prison",
      summary: "Cleaned and visualized Canadian COVID-19 and prison data.",
      technology: "Python, pandas, Matplotlib, Seaborn",
      image: "/covid.png",
      description: [
        "Enhanced data reliability by cleaning and refactoring over 3,000 lines of COVID-19 data from Statistics Canada, reducing inconsistencies by 95% and enabling more accurate trend analysis.",
        "Analyzed time-related and demographic trends, revealing a correlation between winter months and increased COVID-19 cases, particularly in areas with high prison populations.",
        "Adopted Agile methodologies to enhance project efficiency, resulting in 10% faster data updates and consistent delivery of Matplotlib and Seaborn-based coronavirus trend visualizations.",
      ],
    },
  ],
  writing: [],
  workExperience: [
    {
      title: "Operations Specialist",
      company: "Opendoor",
      location: "Toronto, ON",
      date: "June 2026 – Dec 2026",
      responsibilities: [
        "I built a Google Apps Script pipeline that fetched records over HTTP, removed duplicates, and published validated data to Google Sheets. Daily processing went from an hour to 15 minutes.",
        "I prototyped an AI tool that categorized, prioritized, and routed more than 2,000 cases. It cut escalation review time by 80%.",
        "I built a browser automation tool that scanned 5,000 pages a day and reduced review time from 30 seconds to 5 seconds per page.",
      ],
    },
    {
      title: "Coding Instructor",
      company: "Zebra Robotics",
      location: "Brampton, ON",
      date: "June 2023 – May 2026",
      responsibilities: [
        "I taught programming and robotics to more than 150 students. When a project got stuck, we debugged it together, working through what the code was doing and why.",
        "I designed and taught courses in Python, Java, JavaScript, C, and HTML/CSS for groups of up to 30 students. We covered web development, robotics, and algorithms.",
      ],
      image: "/zebra.webp",
    },
    {
      title: "Undergraduate Researcher",
      company: "University of Guelph, Student Mental Health Study",
      location: "Guelph, ON",
      date: "Jan 2025 – Apr 2025",
      responsibilities: [
        "I analyzed more than 1,000 survey responses and presented three recommendations to faculty for improving mental health support in computer science programs.",
        "I co-authored a peer-reviewed paper on burnout among Canadian undergraduates using latent profile analysis.",
      ],
      publication: { title: "read the ICERI 2025 paper", url: "https://doi.org/10.21125/iceri.2025.0715" },
    },
  ],
  socials: [
    { name: "email", href: "mailto:okwusiunosamuel@gmail.com" },
    { name: "linkedin", href: "https://www.linkedin.com/in/chibuzor-okwusiuno/" },
    { name: "github", href: "https://github.com/samokw" },
  ],
  nav: [
    { href: "/blog", name: "blog" },
    { href: "/experience", name: "experience" },
    { href: "/Samuel_Okwusiuno_SRE_Resume.pdf", name: "resume", external: true },
  ],
};
