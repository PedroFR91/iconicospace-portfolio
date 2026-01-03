import {
  Layers,
  Atom,
  Triangle,
  Braces,
  Server,
  Route,
  Database,
  Cloud,
  Box,
  Shield,
  Workflow,
  Sparkles,
  Palette,
  type LucideIcon,
} from "lucide-react";

// ==================== HERO ====================
export const heroContent = {
  greeting: "Hola, soy",
  name: "Pedro",
  brandName: "iconicospace",
  brandTagline: "La mente creativa detrás de",
  title: "Full-Stack Developer",
  subtitle: "& Tech Architect",
  description:
    "Soy Pedro, el fundador de iconicospace. Transformo ideas en productos digitales premium, combinando código limpio con diseño excepcional para crear experiencias web únicas.",
  cta: {
    primary: {
      text: "Ver proyectos",
      href: "#projects",
    },
    secondary: {
      text: "Contactar",
      href: "#contact",
    },
  },
  image: "/profile-placeholder.jpg", // Reemplazar con tu imagen
};

// ==================== SATELLITES / SKILLS ====================
export interface Satellite {
  id: string;
  name: string;
  icon: LucideIcon;
  ring: 1 | 2 | 3;
  tooltip: string;
  color?: "primary" | "silver";
  // Extended info for detail view
  level: number; // 1-100
  yearsExperience: number;
  description: string;
  relatedProjects: string[]; // project IDs
  connections: string[]; // related skill IDs for connection lines
}

