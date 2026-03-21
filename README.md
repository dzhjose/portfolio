# 🚀 Terminal-Core Portfolio

Un portafolio minimalista y enfocado en el rendimiento, diseñado con una estética inspirada en la terminal (Command Line Interface). Construido con las últimas tecnologías web para ofrecer una experiencia rápida, fluida y orientada a reclutadores técnicos.

## 🛠️ Tecnologías Principales

- **[Astro](https://astro.build/)** (v6.0) - Framework web hiper-rápido diseñado para sitios web centrados en contenido.
- **[Tailwind CSS](https://tailwindcss.com/)** (v4.2) - Framework CSS de utilidad (integrado a través de Vite).
- **Astro Content Collections** - Gestión de datos tipada con Zod para el contenido estático (`projects`, `experience` y `blog`).
- **Página Transitions (`ClientRouter`)** - Animaciones fluidas de *fade-in/fade-out* al navegar entre páginas.

## ✨ Características del Proyecto

- **Diseño _Terminal-Core_:** Estética inmersiva basada en consolas UNIX. Utiliza prompts personalizados, cursores parpadeantes (`animate-caret`), variables de entorno simuladas como "status", y títulos de sección como `ls -la ./projects`, `cat ~/.config/skills.json` y `tail -f /experience`.
- **Totalmente Responsivo:** Implementación de CSS Grid robusto (`grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr))`) y Flexbox moderno para que la UI se adapte desde un monitor Ultrawide hasta dispositivos móviles muy pequeños (como iPhone SE).
- **Historial Laboral Dinámico:** Sección de experiencia automatizada que lee archivos `.md`, los ordena cronológicamente de forma automática y renderiza _tags_ de tecnologías con estilo de terminal. Incluye botón integrado para descargar el `CV.pdf`.
- **Micro-interacciones y UI Avanzada:** Filtros sutiles de fondo (scanline, bg-grid, bg-glow), y tarjetas (`ProjectCard`, `ExperienceCard`) con un efecto `hover` dinámico.
- **Flujo de Proyectos:** Carga de data estructurada desde `src/content.config.ts`. Cada proyecto incluye tags, URLs descriptivas y enlaces de interés.
- **The Void Gazette (Blog):** Una sección de blog con estética de periódico clásico ("Newspaper style") pero modernizada. Incluye categorías, tiempo estimado de lectura, etiquetas y navegación por migas de pan (`Breadcrumb`).

## 📂 Estructura Principal del Directorio

```text
/
├── public/                # Archivos estáticos como favicon (.svg / .ico) y CV.pdf
├── src/
│   ├── assets/            # Imágenes, SVGs, etc.
│   ├── components/        # Componentes funcionales Astro (ProjectCard, SkillItem, etc.)
│   ├── components/common/ # Subcomponentes reutilizables, como `Head.astro`
│   ├── content/
│   │   ├── projects/      # Colecciones Markdown para proyectos
│   │   ├── experience/    # Colecciones Markdown para el historial laboral
│   │   └── blog/          # Colecciones Markdown para el blog (Gazette)
│   ├── layouts/           # Boilerplate de la aplicación HTML (`Layout.astro`)
│   ├── pages/             # Enrutamiento basado en archivos (index.astro, blog/, projects/)
│   └── styles/            # Hojas de estilo globales (global.css, main.css, root.css)
├── astro.config.mjs       # Configuración global del proyecto (Tailwind, ClientRouter base)
├── content.config.ts      # Verificación y esquemas lógicos para Markdown usando `Zod`.
└── package.json           # Dependencias NPM e información del proyecto.
```

## 🧞 Comandos de Desarrollo

```sh
# Instalar las dependencias
pnpm install

# Iniciar servidor local de desarrollo (por defecto en localhost:3000 o 4321)
pnpm run dev

# Construir sitio estático de producción (SSG) en la carpeta /dist
pnpm run build

# Previsualizar localmente el build de producción
pnpm run preview
```

## 📝 Cómo gestionar el contenido

### Añadir un nuevo Proyecto

1. Crea un nuevo directorio dentro de `src/content/projects/[slug-de-tu-proyecto]/`.
2. Crea el archivo `[slug-de-tu-proyecto].md` y añade el _frontmatter_ requerido:
   ```yaml
   ---
   title: "Nombre del Proyecto"
   description: "Breve, concisa e impactante."
   technologies: ["Node.js", "Vue3", "Docker", "Rust"]
   github: "[https://github.com/](https://github.com/)..." # Opcional
   url: "[https://tudominio.com](https://tudominio.com)"       # Opcional
   slug: "mi-nuevo-super-proyecto"
   projectPlace: "Personal"
   date: 2026-03-18
   publishDate: 2026-03-18 # Opcional
   # image: "./screenshot.webp" # Opcional
   ---

   # Contenido
   ... detalles técnicos sobre el proyecto aquí.
   ```

### Añadir una nueva Experiencia Laboral

1. Crea un archivo `.md` en `src/content/experience/` (ej. `nueva-empresa.md`).
2. Añade el _frontmatter_ validado por Zod:
   ```yaml
   ---
   position: "Rol o Cargo"
   company: "Nombre de la Empresa"
   date: 2026-03-01 # Formato YYYY-MM-DD
   technologies: ["PHP", "Laravel", "AWS", "TypeScript"]
   description: "Descripción de logros, métricas y responsabilidades técnicas."
   ---
   ```
   *Nota: Astro ordenará automáticamente las experiencias mostrando la más reciente primero.*

### Añadir una nueva Entrada de Blog (The Void Gazette)

1. Crea un directorio por categoría o directamente el archivo `.md` en `src/content/blog/` (ej. `python/mi-post.md`).
2. Añade el _frontmatter_ requerido:
   ```yaml
   ---
   title: "Título del Post"
   description: "Un resumen atractivo para la gaceta."
   pubDate: 2026-03-21 # Formato YYYY-MM-DD
   category: "Tecnología"
   tags: ["Astro", "WebDev"]
   readingTime: "8 min" # Opcional
   ---
   ```

---

🚀 **Desarrollado por José Díaz (@dzhjose).**
