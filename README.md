# Kevin Kulejmani — portfolio

Sito bilingue (IT/EN) costruito con Astro 7.

## Sviluppo locale

Requisiti: Node.js >= 22.12 (vedi `.nvmrc`).

```sh
npm install
npm run dev        # http://localhost:4321
npm run check      # type check e controlli dei template
npm run build      # build statico in ./dist
npm run preview    # anteprima della build su http://localhost:4321
```

Rotte: `/` reindirizza a `/it/`; `/it/` e `/en/` contengono lo stesso contenuto.

## Deploy

1. Imposta il dominio di produzione in `SITE_URL` (senza slash finale), oppure modifica il valore in `astro.config.mjs`.
   Canonical, Open Graph, `robots.txt` e sitemap ne dipendono.
2. Build: `SITE_URL=https://tuo-dominio.it npm run build`.
3. Pubblica la cartella `dist/` su un host statico (es. Netlify: build command `npm run build`, publish directory `dist`).

## Dove modificare i contenuti

| Cosa | File |
| --- | --- |
| Testi IT/EN (interfaccia, servizi, about, contatti) | `src/i18n/ui.ts` |
| Progetti | `src/data/projects.ts` |
| Tecnologie mostrate nella sezione About | `src/data/technologies.ts` |
| Email, GitHub, LinkedIn, Fiverr | `src/config/site.ts` |
| Colori, font, spaziature, motion | `src/styles/tokens.css` |

## Da completare prima del lancio

- **Dominio**: `SITE_URL` è un segnaposto (`your-domain.example`).
- **Progetto 02 (Kitsu Tracker)**: nessun repository trovato nell'account GitHub. Scheda in preparazione, nessun link.
- **Fiverr**: URL non disponibile, mostrato come "Profilo da aggiungere" finché `site.ts` resta `null`.
- **Tecnologie da verificare** (non pubblicate): TypeScript, Vue, GSAP. Vedi commento in `src/data/technologies.ts`.
- **Immagine Open Graph**: non presente. Aggiungere un'immagine 1200x630 in `public/` e referenziarla in `BaseLayout.astro`.
