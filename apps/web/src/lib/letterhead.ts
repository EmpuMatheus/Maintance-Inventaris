/**
 * Absolute logo URL so it still resolves inside the blank print window
 * (`about:blank`), where a bare `/logo.jpg` would not. Falls back to the
 * relative path when there is no `window` (tests, SSR).
 */
export function logoUrl(): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const path = `${base}/logo.jpg`;
  return typeof window !== 'undefined' ? new URL(path, window.location.origin).href : path;
}

/**
 * Document header: logo on the left, the document's own title text on the
 * right, left-aligned. `titleHtml` is the existing heading markup (h1/h2/h3).
 */
export function headerHtml(titleHtml: string): string {
  return `
    <div class="doc-header">
      <img src="${logoUrl()}" alt="Logo" />
      <div class="doc-header-text">${titleHtml}</div>
    </div>`;
}
