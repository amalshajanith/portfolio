export const personalInfo = {
  name: "Amalsha Janith Gunathunga",
  firstName: "Amalsha Janith",
  role: "Computer Engineering Undergraduate",
  headline:
    "Computer Engineering Undergraduate | Full-Stack Developer | AI & Software Engineering Enthusiast",
  university: "General Sir John Kotelawala Defence University (KDU)",
  universityShort: "KDU, Sri Lanka",
  tagline:
    "I build modern hardware & software solutions that combine creativity, engineering, and innovation.",
  about: [
    "I am a Computer Engineering undergraduate at General Sir John Kotelawala Defence University (KDU), Sri Lanka, with a strong interest in designing and developing intelligent computing systems that integrate both hardware and software. My studies have provided me with a solid foundation in computer architecture, digital electronics, embedded systems, programming, networking, and software development.",
    "I enjoy solving complex engineering problems by combining theoretical knowledge with practical implementation. Whether it's developing embedded applications, designing digital systems, programming microcontrollers, or building modern software solutions, I am passionate about creating technology that is efficient, reliable, and impactful.",
    "I am continuously expanding my knowledge in areas such as embedded systems, IoT, computer architecture, artificial intelligence, and full-stack development while strengthening my analytical and problem-solving skills through academic and personal projects.",
    "As an aspiring Computer Engineer, I am eager to contribute to innovative engineering solutions, collaborate with multidisciplinary teams, and apply technology to solve real-world challenges. I am committed to continuous learning, professional growth, and staying up to date with emerging technologies in both hardware and software engineering.",
  ],
  interests: [
    "Software Development",
    "Artificial Intelligence",
    "Full-Stack Development",
    "Cloud Computing",
    "Problem Solving",
    "Research",
    "Continuous Learning",
  ],
  location: "Habaraduwa, Sri Lanka",
  email: "amalshajanith2@gmail.com",
  resumeUrl: "/resume.pdf",
  profileImage: "/images/profile.jpg",
};

export const stats = [
  { label: "Projects Built", value: 2, suffix: "+" },
  { label: "Technologies", value: 10, suffix: "+" },
  { label: "Academic Projects", value: 3, suffix: "+" },
];

export const socialLinks = {
  github: "https://github.com/amalshajanith",
  linkedin: "https://www.linkedin.com/in/amalsha-janith-568887424/",
  email: "mailto:amalshajanith2@gmail.com",
};

export const skillCategories = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages I build with",
    skills: ["Java", "C++", "JavaScript", "SQL"],
  },
  {
    id: "database",
    title: "Database",
    description: "Data storage & management",
    skills: ["MySQL"],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Daily engineering toolkit",
    skills: ["Git", "GitHub", "VS Code", "Code::Blocks", "NetBeans"],
  },
  {
    id: "interests",
    title: "Interested Areas",
    description: "Where I'm headed next",
    skills: ["Machine Learning", "Artificial Intelligence"],
  },
];

export const education = [
  {
    id: "kdu",
    institution: "General Sir John Kotelawala Defence University (KDU)",
    degree: "Bachelor of Science (Honours) in Computer Engineering",
    location: "Sri Lanka",
    period: "Undergraduate",
    description:
      "Building a solid foundation across computer architecture, digital electronics, embedded systems, programming, networking, and software development.",
  },
  {
    id: "school",
    institution: "Vidyaloka College Galle",
    degree: "Ordinary Level (O/L) & Advanced Level (A/L) Education",
    location: "Sri Lanka",
    period: "2014-2023",
    description:
      "Built a solid foundation in mathematics, science, and technology, preparing for higher education in computer engineering.",
  }
];

export const experience = [
  {
    id: "hnb-intern",
    title: "Banking Intern",
    organization: "HNB (Hatton National Bank)",
    period: "Internship",
    type: "internship",
    description:
      "Gained hands-on exposure to real-world banking operations and professional work culture, developing discipline, communication, and workplace problem-solving skills.",
    highlights: [
      "Worked within a structured corporate environment",
      "Strengthened professional communication & teamwork",
    ],
  },
  {
    id: "fishtank",
    title: "Automated Fish Tank — Team Project",
    organization: "Academic / Personal Project",
    period: "In Progress",
    type: "project",
    description:
      "Designing and building an automated fish tank system as part of a hardware-focused team project, combining embedded systems with sensor-driven automation.",
    highlights: [
      "Embedded systems & microcontroller programming",
      "Sensor integration for automated monitoring",
      "Currently under active development",
    ],
  },
  {
    id: "prefect",
    title: "School Prefect",
    organization: "Leadership Activity",
    period: "School",
    type: "leadership",
    description:
      "Served in a student leadership role, developing responsibility, discipline, and the ability to lead and coordinate with peers.",
    highlights: ["Student leadership & responsibility", "Peer coordination & discipline"],
  },
];

export const projects = [
  {
    id: "automated-fish-tank",
    name: "Automated Fish Tank",
    description:
      "A hardware engineering project that automates fish tank maintenance — monitoring and controlling conditions through embedded sensors and microcontroller logic. Built as a team project combining digital electronics with practical automation.",
    image: "/images/projects/fish-tank.jpg",
    technologies: ["C++", "Embedded Systems", "Sensors", "Microcontroller"],
    status: "in-progress",
    category: "hardware",
    githubUrl: "https://github.com/amalshajanith",
  },
  {
    id: "car-parking-system",
    name: "Car Parking System",
    description:
      "A web-based car parking management system built as a group project, designed to streamline parking slot allocation and management through a clean, functional interface. Currently in active development.",
    image: "/images/projects/carparking.jpg",
    technologies: ["JavaScript", "SQL", "Web Development"],
    status: "in-progress",
    category: "web",
    githubUrl: "https://github.com/DanushkaKavindu/Parking-Space-Management-System",
  },
];

export const certifications = [
  {
    id: "esl004",
    name: "ESL004: Advanced English as a Second Language",
    issuer: "Certification",
    description:
      "Advanced coursework in English language proficiency, communication, and academic writing.",
    image: "/images/certificates/esl004.png",
  },
  {
    id: "html-intro",
    name: "Introduction to HTML",
    issuer: "Certification",
    description: "Foundational course covering HTML structure and web development basics.",
    image: "/images/certificates/html-intro.png",
  },
];

export const contactInfo = {
  email: personalInfo.email,
  location: personalInfo.location,
  linkedin: socialLinks.linkedin,
  github: socialLinks.github,
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const siteConfig = {
  title: `${personalInfo.name} | ${personalInfo.role}`,
  description:
    "Portfolio of Amalsha Janith Gunathunga — Computer Engineering undergraduate at KDU, Sri Lanka, specializing in full-stack development, embedded systems, and AI.",
  url: "https://amalshajanith.dev",
  keywords: [
    "Amalsha Janith Gunathunga",
    "Computer Engineering",
    "KDU",
    "Kotelawala Defence University",
    "Full-Stack Developer",
    "Software Engineer Portfolio",
    "Sri Lanka",
  ],
};
