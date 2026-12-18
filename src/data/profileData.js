export const profileData = {
  personal: {
    name: 'Pablo Bernal',
    brandName: 'Figure0ut',
    handle: '@Figure0ut',
    title: 'Software Engineer & Full Stack Developer',
    email: 'pablobernalg.c@gmail.com',
    phone: '+57 3053140149',
    github: 'https://github.com/Figure0ut',
    linkedin: 'https://www.linkedin.com/in/pablobernal-dev/',
    location: 'Medellín, Colombia',
    englishLevel: 'C2 Proficient (EF SET) · Cambridge B2 First (C1, highest result)',
  },
  summary: {
    en: 'Full-Stack Developer & Software Engineering student known online as Figure0ut. Combining bilingual proficiency (English C2) and high-pressure domain experience with a passion for robust architectures (React, Java, Spring Boot, Python, FastAPI, Gemini AI).',
    es: 'Desarrollador Full-Stack y estudiante de Ingeniería de Software conocido como Figure0ut. Combinando dominio bilingüe (Inglés C2) y experiencia en alta presión con pasión por arquitecturas robustas (React, Java, Spring Boot, Python, FastAPI, Gemini AI).',
  },
  projects: [
    {
      id: 'stock-ai',
      title: 'StockAI — Centralized Inventory & Predictive AI',
      subtitle: 'Enterprise Inventory Analytics & AI Automated Restocking',
      liveDemo: 'https://stock-ai-phi-beryl.vercel.app/',
      github: 'https://github.com/Figure0ut/StockAI',
      problem: {
        en: 'The company had no centralized inventory tracking system, leading to high stockout rates, manual restocking errors, and unoptimized capital allocation.',
        es: 'La empresa carecía de un sistema centralizado de inventario, generando altas tasas de desabastecimiento, errores manuales de reabastecimiento y capital inmovilizado.',
      },
      solution: {
        en: 'Engineered a modern web platform integrating Gemini AI to analyze consumption trends, predict stockout timelines, and automate purchase orders.',
        es: 'Se diseñó una plataforma web moderna integrando Gemini AI para analizar tendencias de consumo, predecir tiempos de desabastecimiento y automatizar órdenes de compra.',
      },
      architecture: ['React 19', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Gemini AI', 'Vercel'],
      metrics: {
        en: 'Reduced inventory forecasting overhead and prevented stockouts in real-time.',
        es: 'Redujo el tiempo de proyección de inventario y previno desabastecimientos en tiempo real.',
      },
      badge: 'Featured Case Study',
    },
    {
      id: 'zenika-club',
      title: 'Zénika Club — Enterprise Management System',
      subtitle: 'Full-Stack Legacy Platform Migration & UX Redesign',
      liveDemo: '#',
      github: 'https://github.com/Figure0ut',
      problem: {
        en: 'Operational friction and data fragmentation caused by an outdated legacy platform, impacting daily customer service and administration.',
        es: 'Fricción operacional y fragmentación de datos causada por una plataforma heredada obsoleta, impactando la atención diaria y la administración.',
      },
      solution: {
        en: 'Developed a tailored management platform from scratch, eliminating legacy tech debt, optimizing database interactions, and implementing an intuitive UX.',
        es: 'Desarrollo integral de un sistema de gestión a la medida, eliminando deuda técnica, optimizando consultas y ofreciendo una UX intuitiva.',
      },
      architecture: ['React', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
      metrics: {
        en: 'Replaced legacy platform with 0% data loss and zero operational downtime.',
        es: 'Reemplazó la plataforma anterior con 0% pérdida de datos y cero tiempo de inactividad.',
      },
      badge: 'Enterprise Product',
    },
    {
      id: 'la-parrillita-pos',
      title: 'La Parrillita de Pepe — Tailored POS System',
      subtitle: 'Point of Sale & Real-time Loss Margin Reduction',
      liveDemo: '#',
      github: 'https://github.com/Figure0ut',
      problem: {
        en: 'Margin leaks regarding revenue, stock mismatching, and slow order processing during peak operational hours.',
        es: 'Márgenes de pérdida en ingresos, descalce de stock y lentitud en el procesamiento de pedidos durante horas pico.',
      },
      solution: {
        en: 'Led backend development of a custom POS system with tight inventory controls, real-time sales logging, and automated administrative reports.',
        es: 'Lideró el desarrollo backend de un sistema POS a la medida con control estricto de inventario, registro de ventas en tiempo real y reportes automáticos.',
      },
      architecture: ['Python', 'Django REST Framework', 'PostgreSQL', 'React', 'Heroku'],
      metrics: {
        en: 'Significantly reduced loss margins and enhanced administrative productivity.',
        es: 'Redujo significativamente los márgenes de pérdida y aumentó la productividad administrativa.',
      },
      badge: 'Production Backend',
    },
  ],
  experience: [
    {
      role: { en: 'IT Help Desk Support Specialist (L1)', es: 'Especialista de Soporte Help Desk (L1)' },
      company: 'Lean Tech — Remote',
      period: 'Oct 2026 – Present',
      description: {
        en: 'Level 1 technical support for a US-based transportation management software (TMS) client built on Salesforce. Focused on EDI-related tickets: triaging, troubleshooting and escalating with clear documentation.',
        es: 'Soporte técnico nivel 1 para un cliente estadounidense de software de gestión de transporte (TMS) sobre Salesforce. Enfocado en tickets de EDI: clasificación, diagnóstico y escalamiento con documentación clara.',
      },
      skills: ['EDI', 'Salesforce', 'Technical Support', 'Troubleshooting'],
    },
    {
      role: { en: 'Interpreter', es: 'Intérprete Bilingüe' },
      company: 'Teleperformance — Remote',
      period: 'Apr 2026 – Oct 2026',
      description: {
        en: 'Provided high-quality consecutive interpretation services for multiple industries including banking, medical, and accounting. Ensured maximum accuracy and assertiveness during critical messaging under high-pressure scenarios.',
        es: 'Interpretación consecutiva de alta calidad para banca, medicina y contabilidad. Garantiza máxima precisión y asertividad en llamadas críticas bajo alta presión.',
      },
      skills: ['Assertive Communication', 'English C2', 'High-Pressure Resolution', 'Medical & Technical Terms'],
    },
    {
      role: { en: 'Customer Service Agent', es: 'Agente de Servicio al Cliente' },
      company: 'iQor — Medellín, Colombia',
      period: 'Oct 2025 – Jan 2026',
      description: {
        en: 'Managed high-volume customer line for Walmart handling 100+ daily calls. Maintained top efficiency with an average handling time under 3:30 and a customer satisfaction (CSAT) score above 97%.',
        es: 'Gestión de línea de alto volumen para Walmart (+100 llamadas diarias). Tiempo promedio de atención por debajo de 3:30 y satisfacción del cliente (CSAT) superior al 97%.',
      },
      skills: ['Customer Relations', 'Metrics Optimization', 'Problem Solving'],
    },
    {
      role: { en: 'Full-Stack Developer', es: 'Desarrollador Full-Stack' },
      company: 'Zénika Club — Caucasia, Colombia',
      period: 'Mar 2026 – Jun 2026',
      description: {
        en: 'Developed a comprehensive tailored management system replacing and optimizing legacy platform infrastructure.',
        es: 'Desarrollo de un sistema de gestión a la medida para Zénika, reemplazando la infraestructura obsoleta anterior.',
      },
      skills: ['React', 'Spring Boot', 'Full-Stack Architecture', 'Database Migration'],
    },
    {
      role: { en: 'Back-End Developer', es: 'Desarrollador Back-End' },
      company: 'La Parrillita de Pepe — Costa Rica',
      period: 'Oct 2024 – Aug 2025',
      description: {
        en: 'Led development of a POS system with full inventory integration, reducing revenue loss margins and operational overhead.',
        es: 'Lideró el desarrollo backend de un sistema POS con integración total de inventario, reduciendo pérdidas y tiempo administrativo.',
      },
      skills: ['Python', 'Django REST Framework', 'POS Architecture', 'Inventory Integration'],
    },
  ],
  education: [
    {
      degree: { en: 'B.S. in Software Engineering', es: 'Pregrado en Ingeniería de Software' },
      institution: 'Tecnológico de Antioquia — Medellín, Colombia',
      period: 'Jan 2026 – Present',
    },
    {
      degree: { en: 'Systems Engineering Coursework', es: 'Estudios en Ingeniería de Sistemas' },
      institution: 'Universidad Nacional de Colombia — Medellín, Colombia',
      period: 'Jan 2024 – Dec 2025',
    },
  ],
  certifications: [
    { name: 'Cisco HTML', issuer: 'Cisco', year: '2026', badge: 'Web Ops' },
    { name: 'Cloud Architecture', issuer: 'Talento Tech (Universidad de Antioquia)', year: '2025', badge: 'Cloud' },
    { name: 'Introduction to Data Science in Python', issuer: 'University of Michigan', year: '2025', badge: 'Data' },
    { name: 'CyberSecurity Certification', issuer: 'IAEA', year: '2024', badge: 'Security' },
    { name: 'EF SET English Certificate 76/100 (C2 Proficient)', issuer: 'EF SET', year: '2025', badge: 'English C2' },
    { name: 'B2 First (C1 result, highest possible)', issuer: 'Cambridge Assessment', year: '2023', badge: 'English C1' },
  ],
}
