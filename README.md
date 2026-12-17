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

## Contact form email

`api/contact.ts` is a Vercel Function that emails biciworksgirona@gmail.com through [Resend](https://resend.com), sending from `website@biciworksgirona.com` (the domain must be verified in Resend). It needs `RESEND_API_KEY` on the Vercel project; set it without exposing it with:

```bash
bash scripts/set-resend-key.sh
```
