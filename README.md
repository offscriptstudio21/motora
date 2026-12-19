# MOTORA — Premium Pre-Owned Car Dealership (demo)

A frontend-only dealership website built by OFFSCRIPT STUDIO as a client demo.
React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · Lucide.

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

Deploy to Vercel: import the repo, framework preset "Vite" (build `npm run build`, output `dist`).

## Making it a real dealership's site

| What | Where |
| --- | --- |
| Address, phone, email, hours, WhatsApp number, Google Maps embed URL, social links | `src/config.ts` — all blank in the demo; filling them in updates the footer, contact section, map and every WhatsApp button |
| Vehicles, prices, descriptions, colours | `src/data/vehicles.ts` |
| Real car photos | Put files in `public/cars/` and list them in a vehicle's `photos: []` array, e.g. `['/cars/creta-1.jpg', '/cars/creta-2.jpg']`. The card uses the first photo; the detail view gets a gallery of all of them. |
| Testimonials | `src/components/Testimonials.tsx` — currently labelled samples; replace with genuine feedback |

### Photos

No stock photography is bundled. Until `photos` is filled in, each vehicle shows a built-in
**illustrative render** (clearly labelled as such) generated from its body type and colour, so there
are never broken images. The hero uses the same renderer — swap it for a real photograph in
`src/components/Hero.tsx` before presenting to a client.

### Honesty notes (by design)

- All vehicles, prices and testimonials are fictional and labelled as demonstration content.
- The enquiry form is frontend-only. On submit it says plainly that nothing was delivered and offers a
  prefilled WhatsApp message instead. Connect a real service (or set the WhatsApp number) for production.
- No registration numbers, inspection results or warranties are claimed.

## Structure

```
src/
  components/   Navbar, Hero, VehicleInventory, VehicleFilters, VehicleCard, VehicleDetails,
                FeaturedBrands, WhyMotora, About, HowItWorks, Testimonials, CtaBanner, Contact, Footer
  data/         vehicles.ts
  lib/          filters.ts, format.ts
  pages/        Home.tsx
  config.ts     dealership contact details
```

Filters combine with AND across groups and OR within a group (e.g. Sedan + Hatchback + Petrol).
