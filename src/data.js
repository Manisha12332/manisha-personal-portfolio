// ============================================================
//  Edit everything about the portfolio from this single file.
// ============================================================

export const profile = {
  name: "Manisha Kumari",
  initials: "MK",
  role: "Full Stack Developer",
  tagline: "React.js Developer",
  location: "Noida, Uttar Pradesh",
  email: "manishakumari7549maa@gmail.com",
  phone: "+91 62064 94630",
  github: "https://github.com/Manisha12332",
  linkedin: "https://www.linkedin.com/in/manisha-kumari-a4218827a/",
  resumeUrl: "/resume.pdf",
  // Contact form delivery (Web3Forms). Get a free key at https://web3forms.com
  // (enter your email -> they email you an access key) and paste it below.
  // Messages submitted through the form are then delivered to that email.
  web3formsAccessKey: "YOUR_ACCESS_KEY_HERE",
  heroTitle: "Building responsive web experiences that scale",
  heroLead:
    "Frontend / React.js Developer building scalable, responsive and user-focused web applications with clean, maintainable code and seamless user experiences.",
  about: [
    "I'm a motivated, solutions-oriented Frontend Developer with 1 year of experience at Synexis Venture, where I've contributed to building scalable, responsive and user-focused web applications.",
    "I'm skilled in HTML5, CSS3, JavaScript, React.js and SQL, and strong at creating high-performance interfaces with clean, maintainable code. I build reusable components, integrate REST APIs and deliver dynamic UI features in close collaboration with backend and design teams.",
    "I care about performance, accessibility and cross-browser compatibility — and I'm always looking for the next product to make faster and more delightful to use.",
  ],
};

export const stats = [
  { value: 1, suffix: "+", label: "Years experience" },
  { value: 10, suffix: "+", label: "Web apps built" },
  { value: 5, suffix: "", label: "Projects shipped" },
  { value: 8, suffix: "+", label: "Technologies" },
];

export const quickFacts = [
  { icon: "fa-location-dot", label: "Based in", value: "Noida, UP" },
  { icon: "fa-briefcase", label: "Experience", value: "1+ year" },
  { icon: "fa-graduation-cap", label: "Education", value: "MCA" },
  { icon: "fa-circle-check", label: "Status", value: "Available for work" },
];

export const skills = [
  {
    title: "Languages",
    icon: "fa-code",
    items: ["HTML5", "CSS3", "JavaScript", "Java", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    icon: "fa-react",
    brand: true,
    items: ["React.js", "Node.js", "Bootstrap", "Material UI (MUI)"],
  },
  {
    title: "UI & Styling",
    icon: "fa-palette",
    items: ["Responsive Web Design", "Bootstrap", "Material UI", "Accessibility", "Cross-browser"],
  },
  {
    title: "Databases",
    icon: "fa-database",
    items: ["MySQL", "SQL"],
  },
  {
    title: "APIs & Integration",
    icon: "fa-plug",
    items: ["REST API Integration", "Dynamic UI", "Reusable Components"],
  },
  {
    title: "Tools & Practices",
    icon: "fa-wrench",
    items: ["Git", "GitHub", "VS Code", "Agile", "Performance Tuning"],
  },
  {
    title: "AI Tools",
    icon: "fa-robot",
    items: ["ChatGPT", "Claude AI", "Windsurf", "Devin"],
  },
];

export const experience = [
  {
    role: "Frontend Developer",
    company: "Synexis Venture",
    location: "Noida, India",
    period: "Aug 2025 – Nov 2026",
    desc: "Developed and maintained 10+ web applications using React.js, JavaScript and SQL. Built scalable, reusable components and responsive interfaces focused on performance, accessibility and cross-browser compatibility, working closely with backend and design teams on REST API integrations and dynamic UI features.",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA) — 71%",
    school: "Lovely Professional University, Phagwara",
    period: "2022 – 2024",
  },
  {
    degree: "Bachelor of Computer Applications (BCA) — 61%",
    school: "Patliputra University, Patna",
    period: "2018 – 2021",
  },
];

export const certifications = [
  "Certificate of Java Course — NPTEL",
  "Certificate of Web Development Course — Internshala",
];

export const projects = [
  {
    title: "HRMS — Easy Source",
    category: "Web App",
    icon: "fa-users-gear",
    desc: "Comprehensive HRMS web app to streamline HR operations and employee management. Built modules for Employee Management, Onboarding, Attendance, Leave, Payroll, Configuration Center, Reports and Data & Insights with responsive UIs and REST API integration.",
    tags: ["React.js", "Material UI", "JavaScript", "HTML5", "CSS3", "Node.js", "REST API"],
    image: "/shots/hrms.png",
    link: "https://easy-source.politeground-ad827dd0.eastus.azurecontainerapps.io/",
  },
  {
    title: "Bid Venchure",
    category: "Website",
    icon: "fa-gavel",
    desc: "A bidding platform connecting event organizers with restaurants to find competitive venues — compare venues, pricing and availability efficiently.",
    tags: ["React.js", "HTML5", "CSS3", "JavaScript", "Responsive"],
    image: "/shots/bidvenchure.png",
    link: "https://bidvenchure.com",
  },
  {
    title: "Rush Baskets",
    category: "E-commerce",
    icon: "fa-basket-shopping",
    desc: "An e-commerce platform for daily essentials — groceries, personal care and household products — with a clean UI of product cards, images, descriptions and pricing.",
    tags: ["React.js", "HTML5", "CSS3", "JavaScript", "E-commerce"],
    image: "/shots/rushbaskets.png",
    link: "https://rushbaskets.com",
  },
  {
    title: "MedicalDeals",
    category: "E-commerce",
    icon: "fa-flask-vial",
    desc: "An e-commerce platform for laboratory supplies targeting research labs, with reusable components, product filtering and a responsive, seamless user experience.",
    tags: ["React.js", "HTML5", "CSS3", "JavaScript", "Responsive"],
    image: "/shots/medicaldeals.png",
    link: "https://www.medicaldeals.com/",
  },
  {
    title: "OurMicroLife",
    category: "E-commerce",
    icon: "fa-cart-shopping",
    desc: "A web-based e-commerce platform designed to provide an interactive, engaging shopping experience.",
    tags: ["React.js", "HTML5", "CSS3", "JavaScript", "E-commerce"],
    image: "/shots/ourmicrolife.png",
    link: "https://ourmicrolife.com",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
