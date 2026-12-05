# Rimberio — Unified Design System

The original customer storefront is the visual reference: Bodoni Moda headings, Poppins body text, white navigation, dark charcoal footers, warm off-white backgrounds and the original lavender, light green and warm orange category colours for women, men and children. The storefront videos, category images and existing product data are retained. The administration area uses the Rimberio Studio identity, and the AI features use Rimberio Intelligence. Existing routes are preserved.

## Run the project

- Keep a backup of your working project. Review and merge changes rather than replacing the entire directory or overwriting your local configuration.
- For a fresh directory, follow [Local Setup](README-Local-Setup.md) and [AI Agent Setup](README-AI-Agent.md). Copy necessary local settings privately; never commit credentials.
- Open the project root in VS Code, stop any running services with Ctrl+C and run `yarn dev`. The design upgrade adds no npm dependencies.

## Pages to review

| Route | Design and functionality |
|---|---|
| http://localhost:5173/ | Storefront home, collections, checkout, login and AI Stylist. |
| http://localhost:5174/ | Admin landing page with original storefront brand video. |
| `/login` and `/forgot-password` | Consistent login and help styling. The old hard-coded administrator credentials are no longer displayed. The original admin password-reset API is not implemented. |
| `/admin` | Five management entry points, pastel category cards and scrollable navigation. |
| `/addproduct` | Product form, size and stock inputs, and AI product copy workspace. |
| `/listproduct` | Product list with horizontal scrolling on narrow screens. |
| `/ordermanagement` | Order list and details; the original sample-order behaviour remains. |
| `/customerfeedback` | Feedback list; the original fallback to sample data on API errors remains. |
| `/ai-business` | AI workspace matching the storefront assistant, retaining read-only tool access. |

## Maintenance

The two applications share equivalent `src/brand.css` files for colour tokens, buttons, forms, chat and branding. Admin-specific layouts are defined in `admin/src/index.css`. The storefront home, collections and other existing pages retain their main content and layouts.

Keep documentation, file and directory names, code comments, identifiers, UI copy and Git commit messages in English. Prefer consistent terminology and existing component conventions. Preserve the ability for customers to enter natural-language questions in other languages.

## Verification scope

This design update changes presentation and layout, not backend APIs, database models, package dependencies or existing routes. Offline source and CSS checks were performed. Actual Vite builds and browser acceptance tests remain outstanding because the project dependencies and live service configurations are not available in the development sandbox. Existing payment, email and AI configuration requirements and limitations are unchanged.
