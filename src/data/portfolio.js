export const personalInfo = {
  name: "Infant Akash W",
  shortName: "Akash",
  role: "Cybersecurity Enthusiast & Full Stack Developer",
  email: "infantakash260@gmail.com",
  phone: "+91 88707 05148",
  location: "Coimbatore, Tamil Nadu",
  github: "https://github.com/infantakash210705",
  linkedin: "https://linkedin.com/in/w-infant-akash-32767b2aa",
  whatsapp: "https://wa.me/918870705148",
  resumeUrl: "/resume.pdf",
  bio: "Cybersecurity enthusiast and Full Stack Developer with practical experience in SOC monitoring, SIEM, and intrusion detection systems. Seeking an opportunity to leverage skills in threat analysis, security automation, and scalable system development.",
  about: [
    "I'm Infant Akash W, a B.Tech Information Technology student at Rathinam Technical Campus with a deep passion for cybersecurity and full-stack development. My journey is built on bridging the gap between crafting robust, scalable applications and securing them against sophisticated threat vectors.",
    "As a Full Stack Developer, I have hands-on experience in MERN stack development and backend APIs, having built multiple projects and completed an internship at Novi Tech. As a Cybersecurity enthusiast, I specialize in SOC operations, SIEM (Splunk and ELK Stack), threat intelligence, intrusion detection systems like Suricata, and network analysis tools like Nmap and Wireshark.",
    "I thrive on learning, problem-solving, and building automated security workflows. Whether managing complex databases or analyzing logs to detect anomalies, I am focused on shipping highly functional, clean, and secure software."
  ]
};

export const typingRoles = [
  "Cybersecurity Enthusiast",
  "Full Stack Developer",
  "SOC Analyst Aspirant",
  "Rathinam Technical Campus IT Student",
  "Problem Solver",
];

export const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "Novi Tech",
    location: "Coimbatore, Tamil Nadu (Remote)",
    period: "Jul 2025 – Nov 2025",
    highlights: [
      "Built responsive web applications using HTML, CSS, and JavaScript; improved UI load time by optimizing component rendering.",
      "Developed RESTful backend APIs and integrated PostgreSQL for efficient data management across dynamic web pages.",
      "Collaborated with senior developers to debug and enhance application performance and scalability."
    ],
    icon: "💻"
  }
];

export const skills = {
  Cybersecurity: [
    { name: "IDS/IPS", level: 88 },
    { name: "SIEM (Splunk, ELK Stack)", level: 85 },
    { name: "Threat Detection", level: 82 },
    { name: "Incident Response", level: 78 },
    { name: "Log Analysis", level: 86 },
    { name: "Packet Analysis", level: 84 }
  ],
  Tools: [
    { name: "Suricata", level: 88 },
    { name: "Wireshark", level: 86 },
    { name: "Nmap", level: 82 },
    { name: "Kali Linux", level: 84 },
    { name: "Ettercap", level: 70 },
    { name: "GitHub", level: 88 }
  ],
  Programming: [
    { name: "Java", level: 82 },
    { name: "C", level: 72 },
    { name: "Python", level: 86 },
    { name: "JavaScript", level: 85 },
    { name: "DSA in Java", level: 80 },
    { name: "Problem-Solving", level: 85 }
  ],
  Frontend: [
    { name: "HTML5", level: 92 },
    { name: "CSS3", level: 90 },
    { name: "React.js", level: 85 },
    { name: "REST APIs", level: 86 }
  ],
  Backend: [
    { name: "Flask", level: 82 },
    { name: "Node.js", level: 78 }
  ],
  Database: [
    { name: "PostgreSQL", level: 80 },
    { name: "MongoDB", level: 82 },
    { name: "SQLite", level: 78 }
  ]
};

