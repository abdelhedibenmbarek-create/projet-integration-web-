# STRIDE — Sports shop front-end

A responsive, multi-page sports shop student project built with **HTML5, CSS3 and vanilla JavaScript**. No frameworks and no backend.

## Pages
- `index.html` — home, categories, featured products and newsletter demo.
- `shop.html` — product listing, category filters and price sorting.
- `product.html` — product detail page
- `bag.html` — shopping bag with quantity controls, remove buttons and subtotal (uses `?id=1` through `?id=6`).
- `about.html` — promotions and discounted products.
- `contact.html` — accessible contact form with client-side demo confirmation.

## Run locally
Open `index.html` in your browser, or use VS Code's Live Server extension. The project does not require a build step.

## Features
- Mobile-first responsive layout using Flexbox, CSS Grid, fluid `clamp()` typography and a media query.
- Design tokens at primitive and semantic levels.
- CSS organized with `@layer`, BEM-style component classes and nested selectors.
- Reusable product cards generated from a JavaScript data array.
- Mobile navigation, light/dark theme toggle and localStorage shopping bag with a working bag page, quantity controls, remove buttons and subtotal.
- Category filtering, sorting and product detail routing via query string.
- Keyboard focus styles, skip link, labels, semantic landmarks, alt text and live status messages.
- Reduced-motion preference support.

## Project structure
```text
sport-shop/
├── index.html
├── shop.html
├── product.html
├── bag.html
├── about.html
├── contact.html
├── README.md
└── assets/
    ├── app.js
    └── styles.css
```

## Important notes for the assignment
- This is a front-end demonstration only. The cart counter is stored in the browser; there is no checkout, payment, account system or server.
- The contact and newsletter forms show demo confirmations and do not transmit or store form submissions.
- Product photos are loaded from Unsplash, so an internet connection is needed for those images.
- Before publishing, replace demo content, verify image licenses/attribution requirements, and add your own project/team details.

## Suggested Git workflow
Create a public GitHub repository, then commit in small meaningful steps, for example:
1. `chore: initialize project structure`
2. `feat: add responsive page layouts`
3. `feat: build product listing and detail views`
4. `feat: add theme, navigation and bag interactions`
5. `docs: add project documentation`


## Currency
All sample product prices and bag totals are displayed in Tunisian dinars (DT). These are fictional demo prices and can be edited in `assets/app.js`.


## CSS layer architecture
The main `assets/styles.css` file imports six separate stylesheets in cascade order: `reset`, `tokens`, `base`, `layout`, `components`, and `utilities`. Each layer's rules are kept in its own file under `assets/layers/`.


## Simple CSS version
The six CSS layers have been rewritten with beginner-friendly properties and straightforward selectors. Each layer stays in its own file, and `assets/styles.css` imports them in order. Responsive rules are kept at the end of `layout.css`.


## Conformité au cours d'Intégration Web

- CSS organisé en couches `reset`, `tokens`, `base`, `layout`, `components` et `utilities` dans `assets/styles.css`.
- Design tokens sémantiques centralisés dans `assets/layers/tokens.css`, avec thème sombre via `data-theme="dark"`.
- Classes de composants nommées selon BEM (`bloc__element--modificateur`).
- Mise en page mobile-first avec Flexbox, Grid et paliers `40rem` / `64rem`.
- Grille produits fluide avec `repeat(auto-fit, minmax(14rem, 1fr))`.
- Images produits responsives avec `picture`, `srcset`, `sizes`, dimensions explicites et `loading="lazy"`.
- Bandeau de collection avec direction artistique mobile / grand écran, `fetchpriority="high"` et sans lazy loading.
- Effets de survol limités aux appareils qui prennent en charge le hover et respect de `prefers-reduced-motion`.

Les images de démonstration sont servies par Unsplash. Les prix sont fictifs et exprimés en DT. Le paiement n'est pas connecté.
