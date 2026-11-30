

/* ========== NAV LINKS ========== */
export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'skills', title: 'Stack' },
  { id: 'projects', title: 'Work' },
  { id: 'certifications', title: 'Credentials' },
  { id: 'experience', title: 'Experience' },
  { id: 'contact', title: 'Contact' },
];

/* ========== HERO TYPING LINES ========== */
export const typingLines = [
  'I build scalable web applications',
  'I design secure backend systems',
  'I integrate AI into modern web apps',
];

/* ========== ABOUT ========== */
export const aboutText =
  'Full Stack Software Engineer and Computer Science student with 8.6 CGPA. Team Lead at Obrive Industries building high-throughput GPS ingestion with NestJS, Socket.IO, Redis, and multi-LLM AI swarm architectures. Experienced in zero-downtime Linux deployments and production web applications.';

/* ========== SKILLS ========== */
export const skillCategories = [
  {
    title: 'Backend',
    color: '#22d3ee',
    skills: [
      { name: 'Node.js', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { name: 'NestJS', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg' },
      { name: 'Express.js', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
      { name: 'REST APIs', icon: null, image: null },
      { name: 'Socket.IO', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg' },
      { name: 'Microservices', icon: null, image: null },
      { name: 'JWT Auth', icon: null, image: 'https://picperf.io/https://jwt.io/img/pic_logo.svg' },
      { name: 'OAuth 2.0', icon: null, image: null },
    ],
  },
  {
    title: 'Frontend',
    color: '#818cf8',
    skills: [
      { name: 'React.js', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { name: 'Next.js 15', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
      { name: 'Tailwind CSS', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'HTML5', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      { name: 'Vite', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vite/vite-original.svg' },
      { name: 'SPA Dev', icon: null, image: null },
    ],
  },
  {
    title: 'Programming',
    color: '#a855f7',
    skills: [
      { name: 'TypeScript', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
      { name: 'JavaScript', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      { name: 'Python', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
      { name: 'C++', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
      { name: 'C', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
      { name: 'SQL', icon: null, image: null },
    ],
  },
  {
    title: 'Database & Cloud',
    color: '#10b981',
    skills: [
      { name: 'PostgreSQL', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
      { name: 'Redis', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
      { name: 'Prisma', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg' },
      { name: 'Firebase', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
      { name: 'SQL', icon: null, image: null },
    ],
  },
  {
    title: 'DevOps & AI',
    color: '#ec4899',
    skills: [
      { name: 'Docker', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
      { name: 'GitHub Actions', icon: null, image: null },
      { name: 'CI/CD', icon: null, image: null },
      { name: 'Linux', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
      { name: 'Nginx', icon: null, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg' },
      { name: 'PM2', icon: null, image: null },
      { name: 'Vercel', icon: null, image: null },
      { name: 'Gemini API', icon: null, image: null },
      { name: 'Whisper API', icon: null, image: null },
      { name: 'MediaPipe', icon: null, image: null },
    ],
  },
];

/* ========== PROJECTS ========== */
export const projects = [
  {
    title: 'Present AI',
    subtitle: 'AI Video Pipeline & Coaching Platform',
    role: 'Role: AI Developer & Pipeline Architect',
    outcome: 'Outcome: built real-time video evaluation pipeline scoring speech, confidence, eye contact, and emotion',
    descriptionBullets: [
      'Built an AI video pipeline with FFmpeg, Whisper speech-to-text, MediaPipe gaze analysis, and Gemini coaching feedback',
      'Scored confidence, speech clarity, eye contact, and facial expression; generated personalized session reports',
      'Client-side media preprocessing using FFmpeg.wasm to reduce bandwidth and server computing costs',
    ],
    description:
      'Built an AI video pipeline with FFmpeg, Whisper speech-to-text, MediaPipe gaze analysis, and Gemini coaching feedback. Scored confidence, speech clarity, eye contact, and facial expression; generated personalized session reports.',
    tags: ['React 18', 'Firebase', 'Gemini API', 'Whisper API', 'MediaPipe', 'FFmpeg'],
    features: [
      'Filler word and speech clarity detection',
      'Eye-contact and facial expression analysis',
      'Gemini-powered personalized presenter feedback',
      'Client-side media processing with FFmpeg',
    ],
    slug: 'present-ai',
    caseStudy: {
      overview: 'Present AI is a video analysis platform designed to help users improve their public speaking skills. By recording a presentation, the system analyzes multiple aspects of the user\'s performance and provides a comprehensive score and actionable feedback.',
      architecture: 'The frontend is built with React 18 and uses Firebase for authentication and media storage. The core processing pipeline utilizes FFmpeg running client-side via WebAssembly to extract audio and video frames. Audio is processed by the Whisper API for Speech-to-Text, analyzing filler words and clarity. Video frames are analyzed using MediaPipe for eye-contact and facial expression tracking. The final metrics are sent to the Gemini API, which acts as an AI coach to generate personalized feedback.',
      challenges: 'One of the biggest challenges was handling large video files in the browser without crashing the tab or requiring massive server-side computing power. Additionally, syncing the audio transcripts from Whisper with the video timestamps from MediaPipe required precise timing logic.',
      solutions: 'We solved the processing bottleneck by utilizing FFmpeg.wasm, allowing us to downsample and extract only the necessary audio and frames directly in the browser before sending them to the APIs. This drastically reduced bandwidth and server costs. For the timing sync, we built a custom event-loop that correlated Whisper\'s word-level timestamps with MediaPipe\'s frame index.'
    },
    github: 'https://github.com/Yashveersir/AI-Presentation-Evaluator',
    demo: 'https://presentai-eval-yash2026.web.app/',
    featured: true,
    color: '#10b981',
    images: [
      '/project-images/present-ai.png',
    ]
  },
  {
    title: 'TaskFlow',
    subtitle: 'Real-Time Multi-Tenant Kanban Board',
    role: 'Role: Full-Stack Engineer',
    outcome: 'Outcome: sub-100ms real-time collaboration with zero-downtime CI/CD deployments',
    descriptionBullets: [
      'Built a multi-tenant real-time Kanban board with Socket.IO latency under 100 ms',
      'Automated Docker CI/CD deployments to Vercel and Render via GitHub Actions with zero downtime',
      'Engineered optimistic UI drag-and-drop state reconciliation with WebSocket events',
    ],
    description:
      'Built a multi-tenant real-time Kanban board with Socket.IO latency under 100 ms. Automated Docker CI/CD deployments to Vercel and Render via GitHub Actions with zero downtime.',
    tags: ['TypeScript', 'MERN', 'Socket.IO', 'Docker', 'JWT', 'GitHub Actions'],
    features: [
      'Multi-team workspace system with invite codes',
      'Real-time Kanban board with drag & drop',
      'Dashboard with priority-based analytics',
      'JWT authentication & data isolation',
    ],
    slug: 'taskflow',
    caseStudy: {
      overview: 'TaskFlow is a production-ready task management system built during my internship at Vaidsys Technologies. It facilitates multi-tenant collaboration, allowing different teams to manage their sprints using a real-time Kanban board with invite-based workspace access.',
      architecture: 'The application is a MERN stack monolithic architecture (MongoDB, Express, React, Node.js). The UI is built with React and styled using Tailwind CSS for a clean, responsive layout. The core real-time functionality is powered by Socket.io, which syncs drag-and-drop events across all connected clients instantly. Authentication and data isolation are managed via JWT, ensuring users can only access their authorized workspaces.',
      challenges: 'Managing real-time state across multiple clients was highly complex. When a user dragged a task from "To Do" to "Done", we needed to instantly update their UI for a snappy experience (Optimistic UI), while ensuring the server validated the move and broadcasted it to all other users without causing race conditions or state desyncs.',
      solutions: 'We implemented a robust event-sourcing model over WebSockets. Drag actions instantly update the local React state, while a queued event is sent to the Node.js server. The server acts as the single source of truth, updating MongoDB and broadcasting a strict state-diff to other clients. If the server rejects the move, the local client rolls back the state.'
    },
    github: 'https://github.com/Yashveersir/Task-Manager',
    demo: 'https://task-manager-theta-ten-91.vercel.app/',
    featured: true,
    color: '#a855f7',
    images: [
      '/project-images/taskflow-dashboard.png',
    ]
  },
  {
    title: 'Green Valley Farm',
    subtitle: 'Full-Stack E-Commerce Platform',
    role: 'Role: Full-Stack Developer',
    outcome: 'Outcome: passwordless OTP authentication and 35%+ frontend performance gain',
    descriptionBullets: [
      'Built a production e-commerce platform with OTP passwordless authentication; improved frontend performance by 35%+',
      'Integrated Razorpay and UPI payments; developed an admin dashboard that reduced manual operations by 50%',
      'Implemented atomic database transactions to eliminate concurrent overselling',
    ],
    description:
      'Built a production e-commerce platform with OTP passwordless authentication; improved frontend performance by 35%+. Integrated Razorpay and UPI payments; developed an admin dashboard that reduced manual operations by 50%.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Razorpay', 'JWT', 'OTP authentication'],
    features: [
      'OTP-based passwordless authentication system',
      'Real-time inventory management with atomic locks',
      'Razorpay and UPI checkout integration',
      'Admin dashboard with operation analytics',
    ],
    slug: 'green-valley-farm',
    caseStudy: {
      overview: 'Green Valley Farm is a full-stack e-commerce solution tailored for agricultural and poultry sales. It digitizes the ordering process, replacing manual tracking with a robust web platform that features live inventory updates and secure customer onboarding.',
      architecture: 'The platform is built with Next.js and Node.js connected to a PostgreSQL database. Authentication is handled via an OTP-based flow (no passwords required), ensuring high security and zero friction. Razorpay and UPI payments handle transaction lifecycles smoothly with automated order state transitions.',
      challenges: 'A major issue was "overselling" — multiple customers trying to purchase the last remaining batch of poultry simultaneously. Another challenge was ensuring the authentication flow was simple enough for users who might not be tech-savvy.',
      solutions: 'To solve the overselling issue, we implemented database-level locking and atomic transactions in PostgreSQL, ensuring that inventory checks and deductions happen in a single, uninterrupted operation. For authentication, we opted for a passwordless OTP flow, which proved to be highly effective for customer conversion.'
    },
    github: 'https://github.com/Yashveersir/green-valley-farm',
    demo: 'https://www.green-valley-farm.online/',
    featured: true,
    color: '#22d3ee',
    images: [
      '/project-images/green-valley-home.png',
    ]
  },
  {
    title: 'Ledger System',
    subtitle: 'Secure Financial REST API',
    role: 'Role: Backend API Engineer',
    outcome: 'Outcome: enabled secure transfers with automated transactional notifications',
    descriptionBullets: [
      'JWT + bcrypt authentication for protected account access',
      'Fund transfer endpoints with validation and safety checks',
      'Automated email alerts for transaction confirmations',
    ],
    description:
      'Secure transaction REST API with JWT authentication, bcrypt password hashing, fund transfer system, and automated email notifications for every transaction.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt'],
    features: [
      'JWT authentication + bcrypt',
      'Fund transfer system',
      'Email notifications',
      'Transaction history',
    ],
    slug: 'ledger-system',
    caseStudy: {
      overview: 'The Ledger System is a secure financial REST API designed to handle protected account access, fund transfers, and automated transactional notifications. It acts as the backbone for a hypothetical banking or wallet application.',
      architecture: 'Built strictly as a backend service using Node.js, Express, and MongoDB. Security is paramount, so all passwords are hashed using bcrypt, and API access is secured via JWT. The core ledger logic is written as a series of modular controllers that validate balances, handle concurrent transfers, and emit events to a notification service that triggers email alerts (via Nodemailer) for transaction confirmations.',
      challenges: 'Financial systems cannot tolerate errors or partial updates. If a transfer deducts money from User A but fails before crediting User B, the funds are lost. Additionally, validating inputs to prevent negative transfers or overflow attacks was critical.',
      solutions: 'We utilized MongoDB ACID transactions to ensure that fund transfers are atomic — either the entire transfer succeeds, or the whole operation is rolled back, guaranteeing zero data inconsistency. We also implemented strict input validation middleware (using Joi) to sanitize all incoming requests before they ever touch the database logic.'
    },
    github: 'https://github.com/Yashveersir/Backend-Ledger',
    demo: 'https://backend-ledger-8to4.onrender.com/',
    featured: true,
    color: '#818cf8',
    images: [
      '/project-images/ledger-service.png',
    ]
  },
];

/* ========== CERTIFICATIONS ========== */
export const certifications = [
  {
    title: 'Getting Started with Cybersecurity',
    issuer: 'IBM SkillsBuild',
    icon: '🛡️',
    color: '#22d3ee',
    pdf: '/Certificates/IBMDesign20260412-32-7ulru8.pdf',
  },
  {
    title: 'Introduction to Generative AI Studio',
    issuer: 'Google Cloud',
    icon: '✨',
    color: '#a855f7',
    pdf: '/Certificates/Introduction to Generative AI Studio.pdf',
  },
  {
    title: 'Machine Learning Using Python',
    issuer: 'Certified Course',
    icon: '📊',
    color: '#ec4899',
    pdf: '/Certificates/Machine Learning Using Python.pdf',
  },
  {
    title: 'Web Development',
    issuer: 'Certified Course',
    icon: '🌐',
    color: '#818cf8',
    pdf: '/Certificates/Web Development.pdf',
  },
  {
    title: 'Building with Anthropic Claude API',
    issuer: 'Anthropic',
    icon: '🤖',
    color: '#6366f1',
    pdf: '/Certificates/certificate-znoyvs2n5q2r-1775826374.pdf',
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    icon: '🧠',
    color: '#8b5cf6',
    pdf: '/Certificates/certificate-c68gypmwnzzt-1775841599.pdf',
  },
  {
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    icon: '🔗',
    color: '#06b6d4',
    pdf: '/Certificates/certificate-bokp7k3o2iyj-1775908001.pdf',
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    icon: '⚙️',
    color: '#818cf8',
    pdf: '/Certificates/certificate-yosa54h7rs8j-1775907608.pdf',
  },
  {
    title: 'Introduction to Claude Cowork',
    issuer: 'Anthropic',
    icon: '🤝',
    color: '#a855f7',
    pdf: '/Certificates/certificate-63yr7aeyor49-1775828172.pdf',
  },
  {
    title: 'Introduction to Subagents',
    issuer: 'Anthropic',
    icon: '🔀',
    color: '#6366f1',
    pdf: '/Certificates/certificate-zp2ipvowitrq-1775908588.pdf',
  },
  {
    title: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    icon: '🎯',
    color: '#ec4899',
    pdf: '/Certificates/certificate-tj5bskd2nxy5-1775908530.pdf',
  },
  {
    title: 'Introduction to Computer Use',
    issuer: 'Anthropic',
    icon: '🖥️',
    color: '#8b5cf6',
    pdf: '/Certificates/certificate-znzvj3m672fp-1775841173.pdf',
  },
  {
    title: 'AI Fluency for Students',
    issuer: 'Anthropic',
    icon: '🎓',
    color: '#06b6d4',
    pdf: '/Certificates/certificate-9ktqp6zwn5xo-1775908457.pdf',
  },
  {
    title: 'Full Stack Developer Internship',
    issuer: 'Uptoskills',
    icon: '🏆',
    color: '#10b981',
    pdf: '/Certificates/Uptoskills_Internship_Certificate.pdf',
  },
];

/* ========== EXPERIENCE / RESPONSIBILITY ========== */
export const experiences = [
  {
    title: 'Full Stack Developer Intern, Team Lead',
    organization: 'Obrive Industries Private Limited',
    description:
      'Leading ObCrew’s real-time GPS tracking and ObPark backend modules, building brain.obrive.com multi-LLM swarm, and managing zero-downtime AlmaLinux VPS infrastructure.',
    achievements: [
      'Led ObCrew’s OB-Map team, building real-time GPS ingestion with NestJS, Socket.IO, and Redis.',
      'Built ObPark’s backend within ObCrew, integrating booking, customer, crew, and payment modules with PostgreSQL.',
      'Built Brain swarm (brain.obrive.com) with multi-LLM key rotation, Razorpay billing, and Obrive’s design system.',
      'Shipped CRM, attendance, and security fixes across obrive.com/obrive.in; architected 200+ routes for JEF Techno/JEF UAE, adding sitemaps and hreflang for AI search.',
      'Managed an AlmaLinux VPS, resolved P1 outages, patched PHP CVEs, and deployed with PM2/Nginx without downtime.',
    ],
    icon: '⚡',
    date: 'Sep 2026 – Present',
    color: '#22d3ee',
  },
  {
    title: 'Full Stack Developer Intern',
    organization: 'Uptoskills',
    description:
      'Engineered full-stack features and scalable web solutions, building responsive frontend interfaces, REST API endpoints, and database interactions.',
    achievements: [
      'Developed responsive full-stack modules with modern frontend frameworks and Node.js backend services.',
      'Designed and integrated RESTful APIs with structured data validation and optimized query flows.',
      'Demonstrated exemplary technical proficiency, analytical problem solving, and professional teamwork.',
    ],
    icon: '💻',
    date: 'May 2026 – Aug 2026',
    color: '#10b981',
    certificate: '/Certificates/Uptoskills_Internship_Certificate.pdf',
  },
  {
    title: 'Software Developer Intern',
    organization: 'Yuga Yatra Retail (OPC) Pvt. Ltd.',
    description:
      'Engineered client-facing retail web modules using Cursor AI and Firebase Studio, driving rapid sprint execution and performance improvements.',
    achievements: [
      'Built and shipped 3 responsive, client-facing modules using Cursor AI and Firebase Studio.',
      'Reduced development iteration time by 40% through AI-assisted workflows and agile sprint collaboration.',
      'Collaborated with cross-functional teams to drive production delivery.',
    ],
    icon: '🚀',
    date: 'Apr 2026 – Jun 2026',
    color: '#8b5cf6',
    certificate: '/Certificates/Yuga_Yatra_Internship_Certificate.png',
  },
  {
    title: 'Full-Stack Development Intern',
    organization: 'Vaidsys Technologies',
    description:
      'Built TaskFlow — a real-time multi-team task management system with WebSocket-powered Kanban board, multi-tenant workspace architecture, and JWT authentication. Deployed on Vercel + Render.',
    achievements: [
      'Designed modular workspace APIs for team-level data isolation.',
      'Built drag-and-drop status flow with real-time socket events.',
      'Shipped production deployment on Vercel + Render.',
    ],
    icon: '💼',
    date: 'Apr 2026 – May 2026',
    color: '#6366f1',
    certificate: '/Certificates/Vaidsys_Internship_Certificate.pdf',
  },
  {
    title: 'Peer Mentor',
    organization: 'CodeBird Coding Club',
    description:
      'Mentored 20+ students in data structures, algorithms, and full-stack development through guided workshops and contest prep.',
    achievements: [
      'Mentored 20+ students in DSA and MERN through technical workshops.',
      'Ran coding practice sessions with guided problem breakdowns and contest strategy.',
      'Supported beginners in building real-world full-stack applications.',
    ],
    icon: '👨‍💻',
    date: 'Ongoing',
    color: '#06b6d4',
  },
  {
    title: 'Hostel Representative',
    organization: 'University Institute of Technology, BU',
    description:
      'Elected representative organizing institutional events, student welfare initiatives, and logistics for over 100 residents.',
    achievements: [
      'Organized large-scale events and cultural initiatives for 100+ students.',
      'Liaised between student body and administration to coordinate operations.',
      'Managed residential facility improvements and student representation.',
    ],
    icon: '🏛️',
    date: 'Ongoing',
    color: '#f59e0b',
  },
  {
    title: 'NSS Volunteer',
    organization: 'National Service Scheme',
    description:
      'Participated in community service initiatives, social awareness campaigns, and regional development programs.',
    achievements: [
      'Contributed to regional health, education, and digital literacy awareness campaigns.',
      'Coordinated volunteer activities and on-ground logistics for community drives.',
      'Supported social welfare events with event coordination and execution.',
    ],
    icon: '🤝',
    date: 'Ongoing',
    color: '#ec4899',
  },
];

/* ========== SOCIAL LINKS ========== */
export const socialLinks = {
  github: 'https://github.com/Yashveersir',
  linkedin: 'https://www.linkedin.com/in/yashveer-singh-41bb36280',
  email: 'work.yashveersingh@gmail.com',
  phone: '+91 8873394750',
};