export const projects = [
  {
    id: 1,
    title: "SOC Shield – Real-Time Intrusion Detection System",
    category: "Cybersecurity",
    description: "Deployed Suricata IDS/IPS integrated with ELK Stack for centralized log monitoring, alert correlation, and threat visualization.",
    longDescription: "Deploys a robust Suricata intrusion detection and prevention system (IDS/IPS) integrated with the ELK Stack (Elasticsearch, Logstash, Kibana) for centralized log management and threat visualization. Authored custom Suricata rules, performed live packet capture & protocol analysis using Wireshark, and built a Flask REST API backend for alert processing with Telegram bot notifications and a React dashboard for geolocation attack mapping.",
    tech: ["Suricata", "Wireshark", "ELK Stack", "Python (Flask)", "React", "MongoDB", "Linux"],
    color: "from-cyan-500 to-blue-600",
    icon: "🛡️",
    live: "#",
    github: "https://github.com/infantakash210705",
    featured: true
  },
  {
    id: 2,
    title: "Cyber Guard Analyzer – Hybrid Threat Analysis",
    category: "Cybersecurity",
    description: "Engineered a hybrid threat analysis platform for static and dynamic analysis of suspicious files and URLs, complete with sandbox execution.",
    longDescription: "A dynamic and static threat intelligence analysis platform designed to inspect suspicious files and URLs. Features automatic sandbox execution using Puppeteer for behavioral analysis, local threat intelligence storage with SQLite, and automated PDF security reports detailing scan results, Nmap scan findings, and vulnerability scoring.",
    tech: ["Python", "Puppeteer", "SQLite", "Linux", "Nmap", "REST APIs"],
    color: "from-purple-500 to-indigo-600",
    icon: "🔍",
    live: "#",
    github: "https://github.com/infantakash210705",
    featured: true
  },
  {
    id: 3,
    title: "Auto IP Changer with Map Visualization",
    category: "Full Stack",
    description: "Automated IP rotation using Tor for privacy-focused network analysis, integrated with real-time interactive mapping.",
    longDescription: "An automated privacy-focused network tool that rotates IP addresses utilizing Tor. Integrates real-time IP geolocation visualization using interactive Leaflet mapping, networking APIs, and a custom user interface.",
    tech: ["Tor", "Leaflet", "JavaScript", "Python", "Networking APIs", "HTML", "CSS", "Linux"],
    color: "from-emerald-500 to-teal-600",
    icon: "🌐",
    live: "#",
    github: "https://github.com/infantakash210705",
    featured: true
  }
];

export const education = [
  {
    year: "Sep 2023 – Present",
    degree: "B.Tech Information Technology",
    institution: "Rathinam Technical Campus",
    location: "Coimbatore, Tamil Nadu",
    grade: "CGPA: 8.79 (ongoing)",
    highlights: ["Full-Stack Development", "SOC Monitoring & SIEM", "Threat Analysis & intrusion detection"],
    icon: "🎓"
  },
  {
    year: "June 2022 – Mar 2023",
    degree: "Higher Secondary Certificate (12th)",
    institution: "Sri Visweswara Vidyalaya Matric Hr Sec School",
    location: "Coimbatore, Tamil Nadu",
    grade: "Score: 72.8%",
    highlights: ["Computer Science", "Mathematics", "Physics"],
    icon: "📚"
  },
  {
    year: "June 2020 – Mar 2021",
    degree: "Secondary School Certificate (10th)",
    institution: "Sri Visweswara Vidyalaya Matric Hr Sec School",
    location: "Coimbatore, Tamil Nadu",
    grade: "Score: 100%",
    highlights: ["Academic Excellence", "Science & Mathematics"],
    icon: "🏫"
  }
];

