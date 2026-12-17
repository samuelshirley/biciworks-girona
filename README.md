# Biciworks Girona

Landing page for Biciworks, Rasmus's bike workshop in Girona. Live at https://biciworksgirona.com.

Built with Expo Router + React Native Web and exported as a static site, hosted on Vercel.

## Develop

```bash
npm install
npm run web        # dev server in the browser
npm run typecheck  # tsc --noEmit
npm run build      # static export to dist/
```

## Where things live

- `src/content/site.ts`: all copy, phone numbers, address and links. Edit this first.
- `src/app/`: routes (`/`, `/about`, `/contact`).
- `src/components/`: header, footer, buttons, photo placeholders, map.
- `src/theme.ts`: colours, fonts, layout.

Photos are placeholders (`PhotoPlaceholder`) until the real images arrive.