export const satellites: Satellite[] = [
  // Ring 1 - Core
  {
    id: "fullstack",
    name: "Full-Stack",
    icon: Layers,
    ring: 1,
    tooltip: "Desarrollo end-to-end de aplicaciones",
    color: "primary",
    level: 95,
    yearsExperience: 6,
    description:
      "Dominio completo del ciclo de desarrollo, desde el diseño de arquitectura hasta el despliegue en producción. Capacidad para liderar proyectos técnicos de principio a fin.",
    relatedProjects: ["editorial-platform", "automation-system"],
    connections: ["react", "nodejs", "typescript"],
  },
  {
    id: "react",
    name: "React",
    icon: Atom,
    ring: 1,
    tooltip: "Interfaces rápidas y escalables",
    color: "primary",
    level: 92,
    yearsExperience: 5,
    description:
      "Desarrollo de SPAs y aplicaciones complejas con React. Hooks avanzados, Context API, optimización de rendimiento y patrones de diseño modernos.",
    relatedProjects: ["editorial-platform", "dashboard-analytics"],
    connections: ["nextjs", "typescript", "uiux"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    icon: Triangle,
    ring: 1,
    tooltip: "SSR, SSG y edge computing",
    color: "silver",
    level: 90,
    yearsExperience: 4,
    description:
      "Aplicaciones con Server-Side Rendering, Static Site Generation, API Routes y App Router. Optimización SEO y rendimiento web.",
    relatedProjects: ["editorial-platform", "landing-pages"],
    connections: ["react", "typescript", "aws"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: Braces,
    ring: 1,
    tooltip: "Código tipado y mantenible",
    color: "primary",
    level: 94,
    yearsExperience: 5,
    description:
      "Tipado estricto, generics avanzados, decoradores y patrones de diseño. Código más seguro, documentado y fácil de mantener.",
    relatedProjects: ["editorial-platform", "api-backend", "automation-system"],
    connections: ["react", "nodejs", "nextjs"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: Server,
    ring: 1,
    tooltip: "APIs y servicios backend",
    color: "silver",
    level: 91,
    yearsExperience: 6,
    description:
      "Desarrollo de APIs RESTful, microservicios, websockets y sistemas en tiempo real. Gestión de procesos asíncronos y escalabilidad.",
    relatedProjects: ["api-backend", "automation-system"],
    connections: ["express", "typescript", "postgresql"],
  },
  // Ring 2 - Infra + Data
  {
    id: "express",
    name: "Express",
    icon: Route,
    ring: 2,
    tooltip: "APIs RESTful robustas",
    color: "silver",
    level: 88,
    yearsExperience: 5,
    description:
      "Arquitectura de APIs escalables, middlewares personalizados, autenticación JWT/OAuth y documentación con Swagger.",
    relatedProjects: ["api-backend"],
    connections: ["nodejs", "postgresql", "security"],
  },
  {
    id: "sql",
    name: "SQL",
    icon: Database,
    ring: 2,
    tooltip: "Diseño y optimización de bases de datos",
    color: "primary",
    level: 85,
    yearsExperience: 6,
    description:
      "Diseño de esquemas, queries complejas, optimización de índices, procedimientos almacenados y migraciones.",
    relatedProjects: ["api-backend", "dashboard-analytics"],
    connections: ["postgresql", "nodejs"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    icon: Database,
    ring: 2,
    tooltip: "Bases de datos relacionales avanzadas",
    color: "silver",
    level: 86,
    yearsExperience: 5,
    description:
      "Configuración avanzada, replicación, JSON/JSONB, extensiones y optimización de rendimiento en producción.",
    relatedProjects: ["api-backend", "editorial-platform"],
    connections: ["sql", "aws", "docker"],
  },
  {
    id: "aws",
    name: "AWS",
    icon: Cloud,
    ring: 2,
    tooltip: "Deploy, S3, RDS, CI/CD",
    color: "primary",
    level: 82,
    yearsExperience: 4,
    description:
      "EC2, S3, RDS, Lambda, CloudFront, Route53. Arquitecturas serverless y tradicionales con alta disponibilidad.",
    relatedProjects: ["editorial-platform", "api-backend"],
    connections: ["docker", "security", "automation"],
  },
  {
    id: "docker",
    name: "Docker",
    icon: Box,
    ring: 2,
    tooltip: "Containerización y DevOps",
    color: "silver",
    level: 84,
    yearsExperience: 4,
    description:
      "Docker Compose, multi-stage builds, optimización de imágenes y orquestación de contenedores en producción.",
    relatedProjects: ["editorial-platform", "api-backend", "automation-system"],
    connections: ["aws", "nodejs", "automation"],
  },
  // Ring 3 - Diferenciadores
  {
    id: "security",
    name: "Ciberseguridad",
    icon: Shield,
    ring: 3,
    tooltip: "Buenas prácticas y hardening",
    color: "primary",
    level: 78,
    yearsExperience: 3,
    description:
      "OWASP Top 10, autenticación segura, encriptación, auditorías de código y hardening de infraestructura.",
    relatedProjects: ["api-backend", "editorial-platform"],
    connections: ["aws", "express", "nodejs"],
  },
  {
    id: "automation",
    name: "Automatización",
    icon: Workflow,
    ring: 3,
    tooltip: "Workflows y procesos optimizados",
    color: "silver",
    level: 88,
    yearsExperience: 4,
    description:
      "CI/CD pipelines, scripts de automatización, GitHub Actions, testing automatizado y despliegues sin downtime.",
    relatedProjects: ["automation-system", "editorial-platform"],
    connections: ["docker", "aws", "ai"],
  },
  {
    id: "ai",
    name: "IA / LLMs",
    icon: Sparkles,
    ring: 3,
    tooltip: "Integraciones y automatización inteligente",
    color: "primary",
    level: 80,
    yearsExperience: 2,
    description:
      "Integración de OpenAI, Claude, modelos locales. Prompting avanzado, RAG, fine-tuning y automatización con IA.",
    relatedProjects: ["automation-system", "ai-tools"],
    connections: ["automation", "nodejs", "fullstack"],
  },
  {
    id: "uiux",
    name: "UI/UX",
    icon: Palette,
    ring: 3,
    tooltip: "Diseño centrado en el usuario",
    color: "silver",
    level: 82,
    yearsExperience: 5,
    description:
      "Diseño de interfaces intuitivas, sistemas de diseño, accesibilidad WCAG, prototipos en Figma y design systems.",
    relatedProjects: [
      "editorial-platform",
      "dashboard-analytics",
      "landing-pages",
    ],
    connections: ["react", "nextjs", "fullstack"],
  },
];

// ==================== TIMELINE ====================
export interface TimelineItem {
  id: string;
  date: string;
  year: string;
  role: string;
  company: string;
  type: "work" | "project" | "education";
  description: string;
  achievements: string[];
  technologies: string[];
}

export const timelineItems: TimelineItem[] = [
  {
    id: "current",
    date: "Actualidad",
    year: "2025",
    role: "Full-Stack Developer & Tech Lead",
    company: "Freelance / Proyectos Propios",
    type: "work",
    description:
      "Liderando el desarrollo de productos digitales completos, desde la arquitectura hasta el despliegue en producción.",
    achievements: [
      "Desarrollo de plataforma editorial SaaS con 500+ usuarios activos",
      "Reducción del 60% en tiempo de carga mediante optimización",
      "Implementación de CI/CD automatizado con GitHub Actions",
      "Arquitectura serverless que redujo costes en un 40%",
    ],
    technologies: ["React", "Next.js", "Node.js", "AWS", "Docker"],
  },
  {
    id: "project-2024",
    date: "Enero 2024",
    year: "2024",
    role: "Tech Lead",
    company: "Startup Fintech",
    type: "work",
    description:
      "Liderazgo técnico en el desarrollo de una aplicación de gestión financiera con integraciones bancarias.",
    achievements: [
      "Arquitectura de microservicios para 10K+ transacciones/día",
      "Integración con 5 APIs bancarias diferentes",
      "Sistema de autenticación OAuth2 + 2FA",
      "Dashboard de analytics en tiempo real",
    ],
    technologies: ["TypeScript", "PostgreSQL", "Redis", "AWS Lambda"],
  },
  {
    id: "project-2023",
    date: "Marzo 2023",
    year: "2023",
    role: "Senior Full-Stack Developer",
    company: "Agencia Digital",
    type: "work",
    description:
      "Desarrollo de aplicaciones web para clientes enterprise con requisitos de alta disponibilidad.",
    achievements: [
      "Migración de legacy a stack moderno (99.9% uptime)",
      "Implementación de testing automatizado (+80% coverage)",
      "Mentoría a equipo de 4 desarrolladores junior",
      "Documentación técnica y procesos de desarrollo",
    ],
    technologies: ["React", "Express", "MySQL", "Docker", "Jenkins"],
  },
  {
    id: "education",
    date: "2018 - 2022",
    year: "2022",
    role: "Grado en Ingeniería Informática",
    company: "Universidad",
    type: "education",
    description:
      "Formación especializada en desarrollo de software, algoritmos y arquitectura de sistemas.",
    achievements: [
      "Especialización en Ingeniería del Software",
      "Proyecto fin de grado: Sistema de IA para análisis predictivo",
      "Participación en hackathons y competiciones",
      "Prácticas en empresa tecnológica",
    ],
    technologies: ["Java", "Python", "C++", "SQL", "Machine Learning"],
  },
];

// ==================== PROJECTS ====================
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  technologies: string[];
  categories: string[];
  size: "large" | "medium" | "small";
  links: {
    demo?: string;
    repo?: string;
    caseStudy?: boolean;
  };
  caseStudy?: {
    challenge: string;
    solution: string;
    results: string[];
  };
}

export const projects: Project[] = [
  {
    id: "editorial-platform",
    title: "Plataforma Editorial SaaS",
    description:
      "Sistema completo de gestión editorial con editor colaborativo, generación de PDFs y pasarela de pagos.",
    longDescription:
      "Desarrollo integral de una plataforma que permite a profesionales del sector sanitario publicar y vender sus obras. Incluye editor de texto enriquecido, generación automática de certificados, sistema de pagos con Stripe y panel de administración.",
    image: "/projects/editorial-1.jpg",
    images: [
      "/projects/editorial-1.jpg",
      "/projects/editorial-2.jpg",
      "/projects/editorial-3.jpg",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "Stripe",
      "Docker",
    ],
    categories: ["Frontend", "Backend", "AWS"],
    size: "large",
    links: {
      demo: "https://demo.example.com",
      caseStudy: true,
    },
    caseStudy: {
      challenge:
        "Crear una plataforma que simplifique el proceso de publicación para autores no técnicos, manteniendo estándares profesionales de calidad.",
      solution:
        "Desarrollé un sistema modular con editor WYSIWYG, generación automática de PDFs con plantillas personalizables, y un flujo de pago integrado que gestiona tanto compras puntuales como suscripciones.",
      results: [
        "500+ usuarios activos en los primeros 6 meses",
        "2000+ documentos generados",
        "98% de satisfacción en encuestas",
        "Tiempo de publicación reducido de días a minutos",
      ],
    },
  },
  {
    id: "ai-automation",
    title: "Sistema de Automatización con IA",
    description:
      "Herramienta que integra LLMs para automatizar procesos de análisis y generación de contenido.",
    longDescription:
      "Plataforma que utiliza modelos de lenguaje para automatizar tareas repetitivas, análisis de documentos y generación de informes personalizados.",
    image: "/projects/ai-1.jpg",
    images: ["/projects/ai-1.jpg", "/projects/ai-2.jpg"],
    technologies: ["Python", "OpenAI API", "FastAPI", "React", "Redis"],
    categories: ["IA", "Backend", "Automatización"],
    size: "medium",
    links: {
      demo: "https://demo.example.com",
      repo: "https://github.com/example",
      caseStudy: true,
    },
    caseStudy: {
      challenge:
        "Reducir el tiempo dedicado a tareas de análisis manual que consumían +20 horas semanales.",
      solution:
        "Implementé un pipeline de procesamiento con GPT-4 que analiza documentos, extrae información clave y genera informes estructurados automáticamente.",
      results: [
        "85% reducción en tiempo de procesamiento",
        "Precisión del 94% en extracción de datos",
        "ROI positivo en el primer mes",
      ],
    },
  },
  {
    id: "ecommerce",
    title: "E-commerce Headless",
    description:
      "Tienda online con arquitectura headless, CMS y optimización de conversión.",
    longDescription:
      "E-commerce moderno con separación completa entre frontend y backend, permitiendo máxima flexibilidad y rendimiento.",
    image: "/projects/ecommerce-1.jpg",
    images: ["/projects/ecommerce-1.jpg", "/projects/ecommerce-2.jpg"],
    technologies: ["Next.js", "Shopify API", "Tailwind", "Vercel"],
    categories: ["Frontend", "Backend"],
    size: "medium",
    links: {
      demo: "https://demo.example.com",
    },
  },
  {
    id: "dashboard",
    title: "Dashboard Analytics",
    description:
      "Panel de control con visualizaciones en tiempo real y reportes personalizados.",
    longDescription:
      "Dashboard interactivo para visualización de KPIs, con gráficos dinámicos y exportación de informes.",
    image: "/projects/dashboard-1.jpg",
    images: ["/projects/dashboard-1.jpg"],
    technologies: ["React", "D3.js", "Node.js", "MongoDB"],
    categories: ["Frontend", "Backend"],
    size: "small",
    links: {
      repo: "https://github.com/example",
    },
  },
  {
    id: "devops-infra",
    title: "Infraestructura Cloud",
    description:
      "Arquitectura serverless en AWS con CI/CD automatizado y monitorización.",
    longDescription:
      "Diseño e implementación de infraestructura cloud escalable con terraform, pipelines de despliegue y alertas.",
    image: "/projects/devops-1.jpg",
    images: ["/projects/devops-1.jpg"],
    technologies: ["AWS", "Terraform", "Docker", "GitHub Actions"],
    categories: ["AWS", "Automatización"],
    size: "small",
    links: {
      caseStudy: true,
    },
    caseStudy: {
      challenge:
        "Migrar de infraestructura tradicional a cloud reduciendo costes y mejorando escalabilidad.",
      solution:
        "Arquitectura serverless con Lambda, API Gateway, y RDS con auto-scaling. CI/CD con GitHub Actions y monitorización con CloudWatch.",
      results: [
        "40% reducción en costes de infraestructura",
        "Despliegues automáticos en <5 minutos",
        "99.99% de disponibilidad",
      ],
    },
  },
  {
    id: "mobile-app",
    title: "App Móvil React Native",
    description:
      "Aplicación multiplataforma con funcionalidades offline y sincronización.",
    longDescription:
      "App móvil para iOS y Android con soporte offline, notificaciones push y sincronización en background.",
    image: "/projects/mobile-1.jpg",
    images: ["/projects/mobile-1.jpg"],
    technologies: ["React Native", "TypeScript", "Firebase", "Redux"],
    categories: ["Frontend"],
    size: "small",
    links: {
      demo: "https://demo.example.com",
    },
  },
];

export const projectCategories = [
  "Todos",
  "Frontend",
  "Backend",
  "AWS",
  "IA",
  "Automatización",
];

// ==================== CONTACT ====================
export const contactContent = {
  title: "¿Tienes un proyecto en mente?",
  subtitle: "Hablemos",
  description:
    "Estoy disponible para proyectos freelance, colaboraciones y oportunidades de empleo. Si tienes una idea que quieres hacer realidad, me encantaría escucharte.",
  form: {
    namePlaceholder: "Tu nombre",
    emailPlaceholder: "tu@email.com",
    messagePlaceholder: "¿En qué puedo ayudarte?",
    submitText: "Enviar mensaje",
    successMessage: "¡Mensaje enviado! Te responderé lo antes posible.",
    errorMessage: "Hubo un error. Por favor, intenta de nuevo.",
  },
  social: {
    linkedin: "https://linkedin.com/in/tuusuario",
    github: "https://github.com/tuusuario",
    email: "contacto@iconicospace.com",
  },
  cta: "También puedes escribirme directamente a",
};

// ==================== NAVIGATION ====================
export const navItems = [
  { id: "home", label: "Inicio", href: "#home" },
  { id: "timeline", label: "Experiencia", href: "#timeline" },
  { id: "projects", label: "Proyectos", href: "#projects" },
  { id: "contact", label: "Contacto", href: "#contact" },
];

// ==================== FOOTER ====================
export const footerContent = {
  copyright: `© ${new Date().getFullYear()} iconicospace. Todos los derechos reservados.`,
  tagline: "Diseñado y desarrollado con ❤️ por Pedro",
};
