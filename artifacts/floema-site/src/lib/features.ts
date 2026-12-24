/**
 * Feature flags to toggle visibility of sections/pages without removing their code.
 * Set `SHOW_BRANDS_PAGE` to `true` to restore the "Marcas que Representamos" page and all nav links.
 */
export const SHOW_BRANDS_PAGE = false;

/**
 * Toggle the subtle holiday snowfall effect starting below the header.
 * Set to `false` to disable the seasonal effect cleanly.
 */
export const SHOW_CHRISTMAS_SNOW = true;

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
