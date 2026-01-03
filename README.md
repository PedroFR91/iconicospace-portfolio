# iconicospace.com - Portfolio de Pedro Manuel

Portfolio profesional con diseño premium, tecnológico y moderno.

## Stack Tecnológico

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **Lucide React** para iconos

## Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── Navbar.tsx        # Navegación sticky
│   ├── Hero.tsx          # Hero con sistema de órbitas
│   ├── Timeline.tsx      # Timeline interactivo
│   ├── Projects.tsx      # Galería de proyectos
│   ├── Contact.tsx       # Formulario de contacto
│   ├── Footer.tsx        # Pie de página
│   ├── WaveDivider.tsx   # Separadores ondulados
│   └── ParticleBackground.tsx # Partículas de fondo
├── content.ts            # Contenido editable
├── App.tsx               # Componente principal
├── main.tsx              # Entry point
└── index.css             # Estilos globales
```

## Personalización

### Editar Contenido

Todo el contenido está centralizado en `src/content.ts`:

- **heroContent**: Textos del hero, CTAs
- **satellites**: Skills que orbitan tu foto
- **timelineItems**: Tu experiencia profesional
- **projects**: Proyectos destacados
- **contactContent**: Información de contacto

### Cambiar Colores

Las variables CSS están en `src/index.css` y `tailwind.config.js`.

### Cambiar Imagen de Perfil

1. Añade tu imagen en `public/profile.jpg`
2. Actualiza `heroContent.image` en `content.ts`

## Deploy en Netlify

### Método 1: Drag & Drop

1. `npm run build`
2. Arrastra la carpeta `dist/` a Netlify

### Método 2: Git Integration

1. Sube el proyecto a GitHub/GitLab
2. Conecta el repo en Netlify
3. Configuración automática (ya incluida en `netlify.toml`)

### Configuración DNS

Apunta tu dominio `iconicospace.com` a Netlify:

```
A record: @ -> 75.2.60.5
CNAME: www -> tu-sitio.netlify.app
```

## Formulario de Contacto

El formulario usa **Netlify Forms**:

- Campo honeypot anti-spam incluido
- Validación de campos
- Mensajes de éxito/error

Los envíos se gestionan desde el panel de Netlify.

## Accesibilidad

- ✅ Contraste correcto (WCAG AA)
- ✅ Navegación por teclado
- ✅ Foco visible
- ✅ Respeta `prefers-reduced-motion`
- ✅ Atributos ARIA donde es necesario

## Performance

- ✅ Code splitting automático
- ✅ Lazy loading de componentes pesados
- ✅ Animaciones optimizadas (transform/opacity)
- ✅ Imágenes optimizadas
- ✅ Fonts preloaded

## Licencia

MIT - Pedro Manuel
