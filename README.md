# 🚀 Terminal-Core Portfolio

Un portafolio minimalista y enfocado en el rendimiento, diseñado con una estética inspirada en la terminal (Command Line Interface). Construido con las últimas tecnologías web para ofrecer una experiencia rápida y fluida.

## 🛠️ Tecnologías Principales

- **[Astro](https://astro.build/)** (v6.0) - Framework web hiper-rápido diseñado para sitios web centrados en contenido.
- **[Tailwind CSS](https://tailwindcss.com/)** (v4.2) - Framework CSS de utilidad (integrado a través de Vite).
- **Astro Content Collections** - Gestión de datos tipada con Zod para el contenido estático en Markdown (`src/content/projects`).
- **Página Transitions (`ClientRouter`)** - Animaciones fluidas de *fade-in/fade-out* al navegar entre páginas, sin recargas completas del navegador.

## ✨ Características del Proyecto

- **Diseño _Terminal-Core_:** Estética inmersiva basada en consolas UNIX. Utiliza prompts personalizados, cursores parpadeantes (`animate-caret`), variables de entorno simuladas como "status", y títulos de sección como `ls -la ./projects`, `cat ~/.config/skills.json` y `tail -f /experience`.
- **Totalmente Responsivo:** Implementación de CSS Grid robusto (`grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr))`) y Flexbox moderno para que la UI se adapte desde un monitor Ultrawide hasta dispositivos móviles muy pequeños (como iPhone SE).
- **Micro-interacciones y UI Avanzada:** Filtros sutiles de fondo (scanline, bg-grid, bg-glow), y tarjetas (`ProjectCard`) con un efecto `hover` muy dinámico que elevan las tarjetas e iluminan los bordes.
- **Flujo de Proyectos:** Los proyectos mostrados en pantalla cargan la data estructurada de `schema` definida en `src/content.config.ts`. Cada proyecto tiene _tags_ de tecnologías (como `[DETAILS]`, `[source_code]`), URLs descriptivas (`/projects/[slug]`) y enlaces al código en vivo o a GitHub.

## 📂 Estructura Principal del Directorio

```text
/
├── public/                # Archivos estáticos como favicon (.svg / .ico)
├── src/
│   ├── assets/            # Imágenes, SVGs, etc.
│   ├── components/        # Componentes funcionales Astro (ProjectCard, SkillItem, etc.)
│   ├── components/common/ # Subcomponentes reutilizables, como `Head.astro`
│   ├── content/           # Colecciones Markdown (ej. `tienda-instituto`, `sitia-pacifico`)
│   ├── layouts/           # Boilerplate de la aplicación HTML (`Layout.astro`, `ViewTransitions`)
│   ├── pages/             # Enrutamiento basado en archivos (index.astro, projects/index.astro, projects/[slug].astro)
│   └── styles/            # Hojas de estilo globales (global.css, main.css, root.css, sidebar.css)
├── astro.config.mjs       # Configuración global del proyecto (Tailwind, ClientRouter base)
├── content.config.ts      # Verificación y esquemas lógicos para Markdown usando `Zod`.
└── package.json           # Dependencias NPM e información del proyecto.
```

## 🧞 Comandos de Desarrollo

```sh
# Instalar las dependencias
pnpm install

# Iniciar servidor local de desarrollo (por defecto en localhost:3000)
pnpm run dev

# Construir sitio estático de producción (SSG) en la carpeta /dist
pnpm run build

# Previsualizar localmente el build de producción
pnpm run preview
```

## 📝 Cómo añadir un nuevo proyecto

1. Crea un nuevo directorio dentro de `src/content/projects/[slug-de-tu-proyecto]/`.
2. Crea el archivo `[slug-de-tu-proyecto].md` y añade el _frontmatter_ requerido (se validará con el esquema de Zod `projects`):
   ```yaml
   ---
   title: "Nombre del Proyecto"
   description: "Breve, concisa e impactante."
   technologies: ["Node.js", "Vue3", "Docker", "Rust"]
   github: "https://github.com/..." # Opcional
   url: "https://tudominio.com"       # Opcional
   slug: "mi-nuevo-super-proyecto"
   projectPlace: "Personal"
   date: 2024-03-18
   # image: "./screenshot.webp" # Opcional
   ---

   # Contenido
   ... detalles técnicos sobre el proyecto aquí.
   ```
3. El portafolio detectará automáticamente la nueva colección y validará el contenido durante el desarrollo (o el buildeo).

---

🚀 **Desarrollado por José Díaz (@dzhjose).**
