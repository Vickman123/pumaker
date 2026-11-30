/**
 * Resuelve URLs de assets estáticos respetando import.meta.env.BASE_URL
 * Funciona tanto en entorno local (/) como en GitHub Pages (/pumaker/)
 */
export const getAssetUrl = (path?: string): string => {
  if (!path) return '';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }
  const baseUrl = (import.meta as any).env?.BASE_URL || '/';
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  // Evita duplicar el prefijo base si ya lo contiene
  if (cleanBase !== '/' && path.startsWith(cleanBase)) {
    return path;
  }

  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
};
