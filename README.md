# DT. SHAHAD — Salla Twilight React

A clinical nutrition storefront theme on the official Salla Twilight React engine. The theme renders real store products, categories, account and cart data from Salla; it does not include a mock storefront or a separate checkout.

## Development

Use Node.js 22.22.2+, 24.15+ or 26+, pnpm 10+ and Salla CLI 3.x.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm check:manifest
pnpm test
```

Link a demo store and start the official local preview:

```sh
salla login
salla theme dev --store <store-id>
salla theme preview --with-editor
```

The `.env` store binding is local only. A published storefront gets the store from its domain. `twilight.json` retains the previous DT. SHAHAD home-block UUIDs and field identifiers. The merchant can add or reorder **Home hero** and **DT. SHAHAD packages**, select real products and a featured package, choose colors and disable motion and particles from the theme editor.

Without configured home blocks the homepage displays the nutrition introduction and package section. For merchants who cannot sell service products, enable the information-plan setting to show three editable plan descriptions and contact links sourced from the store's own public contact settings. Price fields are optional and can be filled after the merchant confirms them. Disable this setting when the merchant is ready to sell services and the section uses live Salla products. Product options, cart, payments, discounts, availability, search, accounts and other flows use Twilight's native functionality and its React wrappers.

Run the responsive browser smoke test on the actual preview URL with `pnpm test:storefront <storefront-preview-url>`.

## Motion and accessibility

- GSAP and ScrollTrigger handle one-time entrances and scroll reveals; Lenis is limited to fine-pointer desktop use and stops for theme drawers/modal scrolling.
- The tsParticles background is decorative, lazy-loaded, limited to desktop, and pauses out of view. Motion mini handles short navigation opacity transitions. Lottie runs only when real navigation is pending longer than 180ms.
- Magic UI Shine Border is adapted under MIT for the hero CTA. React Bits and Aceternity components are not redistributed because their licensing restricts selling/distributing components or themes in marketplaces. The corresponding effects are original implementations.
- Native Salla product carousels and galleries already include a carousel system, so a second Swiper runtime is unnecessary.
- CSS logical properties, responsive grids and reduced-motion settings support Arabic and English, keyboard navigation and touch.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for library licenses.

## Release

The official [Twilight React documentation](https://docs.salla.dev/twilight/react/local-development) explains preview and publication. After validating against the intended store and completing its marketplace listing, submit using `salla theme publish`. Publication is subject to Salla's review and account/listing requirements.
