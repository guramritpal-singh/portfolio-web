import { Icons } from "@/components/icons";
import {
  AppWindow,
  BriefcaseIcon,
  ClipboardCheck,
  Database,
  Globe,
  HomeIcon,
  LayoutGrid,
  MailIcon,
  NotebookIcon,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";

type Skill = {
  name: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export const DATA = {
  name: "Guramritpal Deogan",
  initials: "GD",
  role: "Web and Mobile Application Developer",
  // Set by .github/workflows/pages.yml when publishing
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://guramritpal-singh.github.io/portfolio-web",
  location: "Edmonton, Alberta, Canada",
  locationLink: "https://www.google.com/maps/place/Edmonton",
  description:
    "Software developer in Edmonton, Alberta. I build websites and mobile apps, and take care of the hosting.",
  headline: "I build websites and mobile apps, and keep them running",
  // Numbered by position on the page ("Service 01 of 07"), so order matters
  services: [
    {
      id: "websites",
      title: "Business Website Development",
      icon: Globe,
      points: [
        { term: "Ecommerce sites", detail: "online stores with product pages, cart and checkout" },
        { term: "Service business websites", detail: "show your services, take bookings and collect enquiries" },
        { term: "Blog websites", detail: "publish articles and grow your readership" },
        { term: "Online portfolios", detail: "show off your work, with room to grow" },
        { term: "Event websites", detail: "event details, RSVPs, ticket sales and payments" },
        { term: "Restaurant websites", detail: "menus, online orders and reservations" },
        { term: "Photography websites", detail: "galleries that show your photos at their best" },
        { term: "Fitness websites", detail: "classes, schedules, trainers and memberships" },
        { term: "Hotel websites", detail: "rooms, photos, rates and booking requests" },
      ],
    },
    {
      id: "web-apps",
      title: "Enterprise Web Applications",
      icon: AppWindow,
      points: [
        { term: "Multi-tenant SaaS", detail: "row-level security keeps each organization's data separate, for CRMs and client platforms" },
        { term: "Unified business modules", detail: "ERP-style modules on one data model, with role-based access control and audit trails" },
        { term: "Governed content workflows", detail: "granular roles and permissions, approvals, version history and scheduled publishing" },
        { term: "Customer portals", detail: "accounts, sign-in and self-service pages" },
        { term: "Dashboards & admin tools", detail: "manage data, users and reports in one place" },
        { term: "Forms & workflows", detail: "bookings, requests and approvals" },
      ],
    },
    {
      id: "mobile-apps",
      title: "Mobile App Development",
      icon: Smartphone,
      points: [
        { term: "iOS and Android", detail: "one Flutter codebase for both platforms" },
        { term: "Device features", detail: "maps, location, camera and push notifications" },
        { term: "Shared backend", detail: "the app and website use the same data and accounts" },
        { term: "Store release", detail: "builds, listings and submission to the App Store and Google Play" },
      ],
    },
    {
      id: "infrastructure",
      title: "Infrastructure & Hosting",
      icon: Server,
      points: [
        { term: "Hosting setup", detail: "cloud hosting matched to your traffic and budget" },
        { term: "Domain & HTTPS", detail: "domain, DNS and security certificate set up for you" },
        { term: "Automatic deployments", detail: "tested changes go live through a CI/CD pipeline" },
        { term: "Staging site", detail: "review changes before your visitors see them, on a setup that matches the live one" },
        { term: "Containers & orchestration", detail: "Docker and Kubernetes when the project needs them, with safe images and resource limits" },
        { term: "Network design", detail: "segmentation, private subnets, firewall rules, zero-trust posture" },
        { term: "OS & server hardening", detail: "patch levels, CIS benchmarks, unneeded services disabled" },
        { term: "Infrastructure as Code", detail: "Terraform, Bicep or CloudFormation; drift detection" },
        { term: "Cloud posture", detail: "IAM policies, public buckets, misconfiguration (CSPM tools)" },
      ],
    },
    {
      id: "support",
      title: "Maintenance & Support",
      icon: Wrench,
      points: [
        { term: "Updates", detail: "frameworks and libraries kept current and patched" },
        { term: "Monitoring", detail: "uptime and error alerts" },
        { term: "Backups", detail: "scheduled, with restores tested" },
        { term: "Speed", detail: "slow pages found and fixed" },
        { term: "Fixes & small changes", detail: "help after launch, not just before it" },
      ],
    },
    {
      id: "data",
      title: "Data Management & Privacy",
      icon: Database,
      points: [
        {
          term: "Data classification",
          detail:
            "PII, PHI, financial or confidential data identified",
        },
        {
          term: "Privacy compliance",
          detail:
            "GDPR, CCPA, PIPEDA: consent, right to erasure, minimization",
        },
        {
          term: "Retention & purging",
          detail:
            "policies defined and enforced",
        },
        {
          term: "Data integrity",
          detail:
            "transactions, constraints, validation",
        },
        {
          term: "Masking & anonymization",
          detail:
            "in non-production environments",
        },
        {
          term: "Residency & sovereignty",
          detail:
            "where data may be stored and processed",
        },
      ],
    },
    {
      id: "compliance",
      title: "Compliance & Governance",
      icon: ClipboardCheck,
      points: [
        {
          term: "Regulatory frameworks",
          detail:
            "ISO 27001, SOC 2, PCI-DSS, HIPAA, industry-specific rules",
        },
        {
          term: "Policies",
          detail:
            "access reviews, change management, segregation of duties",
        },
        {
          term: "Licensing",
          detail:
            "open-source licence compliance, e.g. GPL contamination",
        },
        {
          term: "Vendor & third-party risk",
          detail:
            "SaaS dependencies, data processing agreements",
        },
      ],
    },
  ],
  certifications: ["Microsoft Certified: Azure Fundamentals"],
  summary:
    "I'm based in Edmonton, Alberta, and work as an IT Consultant for [Calance US](/#work), where I handle client projects and build custom software solutions. I have more than ten years of experience in software development.\n\nI build websites and web applications with React and Next.js, and mobile apps with Flutter. On the backend, I specialize in Java and Python. I also handle deployment and hosting, from Vercel to cloud platforms such as AWS and Azure.\n\n**Need a website for your business?** I'll design it, launch it and keep it running, so you can focus on your customers.",
  avatarUrl: "/avatar.png",
  // Not shown on the site at the moment; the left panel lists services instead
  skills: [
    { name: "Java", icon: Java },
    { name: "Groovy" },
    { name: "Spring" },
    { name: "Hibernate" },
    { name: "Java EE" },
    { name: "Web Services" },
    { name: "Microservices" },
    { name: "Kafka" },
    { name: "HTML" },
    { name: "jQuery" },
    { name: "Ajax" },
    { name: "CSS" },
    { name: "Git / GitHub" },
    { name: "Azure" },
    { name: "OpenShift" },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Jenkins CI/CD" },
  ] as Skill[],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#services", icon: LayoutGrid, label: "Services" },
    { href: "/#projects", icon: BriefcaseIcon, label: "Projects" },
    { href: "/#case-studies", icon: NotebookIcon, label: "Case Studies" },
    { href: "/#contact", icon: MailIcon, label: "Contact" },
  ],
  contact: {
    email: "gsd2k12@gmail.com",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/guramritpal-singh/",
        icon: Icons.linkedin,
      },
      email: {
        name: "Send Email",
        url: "mailto:gsd2k12@gmail.com",
        icon: Icons.email,
      },
    },
  },

  work: [
    {
      company: "Calance US",
      href: "https://www.calanceus.com",
      badges: [],
      location: "Edmonton, Alberta, Canada",
      title: "IT Consultant",
      logoUrl: "",
      start: "May 2022",
      end: "Present",
      description:
        "Configured Spring MVC alongside Struts MVC and wrote technology guidelines for migrating Struts components to Spring MVC incrementally. Lead the phase-out of legacy development and deployment practices in favour of DevOps, and work with the team to set up CI/CD pipelines. Based in Gurugram, India (May 2022 - Mar 2024) and Edmonton, Canada (Mar 2024 - Present).",
    },
    {
      company: "Optum Global Solutions",
      href: "https://www.optum.com",
      badges: [],
      location: "Gurugram, Haryana, India",
      title: "Senior Software Engineer",
      logoUrl: "",
      start: "June 2017",
      end: "April 2022",
      description:
        "Translated business requirements into technical design with system analysts. Designed a self-restarting capability for the batch framework, increasing ops team productivity. Planned and coordinated migration of a legacy file feed system to a real-time Kafka streaming application, and re-architected a monolith into microservices with product owners. Integrated a Jenkins CI/CD pipeline with OpenShift, Sonar scans, and Artifactory. Delivered 10+ complex projects on tight deadlines and handled test and production support for release fallouts.",
    },
    {
      company: "Jellyfish Technologies",
      href: "https://www.jellyfishtechnologies.com",
      badges: [],
      location: "Noida, Uttar Pradesh, India",
      title: "Software Engineer",
      logoUrl: "",
      start: "June 2015",
      end: "May 2017",
      description:
        "Started as a Software Engineer Trainee (Jun - Dec 2015) and became a Software Engineer (Dec 2015 - May 2017). Built applications with Java 7, JSP, JavaScript, Apache Wicket, Unix, Jenkins, Git, Maven, and Jira. Worked with distributed teams across North America and APAC, and with development, QA, and operations stakeholders across hotfix, maintenance, beta, and major release cycles.",
    },
    {
      company: "GrailsDevelopers.com",
      href: "", // the domain is parked now, so it is not linked
      badges: [],
      location: "Noida, Uttar Pradesh, India",
      title: "Open Source Contributor",
      logoUrl: "",
      start: "July 2015",
      end: "December 2016",
      description:
        "Volunteered spare time to a community-driven project, picking up framework issues reported by users and opening pull requests.",
    },
  ],
  education: [
    {
      school: "Guru Teg Bahadur Institute of Management & Technology",
      href: "https://www.google.com/search?q=Guru+Teg+Bahadur+Institute+of+Management+%26+Technology+Dakah",
      degree: "Bachelor of Computer Applications (BCA), Computer Science",
      logoUrl: "",
      start: "2007",
      end: "2010",
    },
  ],
  // On a project's page, empty lists are left out
  projects: [
    {
      id: 10, // page address: /projects/10
      title: "Fernstone Gardens: Landscaping Website",
      active: false,
      description:
        "A sample website for a landscape design and care business, with separate pages for services, projects, about, contact and a quote request.",
      features: [
        "Pages for home, services, projects, about and contact, without full page reloads",
        "Six services, each linking straight to the quote request",
        "A four-step project process: visit, design, build and care",
        "Testimonials section, laid out with sample quotes",
        "Get a quote page for new enquiries",
      ],
      contributions: ["Designed and built the site as a React single-page app, hosted on GitHub Pages"],
      stack: [
        { term: "Frontend", detail: "React 19 single-page app, built with Vite" },
        { term: "Hosting", detail: "GitHub Pages" },
      ],
      technologies: ["React", "Vite", "JavaScript", "CSS", "GitHub Pages"],
      links: [
        {
          type: "Live site",
          href: "https://guramritpal-singh.github.io/landscaping_provider/",
          icon: <Globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/guramritpal-singh/landscaping_provider",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      id: 9, // page address: /projects/9
      title: "Jesse's Lock and Key: Locksmith Website",
      active: false,
      description:
        "A sample one-page website for a 24/7 locksmith, with residential, commercial and automotive services and a prominent call-now number.",
      features: [
        "Click-to-call number for 24/7 emergency lockouts",
        "Services for homes, businesses and vehicles",
        "Sections for what makes the business different and its experience",
        "About and contact sections with opening hours",
        "Menu that jumps to each section of the page",
      ],
      contributions: ["Designed and built the site as a React single-page app, hosted on GitHub Pages"],
      stack: [
        { term: "Frontend", detail: "React 19 single-page app, built with Vite" },
        { term: "Hosting", detail: "GitHub Pages" },
      ],
      technologies: ["React", "Vite", "JavaScript", "CSS", "GitHub Pages"],
      links: [
        {
          type: "Live site",
          href: "https://guramritpal-singh.github.io/keys/",
          icon: <Globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/guramritpal-singh/keys",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      id: 1, // page address: /projects/1
      title: "Storefront Supply Management App",
      active: false,
      description:
        "A staff app for stores to manage their supplies: see stock, order from vendors, scan QR labels, report problems and ask for help. A Next.js web app runs on a Spring Boot REST backend with drop-in plugins, and orders and products sync with a separate ERP.",
      features: [
        "Stock levels against par, automatic and quick re-orders, order approval and an order cutoff timer",
        "QR shelf labels that open a scan page, where staff sign in with a username and PIN to report or count",
        "Damaged or missing items reported from labels, plus help requests answered by a support team",
        "Per-store catalogs, products and vendors, safety data sheets and supplier invoices",
        "Six roles, from admin and store owner to staff and support, with spending limits for owners",
        "Orders sent to the ERP through a plugin",
      ],
      contributions: [],
      stack: [
        { term: "Frontend", detail: "Next.js 16 and React 19 staff web app" },
        { term: "Backend", detail: "Spring Boot 3.5 and Java 17 REST API with a drop-in plugin system" },
        { term: "Access", detail: "permission-based menus and pages, with the backend checking every call" },
        { term: "Integration", detail: "an ERP sync plugin that exchanges orders and products with the ERP" },
        { term: "Database", detail: "SQL Server" },
      ],
      technologies: ["Next.js", "React", "Java", "Spring Boot", "REST API", "SQL Server"],
      links: [],
      image: "",
      video: "",
    },
    {
      id: 2, // page address: /projects/2
      title: "Document Intelligence Agent",
      active: true,
      description:
        "Upload PDF or text documents, then ask questions about them in a chat. The agent finds the relevant passages, has Claude write the answer from them, and shows the sources it used (RAG, retrieval-augmented generation).",
      features: [
        "Drag-and-drop upload of PDF and text files",
        "Chat answers stream in live, with the agent's steps shown as it works",
        "Clickable citations that open the exact passage used",
        "Claude decides when to search the documents or list them, through tool calls",
        "Every AI and embedding call logged for review",
      ],
      contributions: [
        "Built the three services: web frontend, orchestration backend and embeddings service",
        "Set up Postgres with pgvector for semantic search over document chunks",
      ],
      stack: [
        { term: "Frontend", detail: "Next.js 15 and React 19 with Tailwind CSS, streaming answers over Server-Sent Events" },
        { term: "Backend", detail: "Java 17, Spring Boot 3.4 and Spring AI: text extraction, chunking, agent tools and chat streaming" },
        { term: "Embeddings", detail: "Python FastAPI service running a local embedding model (BAAI/bge-small-en-v1.5)" },
        { term: "Database", detail: "PostgreSQL 16 with pgvector and an HNSW index for similarity search" },
        { term: "AI model", detail: "Claude, through an OpenAI-compatible gateway" },
      ],
      technologies: ["Next.js", "React", "Java", "Spring Boot", "Spring AI", "Python", "FastAPI", "PostgreSQL", "pgvector", "Claude"],
      links: [
        {
          type: "Source",
          href: "https://github.com/guramritpal-singh/doc-intelligence-agent",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      id: 3, // page address: /projects/3
      title: "Real Estate Listing Management Software",
      active: false,
      description:
        "Custom web software that gives Edmonton realtors their own branded home-search sites. Realtors manage properties and clients from a dashboard, and each client searches listings on their realtor's site.",
      features: [
        "A branded home-search site for each realtor",
        "Property search and management, with live listing data",
        "Client shortlists of saved homes",
        "City of Edmonton data shown alongside listings",
        "Realtor onboarding and accounts",
        "Dashboard of each realtor's current customer dealings",
      ],
      contributions: ["Built the software as a custom web application: the frontend and the backend API"],
      stack: [
        { term: "Frontend", detail: "Next.js 16: the realtor dashboard and each realtor's client site" },
        { term: "Backend", detail: "Spring Boot 4.2 API for accounts, shortlists and data connectors" },
        { term: "Listing data", detail: "Repliers connector for property listings" },
        { term: "City data", detail: "City of Edmonton open data" },
        { term: "Database", detail: "SQL Server" },
      ],
      technologies: ["Next.js", "React", "Java", "Spring Boot", "SQL Server", "Repliers API"],
      links: [],
      image: "",
      video: "",
    },
    {
      id: 4, // page address: /projects/4
      title: "Storefront Supply Management Mobile App",
      active: true,
      description:
        "A Flutter app for store owners, managers and staff: the mobile companion to the Storefront Supply Management App, using the same Spring Boot backend. It covers sign-in and stock management, while admin work stays in the web app.",
      features: [
        "Sign in once and stay signed in, with the refresh token in secure storage",
        "Home screen with the store name and the next delivery",
        "Menu that shows only what each person's permissions allow",
        "Stock search and filters, stock counts, and changes to par and reorder point",
        "Light and dark themes that follow the device",
      ],
      contributions: [],
      stack: [
        { term: "Framework", detail: "Flutter, for Android, with a web build for testing in a browser" },
        { term: "Backend", detail: "the Storefront app's Spring Boot JSON API" },
        { term: "Sign-in", detail: "tokens kept in secure storage; an expired token is renewed and the call repeated automatically" },
        { term: "Testing", detail: "automated tests run against a stand-in backend" },
      ],
      technologies: ["Flutter", "Dart", "Spring Boot", "REST API"],
      links: [],
      image: "",
      video: "",
    },
    {
      id: 5, // page address: /projects/5
      title: "Content Creator Platform",
      active: true,
      description:
        "A YouTube content studio. AI agents turn a topic into a researched script, a storyboard and a title package; the app then adds a voiceover, visuals for each scene, synced subtitles and a finished video, and can publish it to YouTube. A dashboard drives it all.",
      features: [
        "Plan a video by chatting with the dashboard",
        "Seven AI agents: three researchers, a fact-checker, and writers for the script, storyboard and title package",
        "Voiceover, scene visuals (stock footage, your own clips or AI-generated) and speech-synced subtitles",
        "Video assembled with ffmpeg and published straight to YouTube",
        "Approve each stage, and stop or resume jobs; a failed job continues from where it stopped",
        "Settings page with API keys stored encrypted",
      ],
      contributions: [
        "Built the four parts: the agent engine, the media pipeline, the backend API and the dashboard",
        "Kept the AI agents separate from media and database code, so each part can be changed and tested on its own",
      ],
      stack: [
        { term: "Frontend", detail: "Next.js, React and Tailwind CSS dashboard that calls the backend from the server, so API keys never reach the browser" },
        { term: "Backend", detail: "Python FastAPI and SQLAlchemy: REST API, job queue, saved progress and publishing" },
        { term: "AI agents", detail: "CrewAI with Claude as the agentic orchestration layer" },
        { term: "Media", detail: "ElevenLabs voiceover, fal.ai or Replicate visuals, and ffmpeg for video construction" },
      ],
      technologies: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "SQLAlchemy", "CrewAI", "Claude", "ElevenLabs", "FFmpeg"],
      links: [
        {
          type: "Source",
          href: "https://github.com/guramritpal-singh/content_creater",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      id: 6, // page address: /projects/6
      title: "Business Management System (BMS)",
      active: false,
      description:
        "A business management system with a Next.js frontend and a user interface built from React components.",
      features: [],
      contributions: [],
      stack: [
        { term: "Frontend", detail: "Next.js, with React for the user interface" },
      ],
      technologies: ["Next.js", "React"],
      links: [],
      image: "",
      video: "",
    },
    {
      id: 7, // page address: /projects/7
      title: "Organization ERP System",
      active: false,
      description:
        "An ERP (enterprise resource planning) system for an organization: a Spring Boot REST API and a Next.js back-office web app, kept together in one repository. A separate storefront app works alongside it.",
      features: [
        "Back-office web app for running the organization's operations",
        "The browser never calls the ERP directly: the web app's gateway adds the login token and forwards each request to the API",
        "Backend and screens change together, so a new screen and the endpoint it needs ship in one commit",
      ],
      contributions: [],
      stack: [
        { term: "Backend", detail: "Spring Boot REST API, organized as a multi-module Maven project" },
        { term: "Gateway", detail: "server-side routes in the web app that attach the login token and forward requests to the API" },
        { term: "Frontend", detail: "Next.js back-office app with React UI components" },
      ],
      technologies: ["Java", "Spring Boot", "Maven", "REST API", "Next.js", "React"],
      links: [],
      image: "",
      video: "",
    },
    {
      id: 8, // page address: /projects/8
      title: "Vehicle Tracking System",
      active: false,
      description:
        "A vehicle tracking system with live tracking, overspeed alerts, historical data, and geofencing. I integrated JMS for live tracking, integrated Google Maps and Bing Maps, and wrote the backend business logic for the services.",
      features: [
        "Live vehicle tracking",
        "Overspeed alerts",
        "Historical data",
        "Geofencing",
      ],
      contributions: [
        "Integrated JMS for live tracking",
        "Integrated Google Maps and Bing Maps",
        "Wrote the backend business logic for the services",
      ],
      stack: [],
      technologies: ["Java", "JMS", "Google Maps", "Bing Maps"],
      links: [],
      image: "",
      video: "",
    },
  ],
} as const;

/** Picture shown when a page is shared, at its full address */
export const OG_IMAGE = `${DATA.url}/og.png`;
