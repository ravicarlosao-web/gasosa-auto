/**
 * Feature flags to toggle visibility of sections/pages without removing their code.
 * Set `SHOW_BRANDS_PAGE` to `true` to restore the "Marcas que Representamos" page and all nav links.
 */
export const SHOW_BRANDS_PAGE = false;

const HIDDEN_BRANDS_NAV_ITEMS = new Set([
  "MARCAS QUE REPRESENTAMOS",
  "BRANDS WE REPRESENT",
  "NOSSAS MARCAS",
  "OUR BRANDS",
  "NUESTRAS MARCAS",
]);

export function isBrandsNavItem(label: string): boolean {
  return HIDDEN_BRANDS_NAV_ITEMS.has(label.trim().toUpperCase());
}
