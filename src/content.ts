import {
  Box, Braces, ClipboardCheck, Cloud, Database, KeyRound, Server, Shield, Sparkles, Triangle, Workflow,
  type LucideIcon,
} from "lucide-react";

// Regla: aquí solo entra lo que se puede demostrar. Los clientes no se nombran sin permiso.

export const heroContent = {
  greeting: "Hola, soy",
  name: "Pedro",
  brandName: "iconicospace",
  brandTagline: "Desde Málaga, en",
  title: "Construyo aplicaciones web",
  subtitle: "y trabajo para que resistan",
  description:
    "Desarrollador full-stack especializándome en seguridad de aplicaciones (AppSec) y DevSecOps. Encuentro el fallo, lo corrijo y lo explico sin jerga.",
  cta: {
    primary: { text: "Cómo trabajo la seguridad", href: "#security" },
    secondary: { text: "Contactar", href: "#contact" },
  },
};

export interface Satellite {
  id: string;
  name: string;
  icon: LucideIcon;
  ring: 1 | 2 | 3;
  tooltip: string;
  color?: "primary" | "silver";
  description: string;
  relatedProjects: string[];
  connections: string[];
}

export const satellites: Satellite[] = [
  { id: "appsec", name: "AppSec", icon: Shield, ring: 1, tooltip: "Controles y revisión de código", color: "primary",
    description: "Autenticación, control de acceso y gestión de sesiones en aplicaciones con pagos y datos personales.",
    relatedProjects: [], connections: ["access", "testing", "nodejs"] },
  { id: "typescript", name: "TypeScript", icon: Braces, ring: 1, tooltip: "Lenguaje principal", color: "silver",
    description: "Aplicaciones web y APIs con tipado estricto y validación de entradas.",
    relatedProjects: ["libros-infantiles-ia"], connections: ["nextjs", "nodejs"] },
  { id: "nextjs", name: "Next.js", icon: Triangle, ring: 1, tooltip: "Aplicaciones web", color: "primary",
    description: "Aplicaciones completas con React, rutas de servidor y sesiones.",
    relatedProjects: ["libros-infantiles-ia"], connections: ["typescript", "postgresql"] },
  { id: "nodejs", name: "Node.js", icon: Server, ring: 1, tooltip: "APIs y servicios", color: "silver",
    description: "APIs con Express, integraciones y webhooks firmados.",
    relatedProjects: [], connections: ["typescript", "postgresql"] },
  { id: "aws", name: "AWS", icon: Cloud, ring: 2, tooltip: "IAM, S3, Lambda, Cognito", color: "primary",
    description: "Despliegues con permisos mínimos y acceso temporal por OIDC.",
    relatedProjects: [], connections: ["cicd", "docker"] },
  { id: "docker", name: "Docker", icon: Box, ring: 2, tooltip: "Contenedores", color: "silver",
    description: "Imágenes y despliegues con Docker Compose.",
    relatedProjects: ["libros-infantiles-ia"], connections: ["aws", "cicd"] },
  { id: "postgresql", name: "PostgreSQL", icon: Database, ring: 2, tooltip: "Datos relacionales", color: "primary",
    description: "Modelos, migraciones y aislamiento de datos entre clientes.",
    relatedProjects: ["libros-infantiles-ia"], connections: ["nodejs", "access"] },
  { id: "cicd", name: "CI/CD", icon: Workflow, ring: 2, tooltip: "GitHub Actions", color: "silver",
    description: "Tests automáticos y despliegue desde GitHub Actions.",
    relatedProjects: ["libros-infantiles-ia"], connections: ["aws", "testing"] },
  { id: "access", name: "Control de acceso", icon: KeyRound, ring: 3, tooltip: "Roles, propiedad y MFA", color: "primary",
    description: "Permisos denegados por defecto, segundo factor y comprobación de propietario.",
    relatedProjects: [], connections: ["appsec", "postgresql"] },
  { id: "testing", name: "QA", icon: ClipboardCheck, ring: 3, tooltip: "Planes, informes y retest", color: "silver",
    description: "Planes de prueba, incidencias con severidad y verificación de correcciones.",
    relatedProjects: [], connections: ["appsec", "cicd"] },
  { id: "ai", name: "IA", icon: Sparkles, ring: 3, tooltip: "Integraciones con LLM", color: "primary",
    description: "Generación con IA, moderación y límites de coste.",
    relatedProjects: ["libros-infantiles-ia"], connections: ["nodejs", "appsec"] },
];

