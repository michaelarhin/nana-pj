/** Public-folder URL (works with Vite `base`, e.g. GitHub Pages `/repo/`). */
export function publicAsset(path: string): string {
  const p = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${p}`;
}
