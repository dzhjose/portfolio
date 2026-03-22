// src/utils/paths.ts

const rawBase = import.meta.env.BASE_URL;
const base = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

export const baseUrl = base || '/';

export function getPath(path: string): string {
  if (!path || path === '/') {
    return baseUrl;
  }
  
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  
  if (baseUrl === '/') {
    return cleanPath;
  }
  
  return `${baseUrl}${cleanPath}`;
}

export function getUrl(path?: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const base = path ? getPath(path) : baseUrl;
  return `${origin}${base}`;
}
