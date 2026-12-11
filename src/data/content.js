/**
 * ALL editable site content lives in this file.
 * Replace anything in [brackets] with your real details.
 * Nothing else in the codebase needs to change for a basic content update.
 */

export const profile = {
  name: 'Anand P',
  initials: 'Zuid',
  role: 'Computer Science Engineer',
  image: '/profile.jpg',
  headline: {
    line1: 'Anand P',
  },
  lede:
    'A Computer Science Engineering student working across web and app development, with a growing focus on cybersecurity and interface design — currently based in Kerala, India.',
  location: 'Kerala, India',
  degree: 'B.Tech, Computer Science Engineering',
  currentlyLearning: 'Dart and Flutter for mobile app development',
  openTo: 'Internships & Full-Time Opportunities',
  email: 'anandp8678@gmail.com',
  github: 'https://github.com/[username]',
  linkedin: 'https://linkedin.com/in/[username]',
}

export const about = [

  "I'm Anand P, a Computer Science graduate from Ilahia College of Engineering and Technology, Kerala, India. I enjoy building full-stack web applications and using technology to solve real-world problems. I like creating solutions that are efficient and reliable, but also simple, intuitive, and enjoyable to use.",

  "My interests go beyond web development — I'm also exploring app development, cybersecurity, and UI/UX design. I enjoy experimenting with new technologies and learning through hands-on projects. Working with peers on different projects has also helped me develop strong communication, leadership, teamwork, and problem-solving skills, and taught me that building good products is as much about collaboration as it is about code.",

  "Currently, I'm working as a Software Engineer Intern at Mints Global, where I'm gaining hands-on industry experience and working on real-world projects. I'm continuously learning, improving my development skills, and looking for opportunities to build meaningful solutions, collaborate with good people, and take on new challenges.",

]

export const passions = [
  {
    index: '01',
    title: 'Web Development',
    icon: 'web',
    description:
      'Building responsive full-stack web apps with clean REST APIs, role-based access, and reliable databases.',
    tags: ['React', 'Angular', 'Django', 'Node.js'],
  },
  {
    index: '02',
    title: 'App Development',
    icon: 'app',
    description:
      'Crafting cross-platform mobile experiences with smooth navigation, clean state flow, and cloud-backed features.',
    tags: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    index: '03',
    title: 'Cybersecurity',
    icon: 'security',
    description:
      'Exploring secure coding, access control, and system hardening to keep web and backend workflows resilient.',
    tags: ['Auth & RBAC', 'Linux', 'App Security'],
  },
  {
    index: '04',
    title: 'UI/UX Design',
    icon: 'design',
    description:
      'Designing intuitive interfaces with clear visual hierarchy, accessible contrast, and purposeful interaction.',
    tags: ['Figma', 'Design Systems', 'Responsive UI'],
  },
]

export const skills = {
  Frontend: ['HTML', 'CSS', 'React', 'Angular', 'Tailwind CSS','JavaScript'],
  'Backend & Databases': ['Django','Node.js', 'MongoDB', 'Firebase', 'MySQL'],
  'Programming Languages': [ 'Python','Java','C', 'Dart'],
  'Tools & Platforms': ['Git', 'GitHub', 'VS Code', 'Figma', 'Linux', 'Flutter'],
}

export const experience = [
  {
    role: 'Software Engineer Intern',
    company: 'MINTS GLOBAL',
    duration: '[JULY 2026 - PRESENT]',
    responsibilities: [
      'Contributed to the development and enhancement of ERP systems by modifying existing functionalities and implementing new features to support business operations. Developed Shield Desk, a web application using React, Node.js, HTML, and CSS, with a focus on building responsive user interfaces and integrating frontend and backend components. Gained hands-on experience in full-stack application development, system customization, and working with modern web technologies in a professional software development environment.'
    ],
    tech: ['React', 'Node.js', 'Git','Golang'],
  },
  {
    role: 'Front-End Developer Intern',
    company: 'NeST Digital, Kochi',
    duration: 'MARCH 2025 — APRIL 2025',
    responsibilities: ['Developed responsive user interfaces for eKart web applications using Angular and integrated REST APIs to fetch and display dynamic content including products and recipes. Designed responsive UI components, implemented routing, and optimized navigation using modular Angular structures. Completed the Industry Immersion Program on Frontend Application Development using Angular, earning a certification from NeST Digital.'],
    tech: ['Angular', 'HTML', 'CSS', 'Rest APIs','Bootstrap'],
  },
  {
    role: 'Full Stack Web Development Using Python Intern (Online)',
    company: 'STEM ROBOTICS',
    duration: 'MAY 2023',
    responsibilities: ['Completed a 7-day online internship focused on Full Stack Web Development using Python, gaining foundational exposure to web development concepts, tools, and collaborative workflows in a virtual learning environment.'],
    tech: ['Python', 'Django','React'],
  },
]

