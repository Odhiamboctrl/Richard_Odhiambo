const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prefix a root-relative URL with the GitHub Pages base path.
 * Use for raw asset URLs (`/cv.pdf`, `<img src>`, OG image). `next/link` already handles internal links.
 */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
