# MAMA BHANJE Dairy (मामा भांजे डेअरी)

Bilingual (**Marathi + English**) website for **MAMA BHANJE**, a traditional buffalo dairy farm and milk supply business based in Ahilyanagar, Maharashtra, India.

## Business Details

- **Business Name:** MAMA BHANJE (`मामा भांजे`)
- **Owner:** Nagesh Andhale (`श्री. नागेश आंधळे`)
- **Category:** Buffalo Dairy Farm & Milk Supply
- **Address:** At.Post. Pimpalgoan Tappa (Aghav Vasti), Tal. Pathardi, Dist. Ahilyanagar, Maharashtra - 414102, India

## Tech Stack

- **React 18** + **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion** (accessible animations with `prefers-reduced-motion` support)
- **Lucide React**
- **Noto Sans Devanagari** + **Cormorant Garamond** + **Plus Jakarta Sans**

## Project Structure

```text
src/
  assets/         # Authentic business photography, logo, and media placeholders
  components/     # Reusable UI, navigation, loader, motion primitives, and media slots
  config/         # Centralized business, contact, Google Maps, and media configuration
  data/           # Bilingual Marathi & English copy (translations.js)
  hooks/          # Language context & state (Marathi default)
  sections/       # Hero, About, Owner, Products, Farm, Gallery, Videos, Wholesale, Why Us, Contact, Footer
  styles/         # Tailwind setup and Devanagari typography rules
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Configuration

Update business details, phone/WhatsApp links, Google Maps coordinates, and media assets from one centralized file:

- `src/config/businessConfig.js`
- `src/data/translations.js`
