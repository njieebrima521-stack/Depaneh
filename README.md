# DEPANEH

Automotive spare-parts marketplace demonstration for The Gambia, using the existing React, TypeScript and TanStack Start application supplied in the source archive.

## Development and checks

```sh
bun install
npm run dev
npm run test -- --maxWorkers=2
npm run lint
npm run build
```

## Demonstration boundaries

Products, dealer profiles, verification, contacts, accounts, orders, bookings and delivery earnings are demonstrations. Role permissions and authentication are simulated in the browser, not production security. No backend, external APIs, payment processing or live delivery services are connected.

Demo state is retained in browser storage. Newly uploaded image bytes and temporary image URLs are deliberately excluded from saved state. Generated catalog and mechanic illustrations replace inaccessible image references from the archive; they are not photographs of actual listings or a real service provider.

Use the account switcher in the header or menu to explore Vehicle Owner, Mechanic, Dealer, Delivery and Administrator workspaces. Mechanic “Spare Parts” opens Part Requests; marketplace browsing is available separately in the menu.

See `roadmap.md` for verified status and the limits of the regression checks.
