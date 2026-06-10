import { Code2, Database, Layout, Server, Settings, Terminal } from "lucide-react";

export const data = {
  name: "Kunal Umap",
  title: "Software Developer",
  email: "kunalgumap@gmail.com",
  phone: "+91 9657330840",
  socials: {
    linkedin: "#",
    github: "#",
    leetcode: "#"
  },
  summary: "Software Developer with 1.2 years of experience specializing in building scalable and secure Full-stack solutions using React, Java, Spring Boot, Microservices and RESTful APIs. Experienced in system modernization and performance optimization. Skilled in database design (Oracle), and Agile delivery of enterprise-grade software.",
  skills: [
    {
      category: "Languages",
      items: ["Java", "SQL", "JavaScript", "Python"],
      icon: Terminal
    },
    {
      category: "Backend",
      items: ["Spring Boot", "Spring Security", "REST APIs", "Microservices", "Multithreading"],
      icon: Server
    },
    {
      category: "Database",
      items: ["Oracle (PL/SQL)", "MySQL", "MongoDB"],
      icon: Database
    },
    {
      category: "Tools & DevOps",
      items: ["Git", "Linux", "AWS", "Docker"],
      icon: Settings
    },
    {
      category: "Concepts",
      items: ["Data Structures & Algorithms", "Batch Processing", "DB Optimization", "Event-Driven Systems", "Distributed Systems"],
      icon: Code2
    }
  ],
  experience: [
    {
      company: "Tata Consultancy Services",
      role: "Software Development Engineer",
      duration: "Jan 2025 - Present",
      location: "Mumbai",
      points: [
        "Migrated legacy COBOL banking services to distributed Java Spring Boot microservices by reverse-engineering 15+ years of undocumented business logic.",
        "Built standardized REST APIs with centralized error handling, reducing execution time by 40%.",
        "Designed and maintained independent Spring Boot microservices handling 300K+ daily customer requests.",
        "Implemented asynchronous event-driven processing using Apache Kafka to achieve <100ms average response time.",
        "Resolved critical production issues in tax and interest processing systems ensuring accurate calculations and high reliability.",
        "Diagnosed and resolved database deadlocks and row-level locking reducing execution time by 20% and improving stability."
      ]
    },
    {
      company: "Zuttoo Technologies Pvt. Ltd.",
      role: "Software Intern - Startup",
      duration: "March 2024 - Sept 2024",
      location: "Virtual",
      points: [
        "Contributed to SaaS supply chain management platform using React and TypeScript.",
        "Developed backend services using NestJS and PostgreSQL for scalable microservices.",
        "Worked with AWS services including SES, RDS, Amplify, S3, and Jenkins for CI/CD.",
        "Participated in user story creation, schema design, and high-level architecture decisions."
      ]
    },
    {
      company: "Ksham Innovation Pvt. Ltd.",
      role: "Software Intern - Startup",
      duration: "March 2023 - Feb 2024",
      location: "Amravati, Maharashtra",
      points: [
        "Led a team of 4 engineers to build a POC integrating Raspberry Pi, Python, YOLO, and DeepFace for real-time detection.",
        "Developed end-to-end MVP of an assistive communication device using ESP32 microcontrollers.",
        "Built company website using React and Sass, improving UI responsiveness.",
        "Developed sign-language-to-speech conversion solution using Python, TensorFlow, and Teachable Machine."
      ]
    }
  ],
  projects: [
    {
      title: "MEDI TRACK",
      tech: "MERN Stack, Python, Flask, Streamlit",
      description: "Healthcare monitoring application for diabetic patient tracking and medical record management, integrating Flask-based APIs, React.js and MongoDB for efficient data handling.",
      link: "#"
    },
    {
      title: "MEETING WEBSITE",
      tech: "React.js, SASS, Redux, Node, Express, MongoDB, JWT",
      description: "Built a secure one-to-one meeting platform using React, Node.js, Express, MongoDB, and Redux with JWT authentication and Bcrypt encryption for enhanced application security.",
      link: "#"
    }
  ],
  education: {
    institution: "Government College of Engineering, Amravati",
    degree: "Bachelor of Technology in Electronics & Telecommunication",
    duration: "2020 - 2024",
    grade: "CGPA: 8.45/10"
  }
};
