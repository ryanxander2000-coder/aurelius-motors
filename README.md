# Aurelius Motors

A fictional premium pre-owned luxury and performance automobile dealership concept by JGMNR. Built with React and Vite.

## Development

```sh
npm run dev
npm run build
npm run lint
npm run preview
```

## Foundation

- React Router routes are configured in `src/App.jsx`.
- Shared layout components live in `src/components/layout/`.
- Reusable editorial placeholder layout lives in `src/components/pages/`.
- Individual route components live in `src/pages/`.
- Navigation data lives in `src/data/`.
- Manufacturer and fictional demonstration vehicle records live in `src/data/brands.js` and `src/data/vehicles.js`.
- Design tokens and global, layout, and page styles live in `src/styles/`.
- Brand colors, typography, and shared layout values are defined in `src/styles/tokens.css`.

## Catalogue demonstration data

The catalogue contains 50 fictional vehicle records, with five examples per manufacturer. Prices, registration numbers, ownership details, service entries, and availability labels are portfolio data, not verified dealership inventory. Vehicle photographs are illustrative model photography; they do not document any specific listed vehicle or represent live stock.

Vehicle photographs are stored locally in `src/assets/vehicles/`. Photographer names, source pages, and license details for each image are recorded in [`src/data/vehicleImageCredits.json`](./src/data/vehicleImageCredits.json) and linked from the catalogue and vehicle detail views.
