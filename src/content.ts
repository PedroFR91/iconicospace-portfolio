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
    id: "libros-infantiles-ia",
    title: "Libros Infantiles IA",
    description:
      "Genera cuentos personalizados con IA donde tu hijo es el protagonista. Ilustraciones únicas con DALL-E.",
    longDescription:
      "Plataforma SaaS que permite crear cuentos infantiles personalizados usando inteligencia artificial. Los padres suben una foto de su hijo, eligen el tema y estilo, y la IA genera un cuento completo con ilustraciones únicas. Sistema de créditos con Stripe, exportación a PDF profesional y servicio de impresión.",
    image: "/projects/libros-ia.jpg",
    images: ["/projects/libros-ia.jpg", "/projects/libros-ia-2.jpg"],
    technologies: [
      "Next.js 14",
      "OpenAI GPT-4",
      "DALL-E 3",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "NextAuth",
    ],
    categories: ["SaaS", "IA"],
    size: "large",
    links: {
      demo: "https://libros.iconicospace.com",
      caseStudy: true,
    },
    caseStudy: {
      challenge:
        "Los padres querían cuentos personalizados para sus hijos pero la creación manual era costosa y lenta.",
      solution:
        "IA generativa para crear historias y ilustraciones únicas en minutos, con sistema de créditos y exportación profesional.",
      results: [
        "Generación de libro completo en menos de 3 minutos",
        "Sistema de créditos con Stripe integrado",
        "Más de 500 libros generados en el primer mes",
      ],
    },
  },
  {
    id: "factory",
    title: "App Factory",
    description:
      "Fábrica automatizada de aplicaciones SaaS. Evaluación de ideas con IA y generación de código completo.",
    longDescription:
      "Sistema de generación automatizada de aplicaciones web. Las ideas pasan por un pipeline de evaluación con IA que analiza viabilidad, genera SEO, marketing, código base y despliega automáticamente. Tablero Kanban para seguimiento visual del proceso.",
    image: "/projects/factory.jpg",
    images: ["/projects/factory.jpg", "/projects/factory-2.jpg"],
    technologies: [
      "Next.js 14",
      "OpenAI GPT-4",
      "Docker",
      "Caddy",
      "Node.js",
      "AWS EC2",
    ],
    categories: ["Automatización", "IA", "Herramientas"],
    size: "large",
    links: {
      demo: "https://factory.iconicospace.com",
      caseStudy: true,
    },
    caseStudy: {
      challenge:
        "Validar y desarrollar ideas de apps de forma rápida sin perder calidad ni invertir semanas en cada MVP.",
      solution:
        "Pipeline automatizado con IA: idea → evaluación → generación código → deploy automático con Docker y Caddy.",
      results: [
        "De idea a app desplegada en menos de 5 minutos",
        "8 apps generadas y desplegadas automáticamente",
        "Reducción del 90% en tiempo de MVP",
      ],
    },
  },
  {
    id: "ideas-platform",
    title: "iDeas Marketplace",
    description:
      "Marketplace de prompts de IA verificados. Compra y vende prompts con certificado de originalidad.",
    longDescription:
      "Plataforma de comercio de prompts para diferentes modelos de IA (GPT-4, DALL-E, Midjourney, Stable Diffusion). Cada prompt incluye ejemplos de resultados, verificación de originalidad y sistema de reviews. 70% comisión para creadores.",
    image: "/projects/ideas.jpg",
    images: ["/projects/ideas.jpg"],
    technologies: ["Next.js 14", "Tailwind CSS", "Lucide React", "Docker"],
    categories: ["Marketplace", "IA"],
    size: "medium",
    links: {
      demo: "https://ideas-platform.iconicospace.com",
    },
  },
  {
    id: "brutal-landing",
    title: "Brutal Landing Generator",
    description:
      "Generador de landing pages con estilo brutalista. Plantillas modernas y código limpio.",
    longDescription:
      "Herramienta para crear landing pages con diseño brutalista moderno. Componentes predefinidos, temas personalizables y exportación de código React/Next.js listo para producción.",
    image: "/projects/brutal.jpg",
    images: ["/projects/brutal.jpg"],
    technologies: ["Next.js 14", "Tailwind CSS", "shadcn/ui", "TypeScript"],
    categories: ["Herramientas", "SaaS"],
    size: "medium",
    links: {
      demo: "https://brutal.iconicospace.com",
    },
  },
  {
    id: "agentia",
    title: "Agentia",
    description:
      "Plataforma de agentes IA autónomos. Crea y orquesta agentes para automatizar tareas complejas.",
    longDescription:
      "Sistema de creación y gestión de agentes de inteligencia artificial. Los usuarios pueden configurar agentes especializados, definir workflows y automatizar tareas empresariales complejas mediante orquestación de múltiples agentes.",
    image: "/projects/agentia.jpg",
    images: ["/projects/agentia.jpg"],
    technologies: ["Next.js 14", "OpenAI", "LangChain", "Docker"],
    categories: ["IA", "Automatización"],
    size: "small",
    links: {
      demo: "https://agentia.iconicospace.com",
    },
  },
  {
    id: "examina",
    title: "Examina",
    description:
      "Plataforma de exámenes con IA. Genera, corrige y analiza evaluaciones automáticamente.",
    longDescription:
      "Sistema de evaluación educativa potenciado por IA. Genera preguntas automáticamente, corrige respuestas abiertas con comprensión de contexto, y proporciona análisis detallados del rendimiento estudiantil.",
    image: "/projects/examina.jpg",
    images: ["/projects/examina.jpg"],
    technologies: ["Next.js 14", "OpenAI", "PostgreSQL", "Chart.js"],
    categories: ["IA", "SaaS"],
    size: "small",
    links: {
      demo: "https://examina.iconicospace.com",
    },
  },
];

export const projectCategories = [
  "Todos",
  "SaaS",
  "IA",
  "Marketplace",
  "Herramientas",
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
