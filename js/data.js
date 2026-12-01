/* =========================================================
   PORTFOLIO DATA — Sethmi Didulani
   ---------------------------------------------------------
   Populated from CV, LinkedIn, and GitHub.
   Edit anytime to swap your photo or add more projects.
   ========================================================= */

const portfolioData = {
  Bio: {
    name: "Sethmi Didulani",
    roles: [
      "Full-Stack Web Developer",
      "Frontend Web Developer",
      "Backend Web Developer",
      "UI/UX Designer",
      "Tech Blogger",
    ],
    description:
      "An enthusiastic developer driven by curiosity and a passion for turning ideas into clean, user-centered digital experiences. I thrive on solving real-world challenges, exploring new technologies, and adapting quickly to dynamic environments — always bringing my fullest effort to build software that makes an impact.",
    profileImage: "assets/profile.jpg",
    email: "disethmi@gmail.com",
    resume: "assets/Sethmi_Didulani_CV.pdf",
    github: "https://github.com/Sethmi1234",
    linkedin: "https://www.linkedin.com/in/sethmi-didulani-dev/",
    medium: "https://medium.com/@disethmi",
    facebook: "https://www.facebook.com/share/1PwCQdzpep/",
  },

  Skills: [
    {
      title: "Programming",
      skills: [
        { name: "JavaScript", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "TypeScript", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
        { name: "Java", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
        { name: "Kotlin", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
        { name: "Python", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "C", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
        { name: "C++", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
        { name: "PHP", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
        { name: "HTML", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      ],
    },
    {
      title: "Frontend & Mobile",
      skills: [
        { name: "React.js", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "React Native", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Expo", image: "" },
        { name: "Tailwind CSS", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "Android", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "Express.js", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
        { name: "Spring Boot", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
        { name: "REST APIs", image: "" },
        { name: "Microservices", image: "" },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "MySQL", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        { name: "Firebase", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        { name: "Docker", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
        { name: "Kubernetes", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
      ],
    },
    {
      title: "Tools & Design",
      skills: [
        { name: "Git", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
        { name: "GitHub", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
        { name: "Jira", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg" },
        { name: "Postman", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
        { name: "Android Studio", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg" },
        { name: "Visual Studio", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg" },
        { name: "Eclipse", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg" },
        { name: "Figma", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
        { name: "Canva", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
        { name: "WordPress", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
      ],
    },
  ],

  Experiences: [
    {
      img: "assets/aventure-logo.png",
      role: "Full-Stack Web Development Intern",
      company: "Aventure IT Solution (Pvt) Ltd",
      date: "May 2026 - Present",
      desc: "Contributing to e-commerce web applications by developing and enhancing responsive user-facing interfaces with React and TypeScript. Collaborating within a full-stack workflow to build reusable components, refine e-commerce functionality, and debug production issues.",
      skills: ["React", "TypeScript", "Full-Stack", "E-Commerce", "Responsive UI"],
    },
  ],

  /* ---------------------------------------------------------
     PROJECTS & UI/UX DESIGNS
     Fields:
     - category: "web" | "mobile" | "uiux"
     - figma: Figma design / file URL (opens directly in Figma)
     - prototype: optional secondary Figma prototype URL
     - webapp / adminWebapp: live app URL and optional companion admin portal URL
     - github / adminGithub: source repo URL and optional companion admin repo URL
     - image: optional screenshot path (e.g. "assets/my-design.png"); leave "" for an auto-generated modern preview mockup
     - accent: "purple" | "cyan" | "pink" | "emerald" | "amber" | "indigo"
     - designType: short label shown on UI/UX canvas preview (e.g. "Mobile App UI/UX", "Web App Design", "Design System")
     - highlights: array of 2–4 concise bullet points shown in the detail modal
     --------------------------------------------------------- */
  Projects: [
    {
      title: "Victory Play – Agent Portal",
      category: "web",
      date: "Internship Project • Aventure IT",
      description:
        "Agent portal built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, TanStack Query, Zustand, and Axios featuring multi-step onboarding, P2P payment workflows, and wallet management.",
      image: "",
      accent: "purple",
      tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "TanStack Query", "Zustand", "Axios"],
      highlights: [
        "Built a six-step agent onboarding flow with OTP verification, identity documents, business/payment details, saved progress, and application submission.",
        "Implemented email/PIN login, PIN recovery, automatic token refresh, and status-based dashboard access.",
        "Developed offer management, P2P payment confirmations, proof uploads, and managed order approval submissions.",
        "Built wallet balances, transaction history, treasury deposit requests, and profile/PIN management with modular app/, components/, hooks/, lib/, store/, types/, and enums/ architecture.",
      ],
      github: "https://github.com/K4viyamato/victory-play-mono",
      webapp: "https://web-three-fawn-38.vercel.app/",
      figma: "",
    },
    {
      title: "MedVault – Medical Platform & Admin Portal",
      category: "web",
      date: "Internship Project • Aventure IT",
      description:
        "Full-featured healthcare web application paired with a dedicated admin management portal for streamlined operations, built as connected frontend and admin web apps deployed on Vercel.",
      image: "",
      accent: "cyan",
      tags: ["React", "TypeScript", "Frontend", "Admin Dashboard", "Vercel"],
      highlights: [
        "Developed the customer-facing MedVault web frontend with responsive UI and smooth user flows.",
        "Built the companion MedVault Admin Portal with secure login and centralized management controls.",
        "Deployed both the user frontend and admin panel live on Vercel.",
      ],
      github: "https://github.com/K4viyamato/med-vault-front-end",
      adminGithub: "https://github.com/K4viyamato/med-vault-front-end-admin",
      webapp: "https://med-vault-front-end.vercel.app/",
      adminWebapp: "https://med-vault-front-end-admin-seven.vercel.app/login",
      figma: "",
    },
    {
      title: "Yesido – E-Commerce Storefront & Admin System",
      category: "web",
      date: "Internship Project • Aventure IT",
      description:
        "Production e-commerce storefront (iyesido.lk) and companion admin management system (system.iyesido.lk), combining a responsive shopping experience with backend store operations.",
      image: "",
      accent: "pink",
      tags: ["React", "TypeScript", "E-Commerce", "Admin System", "Responsive UI"],
      highlights: [
        "Contributed to the live Yesido e-commerce storefront at iyesido.lk with responsive user-facing interfaces.",
        "Worked on the companion e-commerce admin management portal at system.iyesido.lk for store operations.",
        "Delivered reusable frontend components and smooth shopping/admin workflows in production.",
      ],
      github: "https://github.com/K4viyamato/yesido",
      adminGithub: "https://github.com/K4viyamato/ecom-admin",
      webapp: "https://www.iyesido.lk/",
      adminWebapp: "https://system.iyesido.lk/",
      figma: "",
    },
    {
      title: "Gigzy – Local Works: Youth Employment & Local Gig Board",
      category: "mobile",
      date: "University Group Project",
      description:
        "A mobile platform connecting young people with local gig and employment opportunities. Built features and user flows for gig discovery, saved opportunities, and application management, backed by Firebase authentication and shared app contexts.",
      image: "",
      accent: "purple",
      tags: ["React Native", "Expo", "TypeScript", "Firebase"],
      highlights: [
        "Built gig discovery, saved opportunities, and application management user flows.",
        "Integrated Firebase authentication and shared app contexts for state management.",
        "Designed a mobile-first interface tailored for youth job seekers and local employers.",
      ],
      github: "https://github.com/Sethmi1234/Youth-Employment-Gig-Board",
      webapp: "",
      figma: "",
    },
    {
      title: "Nexus Health – Healthcare Appointment & Telemedicine Platform",
      category: "web",
      date: "3rd Year Group Project",
      description:
        "Designed and developed the Doctor Management Service within a microservices-based healthcare platform. Implemented doctor profile management, admin verification workflows, appointment dashboards, patient reports, prescription handling, and containerized service workflows.",
      image: "",
      accent: "cyan",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Docker", "Kubernetes", "Tailwind CSS"],
      highlights: [
        "Engineered the Doctor Management Service within a containerized microservices architecture.",
        "Built admin verification workflows, appointment dashboards, and consultation tracking.",
        "Implemented patient reports, prescription handling, and JWT-secured REST APIs.",
      ],
      github: "https://github.com/rashmika415/healthcare-platform",
      webapp: "",
      figma: "",
    },
    {
      title: "Smart Water – Household Water Usage Management System",
      category: "web",
      date: "3rd Year Group Project",
      description:
        "Built user, household, and zone management modules with full CRUD operations on the MERN stack. Implemented JWT authentication, role-based access control, admin notifications, OpenWeather API integration, estimated water-bill generation, and automated email delivery.",
      image: "",
      accent: "emerald",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "Jest", "Supertest"],
      highlights: [
        "Built user, household, and zone management CRUD modules with role-based access control.",
        "Integrated OpenWeather API, estimated water-bill generation, and automated emails.",
        "Verified API endpoints with Jest and Supertest automated test suites.",
      ],
      github: "https://github.com/rashmika415/Smart-Water",
      webapp: "",
      figma: "",
    },
    {
      title: "ConserveX – Wildlife Conservation & Anti-Poaching Monitoring System",
      category: "web",
      date: "3rd Year Group Project",
      description:
        "A responsive web application coordinating park managers, rangers, community liaison officers, and public wildlife reports across four connected workflows using React 19, Vite, Express 5, and MongoDB.",
      image: "",
      accent: "emerald",
      tags: ["React 19", "Vite", "Node.js", "Express 5", "MongoDB", "Leaflet", "JWT", "jsPDF", "Jest", "Playwright"],
      highlights: [
        "Implemented four connected workflows for park managers, rangers, community liaison officers, and public wildlife reports.",
        "Integrated Leaflet with OpenStreetMap tiles, Geoapify reverse geocoding, and jsPDF / CSV report exports.",
        "Secured backend APIs with Express 5, Mongoose, JWT, bcryptjs, Multer photo uploads, Helmet, rate limiting, and offline browser storage.",
        "Tested across the stack with Jest/Supertest, Vitest/React Testing Library, and Playwright.",
      ],
      github: "https://github.com/rashmika415/ConserveX-Smart-Wildlife-Conservation-Anti-Poaching-System",
      webapp: "",
      figma: "",
    },
    {
      title: "AquaPeak – Fish Farm Management System",
      category: "web",
      date: "2nd Year Group Project",
      description:
        "A MERN-stack fish farm management solution designed to streamline daily farm operations with role-based access for administrators, employees, veterinarians, and customers.",
      image: "",
      accent: "indigo",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
      highlights: [
        "Streamlined daily aquaculture operations on a full-stack MERN architecture.",
        "Designed role-based workflows for admins, employees, veterinarians, and customers.",
      ],
      github: "https://github.com/isara5/Aqua-peak",
      webapp: "",
      figma: "",
    },
    {
      title: "BuildMe – Personal Health Management Android App",
      category: "mobile",
      date: "2nd Year Individual Project",
      description:
        "Native Android application featuring daily habit tracking, mood journaling, and scheduled hydration reminders with local persistence via SharedPreferences and responsive layouts across screen sizes and orientations.",
      image: "",
      accent: "amber",
      tags: ["Kotlin", "Java", "Android Studio", "SharedPreferences"],
      highlights: [
        "Implemented daily habit tracking, mood journaling, and scheduled hydration reminders.",
        "Persisted user progress locally with SharedPreferences and responsive Android layouts.",
      ],
      github: "",
      webapp: "",
      figma: "",
    },
    {
      title: "AI Shopper – Smart Shopping Powered by AI",
      category: "web",
      date: "Personal Project",
      description:
        "Modern AI-powered e-commerce web application built with Next.js, TypeScript, Tailwind CSS, Zustand, and React Query, deployed live on Vercel.",
      image: "",
      accent: "pink",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "React Query"],
      highlights: [
        "Built modern AI-assisted shopping flows using Next.js, TypeScript, and Tailwind CSS.",
        "Managed client & server state cleanly with Zustand and React Query, deployed on Vercel.",
      ],
      github: "https://github.com/Sethmi1234/ai-shopper",
      webapp: "https://ai-shopper-11k8.vercel.app",
      figma: "",
    },

    /* ---------------------------------------------------------
       UI/UX DESIGNS (Figma)
       --------------------------------------------------------- */
    {
      title: "Green Trail – Sri Lanka Travel & Hotel Booking App UI",
      category: "uiux",
      date: "UI/UX Design • Figma",
      designType: "Mobile App UI/UX",
      description:
        "A Sri Lanka travel discovery and hotel booking mobile app UI designed in Figma, helping travelers explore scenic destinations across Sri Lanka and browse and book local hotels seamlessly.",
      image: "",
      accent: "emerald",
      tags: ["Figma", "UI/UX Design", "Mobile App", "Travel UI", "Prototyping"],
      highlights: [
        "Designed destination discovery screens showcasing scenic travel places across Sri Lanka.",
        "Crafted intuitive hotel browsing, detail previews, and booking user flows.",
        "Focused on clean mobile visual hierarchy, readable cards, and travel-inspired styling.",
      ],
      github: "",
      webapp: "",
      figma: "https://www.figma.com/design/OWbZ7zRfdrD7gKWjYBlULp/Untitled?node-id=19-4&p=f&t=fE9wSYe9IYGQ8cMC-0",
      prototype: "",
    },
    {
      title: "RideAwake – Smart Travel Alarm & Location Tracker App UI",
      category: "uiux",
      date: "UI/UX Design • Figma",
      designType: "Mobile App UI/UX",
      description:
        "A commuter-focused mobile app UI built in Figma for passengers who rest or sleep while traveling in vehicles, enabling them to set destination wake-up alarms and track their live route on Google Maps.",
      image: "",
      accent: "purple",
      tags: ["Figma", "UI/UX Design", "Mobile App", "Google Maps UI", "Prototyping"],
      highlights: [
        "Integrated live Google Maps location and route-tracking interface views.",
        "Designed quick wake-up alarm setup flows tailored for sleeping passengers.",
        "Created a calm, accessible commuter experience so travelers never miss their stop.",
      ],
      github: "",
      webapp: "",
      figma: "https://www.figma.com/design/rM90bgEhpiZLk0QIegQxGI/Untitled?node-id=0-1&p=f&t=fE9wSYe9IYGQ8cMC-0",
      prototype: "",
    },
  ],

  educationDesc:
    "My education has been a journey of self-discovery and growth. My educational details are as follows.",

  Education: [
    {
      img: "assets/sliit-logo.png",
      school: "Sri Lanka Institute of Information Technology (SLIIT)",
      date: "Undergraduate — Present",
      grade: "3.37 GPA",
      desc: "Pursuing a BSc (Hons) in Software Engineering with hands-on experience in full-stack web & mobile development, microservices, and UI/UX design. Active Club Member at the MS Club of SLIIT (2026–Present).",
      degree: "BSc (Hons) in Software Engineering",
    },
    {
      img: "assets/rvc-logo.jpg",
      school: "H/Ruhunu Vijayaba College",
      date: "2022",
      grade: "Chemistry: B | Physics: C | Biology: C",
      desc: "Completed G.C.E. Advanced Level examination in the Biological Science stream.",
      degree: "G.C.E. Advanced Level",
    },
    {
      img: "assets/rvc-logo.jpg",
      school: "H/Ruhunu Vijayaba College",
      date: "2018",
      grade: "8 A's and 1 B",
      desc: "Completed G.C.E. Ordinary Level examination with 8 A passes and 1 B pass.",
      degree: "G.C.E. Ordinary Level",
    },
  ],

  footerText: "",
};
