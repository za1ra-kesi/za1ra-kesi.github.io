/** Vite's base URL ('/' in dev, './' in the relative build). */
const BASE = import.meta.env.BASE_URL || '/';

/**
 * Prefixes a public asset path with Vite's base so images resolve both at the
 * site root and when the built site is served from a sub-path.
 */
export function asset(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${BASE}${BASE.endsWith('/') ? '' : '/'}${clean}`;
}
