export const projectCategories = [
  'All',
  'Full Stack',
  'AI & Computer Vision',
  'Backend & Web Systems',
];

export const projectsList = [
  {
    id: 'banking-simulator',
    order: '01',
    name: 'Banking Simulator with Transaction Rollback',
    subtitle: 'ACID-Compliant RESTful Banking Application',
    category: 'Backend & Web Systems',
    githubUrl: 'https://github.com/ausarkardarshan-oss/Banking-Simulator-with-Transaction-Rollback',
    liveDemoUrl: null,
    technologies: ['Node.js', 'Express.js', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A banking simulation application that supports account operations and transaction management through REST APIs.',
    features: [
      'Account management',
      'Banking transactions',
      'REST API integration',
      'Transaction rollback',
      'Database transaction handling',
    ],
    architectureDetails: {
      overview:
        'Built with a Node.js and Express.js REST API backed by SQLite, paired with an HTML, CSS, and JavaScript single-page interface. Focuses on atomic balance updates and safe transaction rollback handling.',
      implementedHighlights: [
        'Session-based user authentication with password hashing (bcryptjs) and profile endpoints',
        'Customer and account CRUD operations with real-time balance tracking',
        'Deposit, withdrawal, transfer, and explicit transaction rollback workflows',
        'SQLite database transaction management enforcing ACID consistency',
      ],
      structureNote: 'Repository layout: backend/ (Express server, routes, SQLite schema) and frontend/ (SPA UI).',
    },
  },
  {
    id: 'vehicle-analytics',
    order: '02',
    name: 'Vehicle Analytics',
    subtitle: 'Real-Time AI Video & Traffic Analysis Pipeline',
    category: 'AI & Computer Vision',
    githubUrl: 'https://github.com/ausarkardarshan-oss/vehicle-analytics',
    liveDemoUrl: null,
    technologies: ['Python', 'OpenCV', 'YOLO', 'Computer Vision'],
    description:
      'An AI-based vehicle analytics project that analyzes video footage and detects vehicles using computer vision techniques.',
    features: [
      'Vehicle detection',
      'Video analysis',
      'Vehicle tracking and analytics',
      'Vehicle classification',
      'Visual detection information',
    ],
    architectureDetails: {
      overview:
        'An end-to-end vehicle analytics pipeline utilizing Python, OpenCV, and YOLOv8n for vehicle detection and classification, paired with pure-NumPy SORT multi-object tracking and directional virtual line-crossing counters.',
      implementedHighlights: [
        'Automated vehicle detection and classification (Car, Motorcycle, Bus, Truck, Other) via YOLO + OpenCV',
        'Persistent tracking IDs across consecutive frames using a pure-NumPy SORT tracker',
        'HSV region-of-interest color estimation and directional line-crossing event counting',
        'Modular repository covering ai-engine, backend API, database layer, video-server, and dashboard frontend',
      ],
      structureNote: 'Repository layout: ai-engine/, backend/, database/, frontend/, video-server/, docker-compose.yml.',
    },
  },
  {
    id: 'healthpulse',
    order: '03',
    name: 'HealthPulse',
    subtitle: 'Patient, Doctor & Vital Signs Management System',
    category: 'Full Stack',
    githubUrl: 'https://github.com/ausarkardarshan-oss/HealthPulse',
    liveDemoUrl: null,
    technologies: ['Python', 'Django', 'MongoDB'],
    description:
      'A healthcare management application designed to manage patient information and healthcare-related activities.',
    features: [
      'Patient records',
      'Doctor dashboard',
      'Appointment management',
      'Vital signs management',
      'REST API integration',
    ],
    architectureDetails: {
      overview:
        'A modular Django healthcare web application backed by MongoDB, organized into domain-specific Django apps for accounts, patients, doctors, appointments, vitals, and notifications.',
      implementedHighlights: [
        'Dedicated modules for accounts, patients, doctors, appointments, and vital signs',
        'Doctor dashboard for monitoring patient records and scheduled consultations',
        'Structured vital signs logging and appointment workflow management',
        'REST API integration alongside Django templates and static assets',
      ],
      structureNote: 'Repository layout: healthpulse/ with modular apps (accounts, appointments, doctors, patients, vitals, notifications).',
    },
  },
  {
    id: 'civicvoice',
    order: '04',
    name: 'CivicVoice',
    subtitle: 'Citizen Complaint & Municipal Grievance Portal',
    category: 'Backend & Web Systems',
    githubUrl: 'https://github.com/ausarkardarshan-oss/CivicVoice',
    liveDemoUrl: null,
    technologies: ['CodeIgniter 4', 'PHP', 'MySQL', 'Bootstrap'],
    description:
      'A civic complaint management platform that allows citizens to submit complaints and monitor their progress.',
    features: [
      'User authentication',
      'Role-based access',
      'Complaint management',
      'Complaint status tracking',
      'Email notifications',
      'Dashboard',
    ],
    architectureDetails: {
      overview:
        'A unified grievance management application built on CodeIgniter 4 MVC, MySQL, and Bootstrap 5, routing citizens, department officers, and administrators through a role-aware dashboard.',
      implementedHighlights: [
        'Citizen signup, OTP verification, and role-based login for Citizens, Officers, and Admins',
        'Complaint submission with attachments, AJAX tracking, status logs, and feedback closure',
        'Officer workflow for updating complaint status, uploading resolution photos, and sending HTML email updates',
        'Admin controls for department/officer CRUD, complaint reassignment, and CSV export',
      ],
      structureNote: 'Repository layout: app/ (Controllers, Models, Migrations, Views), database_schema.sql, public/assets/.',
    },
  },
  {
    id: 'maac-ai-sign',
    order: '05',
    name: 'MAAC AI Sign',
    subtitle: 'Full-Stack Electronic Signature & Document Workflow Platform',
    category: 'Full Stack',
    githubUrl: 'https://github.com/ausarkardarshan-oss/maac-sign',
    liveDemoUrl: null,
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PDF-lib', 'Vite'],
    description:
      'A full-stack electronic signature and document workflow platform supporting PDF uploads, tokenized recipient signing requests, reusable templates, and a tamper-evident SHA-256 audit trail.',
    features: [
      'PDF upload & SHA-256 integrity hashing',
      'Tokenized signing requests & public sign portal',
      'Electronic signature capture & consent logging',
      'Reusable templates & sign forms',
      'Hash-chained audit trail & email notifications',
      'HTTP-only cookie session authentication',
    ],
    architectureDetails: {
      overview:
        'Built with a React.js (Vite) SPA frontend and a Node.js/Express/MongoDB (Mongoose) backend. Documents are stored outside the public web root with SHA-256 checksums, and PDFs are processed via pdf-lib.',
      implementedHighlights: [
        'Document-signing workflow: Upload PDF -> Create signing request with secure recipient tokens -> Recipient review & electronic signature capture -> Completed document state transition',
        'HTTP-only, SameSite strict session cookies with rate limiting and Helmet security headers',
        'Append-only hash-chained audit trail (previous_hash + entry_hash) tracking creation, review, and signing events',
        'Workspace pages for Overview, Documents, Requests, Templates, SignForms, Reports, Settings, and Public Signing',
      ],
      structureNote: 'Repository layout: frontend/ (React + Vite SPA) and backend/ (Express API, Mongoose models, pdf-lib, E2E tests).',
    },
  },
  {
    id: 'maac-ai-bug-tracking',
    order: '06',
    name: 'MAAC AI Bug Tracking',
    subtitle: 'AI-Assisted Bug Tracking & Automated Testing Lab SaaS',
    category: 'AI & Computer Vision',
    githubUrl: 'https://github.com/ausarkardarshan-oss/MAAC-AI-Bug-Tracking',
    liveDemoUrl: null,
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Playwright', 'Gemini AI'],
    description:
      'An AI-assisted bug tracking and software testing platform designed to identify bugs and help developers manage and resolve software issues.',
    features: [
      'Website testing using URL',
      'Project ZIP upload testing',
      'Automated testing using Playwright',
      'AI-assisted bug analysis',
      'Bug reporting and assignment',
      'Excel bug report export',
      'Email reporting',
      'Application Health Score',
      'Innovation and improvement suggestions',
    ],
    architectureDetails: {
      overview:
        'A multi-tenant QA and defect lifecycle platform combining a React + Vite + Tailwind frontend with an Express + MongoDB backend, Socket.IO real-time updates, and a dedicated Automated Testing Lab worker.',
      implementedHighlights: [
        'Live URL crawling and automated browser checks powered by Playwright and @axe-core/playwright',
        'Project ZIP upload extraction (yauzl), static analysis, Docker sandbox execution, and built-app Playwright testing',
        'Gemini AI (@google/genai) issue triage, duplicate detection, root-cause investigation, and improvement suggestions',
        'Excel export (ExcelJS), automated email reporting (Nodemailer), Application Health Score calculation, and bug auto-assignment',
      ],
      structureNote: 'Repository layout: bug-tracking-saas/client (React + Vite) and bug-tracking-saas/server (Express API, labWorker, services).',
    },
  },
  {
    id: 'product-catalog',
    order: '07',
    name: 'Product Catalog',
    subtitle: 'Laravel MVC E-Commerce Catalog & Admin Panel',
    category: 'Backend & Web Systems',
    githubUrl: 'https://github.com/ausarkardarshan-oss/Product_Catalog',
    liveDemoUrl: null,
    technologies: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    description:
      'A product catalog application for managing and displaying products.',
    features: [
      'Product management',
      'CRUD operations',
      'Product details',
      'Image uploads',
    ],
    architectureDetails: {
      overview:
        'A Laravel MVC + MySQL e-commerce catalog featuring a responsive Bootstrap 5 public storefront and a protected admin panel for managing products and categories.',
      implementedHighlights: [
        'Public catalog with category browsing, global search, filtering, pagination, and product detail views',
        'Admin authentication with dashboard overview for products, categories, and stock counts',
        'Full Product and Category CRUD backed by Eloquent ORM relationships',
        'Product image upload, replacement, and deletion via Laravel Storage',
      ],
      structureNote: 'Repository layout: Standard Laravel MVC structure (app/, database/, resources/, routes/, public/).',
    },
  },
];