export interface SecurityCase { title: string; summary: string; href: string; linkText: string }

export const securityContent = {
  title: "Seguridad",
  intro: "La forma más barata de arreglar un fallo es encontrarlo antes que nadie.",
  method: [
    { title: "Reviso", text: "Leo el código y el diseño buscando por dónde entraría un atacante." },
    { title: "Demuestro", text: "Compruebo el impacto con una prueba reproducible." },
    { title: "Corrijo", text: "Arreglo la causa y añado un test para que no vuelva." },
    { title: "Explico", text: "Cuento el riesgo a quien decide, sin jerga." },
  ],
  // Añadir cada caso solo cuando esté publicado y corregido.
  cases: [] as SecurityCase[],
  controls: {
    title: "Controles en los que he trabajado",
    note: "En proyectos profesionales, descritos sin identificar al cliente.",
    items: [
      "Pruebas de 20 webs financieras: plan, hallazgos con severidad, informes y retest",
      "Aislamiento entre clientes, con tests automáticos en CI",
      "Segundo factor TOTP con códigos de recuperación",
      "Despliegue en AWS por OIDC, sin claves estáticas",
      "Webhooks de pago firmados e idempotentes",
      "Corrección de escaladas de privilegios y accesos indebidos a ficheros",
    ],
  },
};

export interface DiaryEntry {
  id: string;
  date: string;
  tools: string[];
  title: string;
  body: string[];
  note?: string;
}

export const diaryContent = {
  title: "Diario de aprendizaje",
  intro:
    "Mi camino hacia la seguridad de aplicaciones, en abierto. Cada entrada recoge una herramienta, lo que practiqué y lo que aprendí, con honestidad sobre mi nivel.",
  entries: [
    {
      id: "idor-juice-shop",
      date: "30 de diciembre de 2026",
      tools: ["Kali Linux", "Docker", "Burp Suite", "OWASP Juice Shop"],
      title: "Primer IDOR en un laboratorio: ver la cesta de otro usuario",
      body: [
        "Monté un laboratorio aislado con Kali Linux y Docker para practicar seguridad web sin tocar ningún sistema real. Dentro levanté OWASP Juice Shop, una tienda vulnerable a propósito.",
        "Con Burp Suite intercepté la petición que devuelve mi cesta de la compra y vi que llevaba un número de identificación. Al cambiarlo por otro, el servidor me devolvió la cesta de un usuario distinto sin comprobar que fuera mía.",
        "Es un fallo de control de acceso (IDOR), el primero del OWASP Top 10. Se corrige comprobando en el servidor que cada recurso pertenece a quien lo pide. Documenté los pasos, el impacto y la corrección como un hallazgo de informe.",
      ],
      note: "Práctica en un entorno vulnerable a propósito y en local. Nunca se prueban sistemas de terceros sin permiso por escrito.",
    },
    {
      id: "cabeceras-tls",
      date: "30 de diciembre de 2026",
      tools: ["curl", "OpenSSL", "OWASP Secure Headers"],
      title: "Revisión pasiva de cabeceras y TLS de mi propia web",
      body: [
        "Revisé la configuración de seguridad que esta web envía a cualquier navegador: cabeceras HTTP y versiones de TLS. Es una comprobación pasiva; solo se lee lo que el servidor publica, sin probar nada.",
        "El resultado fue bueno: fuerza HTTPS, una política de contenido (CSP) estricta sin scripts en línea, protección contra clickjacking y TLS 1.2 y 1.3 con cifrado moderno. Anoté tres mejoras menores de endurecimiento.",
        "Aprendí algo importante: una herramienta dio a entender que se admitía TLS antiguo, pero al mirarlo de cerca no era cierto, así que no lo incluí como fallo. En un informe solo se afirma lo que se puede demostrar.",
      ],
    },
  ] as DiaryEntry[],
};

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
    id: "kuby", date: "Septiembre de 2025 – actualidad", year: "2025", role: "Programador",
    company: "KB Cloud Technology (Kuby)", type: "work",
    description: "Desarrollo y mantenimiento de una plataforma de gestión usada por varias empresas.",
    achievements: ["Diagnóstico de incidencias de clientes", "Cambios en base de datos y despliegues con verificación previa"],
    technologies: ["JavaScript", "SQL"],
  },
  {
    id: "freelance", date: "Proyectos para clientes", year: "Autónomo", role: "Desarrollador full-stack",
    company: "Por cuenta propia", type: "work",
    description: "Aplicaciones con pagos, datos personales y varios clientes por plataforma.",
    achievements: ["Autenticación, roles y segundo factor", "Integraciones de pago con Stripe", "Despliegues en AWS", "QA de 20 webs financieras (2026)"],
    technologies: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "AWS", "Docker"],
  },
  {
    id: "dignitae", date: "2023 – 2026, ahora ocasional", year: "2023", role: "Formador",
    company: "Dignitae Formación", type: "work",
    description: "Formación a tiempo parcial. Explicar algo complejo a quien no es técnico, que también es media auditoría.",
    achievements: [], technologies: [],
  },
  {
    id: "trinidad", date: "2017 – 2023, por cursos", year: "2017", role: "Formador",
    company: "Fundación Educativa Santísima Trinidad · programa de la Fundación La Caixa", type: "work",
    description: "Formación a menores en riesgo de exclusión: comunicación clara y gestión de conflictos.",
    achievements: [], technologies: [],
  },
  {
    id: "fujitsu", date: "Marzo de 2017 – enero de 2018", year: "2017", role: "Prácticas en inspección automática",
    company: "Fujitsu Ten (hoy DENSO TEN), Málaga", type: "work",
    description: "Control de calidad en producción electrónica: encontrar el defecto antes de que salga de la línea.",
    achievements: [], technologies: [],
  },
  {
    id: "education", date: "En curso", year: "Grado", role: "Ingeniería en Tecnologías Industriales",
    company: "UNED, iniciado en la Universidad de Málaga", type: "education",
    description: "Grado en curso.", achievements: [], technologies: [],
  },
];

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
  links: { demo?: string; repo?: string; caseStudy?: boolean };
  caseStudy?: { challenge: string; solution: string; results: string[] };
}

