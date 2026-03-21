---
// src/utils/paths.js (O directamente en tu componente)


// Función para limpiar y unir rutas sin duplicar slashes
export const getPath = (path: string) => {
  const base = import.meta.env.BASE_URL;

  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  return `${cleanBase}${cleanPath}`;
}
---
