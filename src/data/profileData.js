// Single source of truth for portfolio content.
// Text that changes by language lives in { en, es } pairs.

export const profileData = {
  personal: {
    name: 'Pablo Bernal',
    brandName: 'Figure0ut',
    title: 'Software Engineer & Full Stack Developer',
    email: 'pablobernalg.c@gmail.com',
    github: 'https://github.com/Figure0ut',
    linkedin: 'https://www.linkedin.com/in/pablobernal-dev/',
    location: 'Medellín, Colombia',
  },
  summary: {
    en: 'Full-stack developer and software engineering student in Medellín, Colombia. I work with React, Java/Spring Boot and Python, and I speak English at C2 level.',
    es: 'Desarrollador full stack y estudiante de Ingeniería de Software en Medellín, Colombia. Trabajo con React, Java/Spring Boot y Python, y hablo inglés nivel C2.',
  },
  projects: [
    {
      id: 'stock-ai',
      title: 'StockAI',
      tagline: {
        en: 'Inventory management with AI restock predictions',
        es: 'Gestión de inventario con predicciones de reabastecimiento por IA',
      },
      problem: {
        en: 'Inventory was tracked by hand with no central record, so products ran out before anyone reordered them.',
        es: 'El inventario se llevaba a mano y sin un registro central, así que los productos se agotaban antes de que alguien los volviera a pedir.',
      },
      solution: {
        en: 'A web app that centralizes stock, reads consumption trends with Gemini, estimates when each product will run out and drafts the purchase order.',
        es: 'Una aplicación web que centraliza el stock, analiza el consumo con Gemini, estima cuándo se agota cada producto y prepara la orden de compra.',
      },
      stack: ['React 19', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Gemini', 'Vercel'],
      liveDemo: 'https://stock-ai-phi-beryl.vercel.app/',
      github: 'https://github.com/Figure0ut/StockAI',
    },
    {
      id: 'zenika-club',
      title: 'Zénika Club',
      tagline: {
        en: 'Management system for a gym and academy',
        es: 'Sistema de gestión para un gimnasio y academia',
      },
      problem: {
        en: 'An outdated platform split member and payment data across tools and slowed down the front desk.',
        es: 'Una plataforma vieja tenía los datos de socios y pagos repartidos y hacía lenta la atención en recepción.',
      },
      solution: {
        en: 'Built a desktop app from scratch to replace it, and migrated the existing data without losing records.',
        es: 'Construí desde cero una aplicación de escritorio que la reemplazó y migré los datos existentes sin perder registros.',
      },
      stack: ['React', 'Electron', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
      clientWork: true,
    },
    {
      id: 'la-parrillita-pos',
      title: 'La Parrillita de Pepe',
      tagline: {
        en: 'Point of sale for a restaurant in Costa Rica',
        es: 'Punto de venta para un restaurante en Costa Rica',
      },
      problem: {
        en: 'Sales and stock didn’t match, and orders piled up at peak hours.',
        es: 'Las ventas y el inventario no cuadraban, y los pedidos se acumulaban en horas pico.',
      },
      solution: {
        en: 'Led the backend of a POS that logs every sale in real time, discounts inventory automatically and generates daily reports.',
        es: 'Lideré el backend de un POS que registra cada venta en tiempo real, descuenta inventario automáticamente y genera reportes diarios.',
      },
      stack: ['Python', 'Django REST Framework', 'PostgreSQL', 'React', 'Heroku'],
      clientWork: true,
    },
  ],
  // Newest first
  experience: [
    {
      role: { en: 'Help Desk Support Specialist (L1)', es: 'Especialista de soporte Help Desk (L1)' },
      company: 'Lean Tech',
      place: { en: 'Remote', es: 'Remoto' },
      period: { en: 'Oct 2026 – now', es: 'Oct 2026 – hoy' },
      description: {
        en: 'Level 1 support for a US transportation management software (TMS) built on Salesforce. I handle mostly EDI tickets: triage, troubleshooting and documented escalations.',
        es: 'Soporte nivel 1 para un software estadounidense de gestión de transporte (TMS) construido sobre Salesforce. Atiendo sobre todo tickets de EDI: clasificación, diagnóstico y escalamientos documentados.',
      },
    },
    {
      role: { en: 'Bilingual interpreter', es: 'Intérprete bilingüe' },
      company: 'Teleperformance',
      place: { en: 'Remote', es: 'Remoto' },
      period: { en: 'Apr – Oct 2026', es: 'Abr – Oct 2026' },
      description: {
        en: 'Consecutive English–Spanish interpretation for medical, banking and accounting calls, where accuracy matters.',
        es: 'Interpretación consecutiva inglés–español en llamadas médicas, bancarias y contables, donde la precisión importa.',
      },
    },
    {
      role: { en: 'Full-stack developer', es: 'Desarrollador full stack' },
      company: 'Zénika Club',
      place: { en: 'Caucasia, Colombia', es: 'Caucasia, Colombia' },
      period: { en: 'Mar – Jun 2026', es: 'Mar – Jun 2026' },
      description: {
        en: 'Designed and built the club’s management system to replace its legacy platform.',
        es: 'Diseñé y construí el sistema de gestión del club para reemplazar su plataforma anterior.',
      },
    },
    {
      role: { en: 'Customer service agent', es: 'Agente de servicio al cliente' },
      company: 'iQor',
      place: { en: 'Medellín, Colombia', es: 'Medellín, Colombia' },
      period: { en: 'Oct 2025 – Jan 2026', es: 'Oct 2025 – Ene 2026' },
      description: {
        en: 'Walmart customer line, 100+ calls a day, with average handle time under 3:30 and CSAT above 97%.',
        es: 'Línea de clientes de Walmart, más de 100 llamadas al día, con tiempo promedio bajo 3:30 y CSAT sobre 97%.',
      },
    },
    {
      role: { en: 'Backend developer', es: 'Desarrollador backend' },
      company: 'La Parrillita de Pepe',
      place: { en: 'Costa Rica (remote)', es: 'Costa Rica (remoto)' },
      period: { en: 'Oct 2024 – Aug 2025', es: 'Oct 2024 – Ago 2025' },
      description: {
        en: 'Led the backend of the restaurant’s POS and its inventory integration.',
        es: 'Lideré el backend del POS del restaurante y su integración con inventario.',
      },
    },
  ],
  tools: [
    { group: { en: 'Backend', es: 'Backend' }, items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Django REST Framework'] },
    { group: { en: 'Frontend', es: 'Frontend' }, items: ['React', 'JavaScript', 'Tailwind CSS', 'Electron'] },
    { group: { en: 'Data & AI', es: 'Datos e IA' }, items: ['PostgreSQL', 'SQLite', 'SQLAlchemy', 'Gemini API'] },
    { group: { en: 'Ops & support', es: 'Ops y soporte' }, items: ['Git', 'Docker', 'Vercel', 'Salesforce', 'EDI X12'] },
  ],
  education: [
    {
      degree: { en: 'B.S. Software Engineering', es: 'Ingeniería de Software' },
      institution: 'Tecnológico de Antioquia',
      period: { en: '2026 – now', es: '2026 – hoy' },
    },
    {
      degree: { en: 'Systems Engineering (coursework)', es: 'Ingeniería de Sistemas e Informática (estudios)' },
      institution: 'Universidad Nacional de Colombia',
      period: { en: '2024 – 2025', es: '2024 – 2025' },
    },
  ],
  certifications: [
    { name: 'EF SET English Certificate, 76/100 (C2)', issuer: 'EF SET', year: '2025' },
    { name: 'B2 First, C1 result (highest possible)', issuer: 'Cambridge Assessment', year: '2023' },
    { name: 'Introduction to Data Science in Python', issuer: 'University of Michigan', year: '2025' },
    { name: 'Cloud Architecture', issuer: 'Talento Tech (Universidad de Antioquia)', year: '2025' },
    { name: 'Cisco HTML', issuer: 'Cisco', year: '2026' },
    { name: 'Cybersecurity', issuer: 'IAEA', year: '2024' },
  ],
}
