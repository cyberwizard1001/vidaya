// Prefix internal URLs with the configured Astro `base` so links work
// both locally and under the GitHub Pages sub-path (/vidaya/).
const raw = import.meta.env.BASE_URL;
const base = raw.endsWith('/') ? raw : raw + '/';

export const link = (p: string = ''): string => base + String(p).replace(/^\//, '');
