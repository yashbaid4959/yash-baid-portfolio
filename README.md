# Yash Baid — Portfolio

A multi-page personal portfolio built with Vite, Three.js and GSAP.

## Creative direction

**The Architecture of Growth** — an editorial, immersive portfolio built around organic architectural forms and a continuous environment. The experience combines restrained 3D storytelling with clear editorial typography and evidence-led case studies.

## Brand system

The implementation uses only the approved Midnight Atelier brand colors:

- Charcoal — `#282828`
- Ivory — `#FBF8F3`
- Olive — `#4F533F`
- Antique Gold — `#AE9859`
- Warm Pearl — `#E5E0DA`

Color tokens live in `src/styles/brand-tokens.css`.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Site map

- `index.html` — homepage
- `about.html` — professional story
- `leadership.html` — leadership and influence
- `work.html` — case-study index
- `technology.html` — tools and methodology
- `contact.html` — contact details
- `case-studies/*.html` — individual case studies

## Content and confidentiality

Client identities and individual financial figures are withheld. The homepage uses capability-led proof points and contains no client-level financial figures. Proxy measurement events are described as proxies and are not represented as verified purchases or bookings.

## Deployment

The production workflow deploys only from `main`. Rebuild branches are used for build validation and review; they do not replace the live site.