export const projects: Project[] = [
  {
    id: "libros-infantiles-ia",
    title: "Noche de cuento",
    description: "Cuentos infantiles personalizados con IA, en PDF o impresos.",
    longDescription:
      "Producto propio con pagos, generación de texto e imágenes, moderación de contenido y entrega de libros digitales o impresos.",
    image: "", images: [],
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "Docker"],
    categories: ["Producto propio"],
    size: "large",
    links: { demo: "https://libros.iconicospace.com", caseStudy: true },
    caseStudy: {
      challenge: "Cobrar y entregar un producto generado con IA sin abonar dos veces ni disparar el coste.",
      solution: "Confirmación de pago firmada, idempotente y dentro de una transacción, con límites de generación.",
      results: ["Un aviso de pago repetido no vuelve a abonar créditos", "Límites de historias por IP y globales"],
    },
  },
];

export const contactContent = {
  title: "¿Hablamos?",
  subtitle: "Seguridad, desarrollo o ambas",
  description: "Si tienes una aplicación que proteger o un equipo de AppSec en Málaga, me gustará conocerte.",
  form: {
    namePlaceholder: "Tu nombre", emailPlaceholder: "tu@email.com", messagePlaceholder: "¿En qué puedo ayudarte?",
    submitText: "Enviar mensaje", successMessage: "Mensaje enviado. Te responderé lo antes posible.",
    errorMessage: "No se ha podido enviar. Escríbeme por correo, por favor.",
  },
  social: {
    linkedin: "", // Pendiente. Mientras esté vacío, no se muestra.
    github: "https://github.com/PedroFR91",
    email: "contacto@iconicospace.com",
  },
  cta: "¿Has encontrado un fallo de seguridad en esta web? Escríbeme a",
};

export const navItems = [
  { id: "home", label: "Inicio", href: "#home" },
  { id: "security", label: "Seguridad", href: "#security" },
  { id: "diary", label: "Diario", href: "#diary" },
  { id: "projects", label: "Proyectos", href: "#projects" },
  { id: "timeline", label: "Trayectoria", href: "#timeline" },
  { id: "cv", label: "CV", href: "/cv" },
  { id: "contact", label: "Contacto", href: "#contact" },
];

export const footerContent = {
  copyright: `© ${new Date().getFullYear()} iconicospace`,
  tagline: "Diseñado y desarrollado por Pedro",
};
