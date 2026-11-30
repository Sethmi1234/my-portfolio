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
    profileImage: "assets/profile.png",
    email: "disethmi@gmail.com",
    resume: "assets/Sethmi_Didulani_CV.pdf",
    github: "https://github.com/Sethmi1234",
    linkedin: "https://www.linkedin.com/in/sethmi-didulani-dev/",
    medium: "https://medium.com/@disethmi",
    facebook: "",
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

  Projects: [
    {
      title: "Gigzy – Local Works: Youth Employment & Local Gig Board",
      date: "University Group Project",
      description:
        "A mobile platform connecting young people with local gig and employment opportunities. Built features and user flows for gig discovery, saved opportunities, and application management, backed by Firebase authentication and shared app contexts.",
      image: "",
      tags: ["React Native", "Expo", "TypeScript", "Firebase"],
      github: "https://github.com/Sethmi1234/Youth-Employment-Gig-Board",
      webapp: "",
    },
    {
      title: "Nexus Health – Healthcare Appointment & Telemedicine Platform",
      date: "3rd Year Group Project",
      description:
        "Designed and developed the Doctor Management Service within a microservices-based healthcare platform. Implemented doctor profile management, admin verification workflows, appointment dashboards, patient reports, prescription handling, and containerized service workflows.",
      image: "",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Docker", "Kubernetes", "Tailwind CSS"],
      github: "",
      webapp: "",
    },
    {
      title: "Smart Water – Household Water Usage Management System",
      date: "3rd Year Group Project",
      description:
        "Built user, household, and zone management modules with full CRUD operations on the MERN stack. Implemented JWT authentication, role-based access control, admin notifications, OpenWeather API integration, estimated water-bill generation, and automated email delivery.",
      image: "",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "Jest", "Supertest"],
      github: "",
      webapp: "",
    },
    {
      title: "AquaPeak – Fish Farm Management System",
      date: "2nd Year Group Project",
      description:
        "A MERN-stack fish farm management solution designed to streamline daily farm operations with role-based access for administrators, employees, veterinarians, and customers.",
      image: "",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
      github: "",
      webapp: "",
    },
    {
      title: "BuildMe – Personal Health Management Android App",
      date: "2nd Year Individual Project",
      description:
        "Native Android application featuring daily habit tracking, mood journaling, and scheduled hydration reminders with local persistence via SharedPreferences and responsive layouts across screen sizes and orientations.",
      image: "",
      tags: ["Kotlin", "Java", "Android Studio", "SharedPreferences"],
      github: "",
      webapp: "",
    },
    {
      title: "AI Shopper – Smart Shopping Powered by AI",
      date: "Personal Project",
      description:
        "Modern AI-powered e-commerce web application built with Next.js, TypeScript, Tailwind CSS, Zustand, and React Query, deployed live on Vercel.",
      image: "",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "React Query"],
      github: "https://github.com/Sethmi1234/ai-shopper",
      webapp: "https://ai-shopper-11k8.vercel.app",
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
