/**
 * Technologies shown in the About section. Only items verified in existing
 * repositories are listed here.
 *
 * Verified sources:
 * - Astro: github.com/Kevinxvii/duckman-site (package.json)
 * - Three.js: duckman-site, src/pages/index.astro (imported r128 module)
 * - Netlify: duckman-site, .netlify/netlify.toml (hosting configuration)
 * - JavaScript, HTML, CSS: duckman-site source files
 * - Node.js: duckman-site, package.json engines (>=22.12.0)
 *
 * NEEDS REVIEW before publishing (not listed):
 * - TypeScript: only a tsconfig.json in duckman-site, no .ts sources
 * - Vue: primary language of bozzeSiti and ingsw_25-26_group-7 repos
 * - GSAP: not used in any verified repository
 */
export const technologies = [
  'Astro',
  'JavaScript',
  'HTML',
  'CSS',
  'Three.js',
  'Netlify',
  'Node.js',
] as const;