export const certifications = [
  {
    title: "Google Cybersecurity Professional",
    issuer: "Google / Coursera",
    date: "2024",
    color: "from-blue-500 to-cyan-500",
    icon: "🔐",
    link: "#"
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "ISC2",
    date: "2024",
    color: "from-indigo-500 to-purple-500",
    icon: "🛡️",
    link: "#"
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "AWS Academy / AWS Skill Builder",
    date: "2024",
    color: "from-orange-500 to-amber-500",
    icon: "☁️",
    link: "#"
  },
  {
    title: "Network Security",
    issuer: "Cisco Networking Academy",
    date: "2024",
    color: "from-blue-600 to-blue-800",
    icon: "🌐",
    link: "#"
  },
  {
    title: "SOC Core Certified",
    issuer: "Cisco",
    date: "2024",
    color: "from-rose-500 to-red-500",
    icon: "🎯",
    link: "#"
  },
  {
    title: "HTML, CSS, JavaScript",
    issuer: "Coursera",
    date: "2023",
    color: "from-yellow-500 to-orange-500",
    icon: "🎨",
    link: "#"
  }
];

export const achievements = [
  { label: "Projects Built", value: 10, suffix: "+" },
  { label: "Certifications", value: 6, suffix: "" },
  { label: "GitHub Repos", value: 15, suffix: "+" },
  { label: "LeetCode Solved", value: 200, suffix: "+" }
];

export const chatbotResponses = {
  "who is akash": "Infant Akash W is a B.Tech Information Technology student at Rathinam Technical Campus (CGPA: 8.79) graduating in 2027. He is a passionate Full Stack Developer and Cybersecurity enthusiast with experience in SOC monitoring, SIEM operations (Splunk & ELK Stack), and building secure, scalable applications like SOC Shield and Cyber Guard Analyzer.",
  "technologies": "Akash is skilled in:\n🛡️ Cybersecurity: IDS/IPS, SIEM (Splunk, ELK Stack), Threat Detection, Incident Response, Log Analysis, Packet Analysis\n🛠️ Security Tools: Suricata, Wireshark, Nmap, Kali Linux, Ettercap, GitHub\n💻 Programming: Java, C, Python, JavaScript, DSA in Java, Problem-Solving\n🌐 Web/Backend: HTML5, CSS3, React.js, REST APIs, Flask, Node.js\n🗄️ Databases: PostgreSQL, MongoDB, SQLite",
  "projects": "Here are Akash's primary resume projects:\n1. 🛡️ SOC Shield — Real-Time Intrusion Detection with Suricata & ELK Stack\n2. 🔍 Cyber Guard Analyzer — Static & dynamic threat sandbox analysis platform\n3. 🌐 Auto IP Changer — Tor IP rotation with Leaflet interactive mapping\n\nClick on the Projects section to explore them!",
  "resume": "You can download Akash's resume by clicking the 'Download CV' button in the hero section! It includes his skills, projects, certifications, and education details.",
  "contact": "You can reach Akash through:\n📧 Email: infantakash260@gmail.com\n📞 Phone: +91 88707 05148\n💼 LinkedIn: linkedin.com/in/w-infant-akash-32767b2aa\n🐙 GitHub: github.com/infantakash210705\n💬 WhatsApp: +91 88707 05148",
  "cybersecurity": "Akash is deeply interested in cybersecurity! He's trained in:\n🛡️ Splunk and ELK Stack for security monitoring & log analysis\n🔐 Suricata for intrusion detection and custom rule writing\n🎯 Security monitoring, incident response, packet capture (Wireshark) & network scanning (Nmap)\n\nHe holds Google Cybersecurity, ISC2 Foundations, and Cisco Networking & SOC credentials.",
  "career goals": "Akash's career goals are:\n🎯 Short-term: Secure a remote or on-site SOC Analyst or Full Stack Developer role\n🚀 Mid-term: Build security automation tools bridging full-stack and cyber defense\n🌟 Long-term: Grow into a Security Architect leading secure system design and automation",
  "default": "I'm Infant AI Assistant! I can help you learn about Akash's:\n• Background & skills\n• Novi Tech Internship\n• SOC Shield & other projects\n• Certifications & LeetCode profile\n• Contact information & resume\n\nTry asking: 'Who is Akash?', 'Show projects', or 'How to contact Akash'"
};
