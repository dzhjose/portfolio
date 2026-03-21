---
// src/utils/paths.js (O directamente en tu componente)

const base = import.meta.env.BASE_URL;

// Función para limpiar y unir rutas sin duplicar slashes
export const getPath = (path) => {
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}
---
