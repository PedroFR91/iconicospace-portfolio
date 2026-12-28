// Datos del CV público. El teléfono y el correo personal NO van aquí:
// todo lo que hay en este archivo acaba en el JavaScript de la web.
export const cv = {
  name: "Pedro Manuel Fernández Ranea",
  title: "Desarrollador full-stack orientado a AppSec y DevSecOps",
  location: "Málaga · Disponible en remoto",
  email: "contacto@iconicospace.com",
  pdf: "/CV-Pedro-Fernandez.pdf",
  profile:
    "Desarrollador web con experiencia práctica en corregir fallos de control de acceso, proteger la autenticación y desplegar con GitHub Actions. Quiero dedicarme a AppSec: integrar controles de seguridad en el ciclo de desarrollo y ayudar a los equipos a corregir vulnerabilidades.",
  highlights: [
    { value: "20 webs", label: "de servicios financieros probadas, con informe y retest" },
    { value: "AWS con OIDC", label: "despliegues sin claves estáticas y con permisos mínimos" },
    { value: "Desde 2017", label: "dando formación: explico riesgos sin jerga" },
  ],
  jobs: [
    {
      role: "Desarrollador full-stack", company: "Autónomo", dates: "sept. 2023 – oct. 2025 · ene. 2026 – actualidad",
      points: [
        ["Pruebas de 20 webs financieras (2026)", "plan de pruebas, incidencias clasificadas por severidad, informes y retest."],
        ["Corrección de vulnerabilidades", "escalada de privilegios, accesos indebidos a ficheros y sesiones firmadas con un secreto fijo."],
        ["Controles en CI", "tests en GitHub Actions que comprueban que un cliente no puede leer, modificar ni borrar datos de otro."],
        ["Despliegue seguro", "GitHub Actions hacia AWS mediante OIDC y roles IAM con permisos mínimos definidos como código."],
        ["Autenticación y datos", "segundo factor TOTP, Amazon Cognito con MFA, cifrado AES-256-GCM de credenciales y webhooks de pago firmados."],
      ],
    },
    {
      role: "Programador", company: "KB Cloud Technology (Kuby)", dates: "sept. 2025 – actualidad",
      points: [["", "Desarrollo y mantenimiento de una plataforma de gestión usada por varias empresas: diagnóstico de incidencias, cambios en base de datos y despliegues a producción con verificación previa."]],
    },
    {
      role: "Formador", company: "Dignitae Formación", dates: "2023 – 2026, ahora ocasional",
      points: [["", "Cursos de formación a tiempo parcial."]],
    },
    {
      role: "Formador", company: "Fundación Educativa Santísima Trinidad, programa de la Fundación La Caixa", dates: "nov. 2017 – ene. 2023, por cursos",
      points: [["", "Formación a menores en riesgo de exclusión: comunicación clara y gestión de conflictos."]],
    },
    {
      role: "Prácticas en inspección automática (SMD)", company: "Fujitsu Ten, hoy DENSO TEN", dates: "mar. 2017 – ene. 2018",
      points: [["", "Control de calidad en producción electrónica, en coordinación con otros departamentos."]],
    },
  ],
  skills: [
    ["Seguridad", "OWASP Top 10, control de acceso, autenticación y MFA, gestión de sesiones y secretos, revisión de código, informes y retest"],
    ["CI/CD y nube", "GitHub Actions, OIDC, Docker, AWS (IAM, S3, Lambda, Cognito)"],
    ["Desarrollo", "TypeScript, JavaScript, Node.js, Next.js, React, PostgreSQL, MySQL, scripts en Bash y Python"],
  ],
  education: [
    ["Google Cybersecurity Certificate", "Coursera · en curso, fase final"],
    ["Google IT Support Certificate", "Coursera"],
    ["Grado en Ingeniería en Tecnologías Industriales", "Universidad de Málaga · sin finalizar, 216 de 240 créditos"],
  ],
  languages: "Español nativo · Inglés intermedio, con lectura de documentación técnica",
};
