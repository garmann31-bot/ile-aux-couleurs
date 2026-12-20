// Les petits dessins SVG du jeu.

export const COQUILLAGE = `<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M32 6 C12 10 4 30 10 46 L32 58 L54 46 C60 30 52 10 32 6 Z" fill="#f6c9a8" stroke="#c98a62" stroke-width="3"/>
  <path d="M32 10 V56 M22 12 L26 54 M42 12 L38 54 M14 22 L20 50 M50 22 L44 50" stroke="#c98a62" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`;

export const ETOILE = `<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M32 4 L40 24 L61 25 L44 38 L50 59 L32 47 L14 59 L20 38 L3 25 L24 24 Z" fill="#f29a76" stroke="#c76b4a" stroke-width="3" stroke-linejoin="round"/>
</svg>`;

export const GALET = `<svg viewBox="0 0 64 64" aria-hidden="true">
  <ellipse cx="32" cy="34" rx="26" ry="20" fill="#9fb3bd" stroke="#6d838e" stroke-width="3"/>
  <ellipse cx="24" cy="28" rx="8" ry="4" fill="#c4d3da"/>
</svg>`;

export const MOTIFS = { coquillage: COQUILLAGE, etoile: ETOILE, rond: GALET };

export const SEAU = `<svg viewBox="0 0 200 180" aria-hidden="true">
  <path d="M30 50 Q100 -20 170 50" stroke="#555" stroke-width="6" fill="none"/>
  <path d="M20 50 H180 L160 170 H40 Z" fill="#4fa3e0" stroke="#2f73a8" stroke-width="5"/>
  <path d="M20 50 H180" stroke="#2f73a8" stroke-width="10"/>
</svg>`;

export const FILET = `<svg viewBox="0 0 96 96" aria-hidden="true">
  <path d="M14 20 H82 L74 88 H22 Z" fill="#f6c9a8" stroke="#8a6a4a" stroke-width="3"/>
  <path d="M14 20 L74 88 M30 20 L80 70 M46 20 L82 50 M62 20 L84 32 M82 20 L22 88 M66 20 L18 68 M50 20 L16 48 M34 20 L14 32" stroke="#8a6a4a" stroke-width="2" fill="none"/>
  <rect x="10" y="12" width="76" height="12" rx="6" fill="#8a6a4a"/>
  <circle cx="48" cy="56" r="20" fill="white" stroke="#8a6a4a" stroke-width="3"/>
  <text x="48" y="64" text-anchor="middle" font-size="22" font-weight="800" fill="#2b3a42" font-family="system-ui, sans-serif">10</text>
</svg>`;