export const projects = [
  {
  
tag: '01 · Web App',
icon: 'web',
number: 'Project 01',
name: 'CuraZone',
description: 'CuraZone is a smart healthcare web application designed to simplify medicine purchasing and prescription management. It helps users manage prescriptions, organize medicines, and access healthcare-related services through an interactive and user-friendly interface.',
problem: 'CuraZone was developed to make medicine purchasing and prescription management more convenient by reducing the effort required to manually read prescriptions, organize medicine details, and find relevant healthcare services.',
features: ['Prescription upload with OCR-based medicine extraction', 'Automatic medicine list generation for easier ordering', 'Medicine reminders and chatbot assistance', 'Nearby healthcare center discovery'],
tech: ['HTML', 'CSS', 'JavaScript', 'Django', 'MySQL', 'OCR technology'],
codeUrl: '#',
demoUrl: '#',

  },
  {
    tag: '02 · Web App',
icon: 'web',
number: 'Project 02',
name: 'Hostel Management System',
description: 'A web-based Hostel Management System developed to simplify hostel operations and improve communication between students, wardens, and parents. The platform provides a centralized system for managing daily hostel activities through a responsive and user-friendly interface.',
problem: 'The system was designed to address the challenges of managing hostel operations manually by providing a centralized platform for attendance, complaints, room allocation, fee monitoring, and notices while improving transparency and communication.',
features: ['Attendance tracking and monitoring', 'Complaint and room allocation management', 'Fee monitoring and notice management', 'Secure role-based access for students, wardens, and parents'],
contribution: 'Developed the web application and implemented key hostel management modules, including attendance tracking, complaint management, room allocation, fee monitoring, and notice management, while designing a responsive interface and secure role-based access system.',
tech: ['Django', 'Python', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
codeUrl: '#',
  },
  {
    tag: '03 · AI Web App',
icon: 'web',
number: 'Project 03',
name: 'EduSync',
description: 'EduSync is a full-stack AI-powered chatbot web application designed to provide users with intelligent, real-time conversational assistance. It combines a modern responsive interface with a Django REST backend and Google Gemini API integration for an interactive chat experience.',
problem: 'EduSync was developed to provide an accessible and interactive AI-powered platform that enables users to communicate with an intelligent chatbot while maintaining conversations and delivering responses seamlessly through a full-stack web application.',
features: ['AI-powered real-time chatbot using Google Gemini API', 'Persistent chat history with auto-scrolling conversations', 'Typing indicators and responsive chat interface', 'Multi-page navigation with RESTful API integration'],
contribution: 'Developed the full-stack application by building the responsive React.js frontend, implementing RESTful APIs using Django REST Framework, integrating the Google Gemini API for AI-generated responses, and implementing interactive chat features such as persistent history, typing indicators, and auto-scrolling.',
tech: ['React.js', 'Django REST Framework', 'Python', 'Google Gemini API'],
codeUrl: '#',
  },
]

export const works = [
  {
    category: 'Open source',
    title: '[Contribution name]',
    note: '[One line on what you fixed or added, and to which project.]',
    year: '[20XX]',
  },
  {
    category: 'Freelance',
    title: '[Project or client name]',
    note: '[One line on the work — a build, a design, a fix.]',
    year: '[20XX]',
  },
  {
    category: 'College',
    title: '[Hackathon / tech fest / workshop]',
    note: '[One line on your role and the outcome.]',
    year: '[20XX]',
  },
  {
    category: 'Design',
    title: '[Design work]',
    note: '[One line on what you designed and for whom.]',
    year: '[20XX]',
  },
]

export const education = [
  {
    level: 'College',
    years: '[2022 — 2026]',
    name: 'Ilahia College of Engineering and Technology',
    course: 'B.Tech, Computer Science Engineering',
    meta: ['CGPA 7.73'],
    description: 'Completed B.Tech in Computer Science Engineering, developing strong programming, problem-solving, and technical skills through academic coursework and practical learning experiences.',
  },
  {
    level: 'Plus One / Plus Two',
    years: '[2020 — 2022]',
    name: 'SNVHSS, N.R City, Idukki',
    course: 'Science stream',
    meta: ['90%'],
    description: 'Completed Higher Secondary education in Biology Science with a focus on Mathematics, Physics, and Chemistry.',
  },
  {
    level: '10th',
    years: '[20XX]',
    name: 'SNVHSS, N.R City, Idukki',
    course: null,
    meta: ['98%'],
    description: 'Completed secondary education with strong performance in core subjects and extracurricular activities.',
  },
]

export const certifications = [
  { name: 'Programming in Java NPTEL', issuer: 'IIT Kharagpur', date: '[Month Year]', url: '#' },
  { name: 'Programming in Python', issuer: 'Udemy', date: '[Month Year]', url: '#' },
  { name: 'Front End Application Development using Angular', issuer: 'NeST Digital Academy', date: '[Month Year]', url: '#' },
]

export const languagesKnown = ['English', 'Malayalam', 'Hindi','Tamil']
export const hobbies = ['Football', 'Gaming', 'Driving','Traveling'] // add strings like 'Photography', 'Chess', etc.

export const navLinks = [
  { href: '#passions', label: 'Focus' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
]

/** Returns true when a URL is populated and not a template placeholder. */
export function isValidUrl(url) {
  return Boolean(url && url !== '#' && !url.includes('[') && !url.includes(']'))
}

/** Returns true when text contains no unreplaced [placeholder] brackets. */
export function isFilledText(value) {
  return Boolean(value && !value.includes('[') && !value.includes(']'))
}
