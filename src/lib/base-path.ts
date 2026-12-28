/**
 * GitHub Pages serves a project site from a subfolder, such as /portfolio.
 * next/link adds that folder by itself; plain <a> and <img> tags need this.
 */
export function withBasePath(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return path.startsWith("/") && !path.startsWith("//") ? `${base}${path}` : path;
}
