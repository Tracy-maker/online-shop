# Rimberio

A fashion e-commerce project with a customer storefront, administration workspace and AI-assisted shopping and business analysis.

## Applications

| Application | Stack | Local URL |
|---|---|---|
| Storefront | React, TypeScript, Vite | http://localhost:5173 |
| Administration | React, TypeScript, Vite | http://localhost:5174 |
| API | Node.js, Express, MongoDB | http://localhost:4000/api/health |

## Getting started

Use Node.js 22, Yarn Classic and a MongoDB database. Follow [Local Setup](README-Local-Setup.md) to install dependencies and configure server-side environment variables. Start the development services from the root with `yarn dev`.

## Documentation

- [Local Setup and Recovery](README-Local-Setup.md)
- [AI Agent Setup and Testing](README-AI-Agent.md)
- [Unified Design System](README-Design-System.md)
- [QA Test Suite and Test Plan](tests/README.md)

## Development checks

```bash
yarn test
yarn build
```

See the QA test suite for unit, MongoDB integration, browser, smoke and release checks. External provider sandbox tests and full production acceptance are still required. This project is a local MVP, not a production-ready deployment.

## Security and contribution guidelines

Keep real environment files, credentials and customer data out of version control. Use the provided `.env.example` as a configuration reference. Use English for code comments, identifiers, file names, documentation, interface copy, commit messages and pull request descriptions. Review changes in a separate branch before merging.


![Rimberio storefront brand](frontend/public/rimberio.svg)

## System architecture

```mermaid
flowchart TD
 C[Customer] --> F[React storefront]
 A[Administrator] --> U[React admin workspace]
 F --> E[Express API]
 U --> E
 E --> R[Routes and controllers]
 R --> M[Mongoose models]
 M --> DB[(MongoDB)]
 R --> X[Cloudinary and email services]
 F --> S[AI Stylist]
 U --> B[AI business analysis and product drafts]
 S --> AG[Bounded server-side agent]
 B --> AG
 AG --> M
 AG --> L[Configured model provider]
```

## Business and data flow

```mermaid
flowchart LR
 P[Browse catalog] --> D[Product details]
 D --> B[Cart]
 B --> C[Checkout interface]
 C --> O[Order-processing boundary]
 O --> A[Administration and order review]
```

The diagram describes the intended application structure, not proof of a completed payment or fulfillment integration. Product, cart, order, and user modules are separated; actual API routes and access checks determine which operations are available.

## Source responsibilities

| Path | Purpose |
|---|---|
| `frontend/src/App.tsx`, `frontend/src/main.tsx` | Storefront navigation and entry |
| `frontend/src/Pages/` | Shopping, product, cart, checkout, account and informational pages |
| `frontend/src/Components/` | Catalog cards, search, filters, cart, product display and other reusable UI |
| `frontend/src/Context/` | Authentication and shopping state |
| `frontend/src/Assets/`, `frontend/src/index.css` | Catalog imagery, local collection data and styling |
| `admin/src/App.tsx`, `admin/src/Pages/` | Administrator navigation and access screens |
| `admin/src/Components/` | Product management, order lists, customer feedback and dashboard views |
| `admin/src/types/` | TypeScript data contracts for products, users, customers and orders |
| `backend/index.js` | Express entry, database connection, middleware and mounted routes |
| `backend/routes/`, `backend/controllers/` | HTTP request mapping and application operations |
| `backend/models/` | Mongoose schemas for products, orders, users and messages |
| `backend/config/`, `backend/middleware/` | Provider configuration, authorization, upload and error handling |
| `backend/resend/`, `backend/utils/` | Email templates and token helpers |
| `package.json` | Workspace orchestration |
| `backend/ai/`, `backend/routes/aiRoutes.js` | AI tools, bounded calls and access checks |
| `frontend/src/lib/products.ts`, `admin/src/lib/ai.ts` | Client-side integration helpers |
| `tests/`, `backend/tests/`, `.github/workflows/verification.yml` | Unit, integration, browser, smoke and release checks |

## Implementation boundaries

MongoDB, Cloudinary, email and Stripe-related dependencies require appropriate configuration and separate integration verification. Never commit credentials, customer data or unrestricted keys. The presence of a package or controller does not establish a working live integration. The AI features are optional and should remain disabled without authorized server credentials. Product drafts require manual review. AI answers must not invent stock, orders or sales figures. This branch is still under review; see [PR #1](https://github.com/Tracy-maker/online-shop/pull/1).

## Repository file index

Generated from the tracked active tree on `feature/rimberio-upgrade`; possible secret files and generated outputs are omitted. Paths are grouped by application in the repository, and do not imply that every file is an active feature.

<details>
<summary>Expand active file list (171 files)</summary>

- [`.github/workflows/verification.yml`](.github/workflows/verification.yml)
- [`.gitignore`](.gitignore)
- [`README-AI-Agent.md`](README-AI-Agent.md)
- [`README-Design-System.md`](README-Design-System.md)
- [`README-Local-Setup.md`](README-Local-Setup.md)
- [`README.md`](README.md)
- [`admin/.dockerignore`](admin/.dockerignore)
- [`admin/.eslintrc.cjs`](admin/.eslintrc.cjs)
- [`admin/.gitignore`](admin/.gitignore)
- [`admin/Dockerfile`](admin/Dockerfile)
- [`admin/index.html`](admin/index.html)
- [`admin/package.json`](admin/package.json)
- [`admin/postcss.config.cjs`](admin/postcss.config.cjs)
- [`admin/public/rimberio.svg`](admin/public/rimberio.svg)
- [`admin/public/vite.svg`](admin/public/vite.svg)
- [`admin/src/App.tsx`](admin/src/App.tsx)
- [`admin/src/Components/AddProduct.tsx`](admin/src/Components/AddProduct.tsx)
- [`admin/src/Components/CustomerFeedback.tsx`](admin/src/Components/CustomerFeedback.tsx)
- [`admin/src/Components/Footer.tsx`](admin/src/Components/Footer.tsx)
- [`admin/src/Components/Home.tsx`](admin/src/Components/Home.tsx)
- [`admin/src/Components/ListProduct.tsx`](admin/src/Components/ListProduct.tsx)
- [`admin/src/Components/Navbar.tsx`](admin/src/Components/Navbar.tsx)
- [`admin/src/Components/OrderDetails.tsx`](admin/src/Components/OrderDetails.tsx)
- [`admin/src/Components/OrderList.tsx`](admin/src/Components/OrderList.tsx)
- [`admin/src/Components/OrderManagement.tsx`](admin/src/Components/OrderManagement.tsx)
- [`admin/src/Pages/AIBusiness.tsx`](admin/src/Pages/AIBusiness.tsx)
- [`admin/src/Pages/Admin.tsx`](admin/src/Pages/Admin.tsx)
- [`admin/src/Pages/ForgotPassword.tsx`](admin/src/Pages/ForgotPassword.tsx)
- [`admin/src/Pages/Login.tsx`](admin/src/Pages/Login.tsx)
- [`admin/src/assets/react.svg`](admin/src/assets/react.svg)
- [`admin/src/brand.css`](admin/src/brand.css)
- [`admin/src/index.css`](admin/src/index.css)
- [`admin/src/lib/ai.ts`](admin/src/lib/ai.ts)
- [`admin/src/main.jsx`](admin/src/main.jsx)
- [`admin/src/types/api.types.ts`](admin/src/types/api.types.ts)
- [`admin/src/types/customer.types.ts`](admin/src/types/customer.types.ts)
- [`admin/src/types/feedback.types.ts`](admin/src/types/feedback.types.ts)
- [`admin/src/types/index.ts`](admin/src/types/index.ts)
- [`admin/src/types/order.types.ts`](admin/src/types/order.types.ts)
- [`admin/src/types/product.types.ts`](admin/src/types/product.types.ts)
- [`admin/src/types/user.types.ts`](admin/src/types/user.types.ts)
- [`admin/tailwind.config.cjs`](admin/tailwind.config.cjs)
- [`admin/tsconfig.json`](admin/tsconfig.json)
- [`admin/vite.config.js`](admin/vite.config.js)
- [`backend/.dockerignore`](backend/.dockerignore)
- [`backend/.env.example`](backend/.env.example)
- [`backend/.gitignore`](backend/.gitignore)
- [`backend/ai/agent.js`](backend/ai/agent.js)
- [`backend/ai/tools.js`](backend/ai/tools.js)
- [`backend/config/cloudinary.js`](backend/config/cloudinary.js)
- [`backend/config/config.js`](backend/config/config.js)
- [`backend/config/db.js`](backend/config/db.js)
- [`backend/config/transporter.js`](backend/config/transporter.js)
- [`backend/controllers/adminController.js`](backend/controllers/adminController.js)
- [`backend/controllers/cartController.js`](backend/controllers/cartController.js)
- [`backend/controllers/orderController.js`](backend/controllers/orderController.js)
- [`backend/controllers/productController.js`](backend/controllers/productController.js)
- [`backend/controllers/userController.js`](backend/controllers/userController.js)
- [`backend/index.js`](backend/index.js)
- [`backend/middleware/adminAuth.js`](backend/middleware/adminAuth.js)
- [`backend/middleware/auth.js`](backend/middleware/auth.js)
- [`backend/middleware/errorHandler.js`](backend/middleware/errorHandler.js)
- [`backend/middleware/multer.js`](backend/middleware/multer.js)
- [`backend/middleware/verifyToken.js`](backend/middleware/verifyToken.js)
- [`backend/models/messageModel.js`](backend/models/messageModel.js)
- [`backend/models/orderModel.js`](backend/models/orderModel.js)
- [`backend/models/productModel.js`](backend/models/productModel.js)
- [`backend/models/userModel.js`](backend/models/userModel.js)
- [`backend/package.json`](backend/package.json)
- [`backend/resend/email-templates.js`](backend/resend/email-templates.js)
- [`backend/resend/email.js`](backend/resend/email.js)
- [`backend/routes/adminRoutes.js`](backend/routes/adminRoutes.js)
- [`backend/routes/aiRoutes.js`](backend/routes/aiRoutes.js)
- [`backend/routes/cartRoute.js`](backend/routes/cartRoute.js)
- [`backend/routes/productRoutes.js`](backend/routes/productRoutes.js)
- [`backend/routes/userRoutes.js`](backend/routes/userRoutes.js)
- [`backend/tests/ai.test.js`](backend/tests/ai.test.js)
- [`backend/tsconfig.json`](backend/tsconfig.json)
- [`backend/utils/generateJWTToken.js`](backend/utils/generateJWTToken.js)
- [`backend/utils/generateVerificationToken.js`](backend/utils/generateVerificationToken.js)
- [`frontend/.gitignore`](frontend/.gitignore)
- [`frontend/eslint.config.js`](frontend/eslint.config.js)
- [`frontend/index.html`](frontend/index.html)
- [`frontend/package.json`](frontend/package.json)
- [`frontend/postcss.config.cjs`](frontend/postcss.config.cjs)
- [`frontend/public/rimberio.svg`](frontend/public/rimberio.svg)
- [`frontend/public/vite.svg`](frontend/public/vite.svg)
- [`frontend/src/App.tsx`](frontend/src/App.tsx)
- [`frontend/src/Assets/arrow.png`](frontend/src/Assets/arrow.png)
- [`frontend/src/Assets/breadcrum_arrow.png`](frontend/src/Assets/breadcrum_arrow.png)
- [`frontend/src/Assets/cart_cross_icon.png`](frontend/src/Assets/cart_cross_icon.png)
- [`frontend/src/Assets/cart_icon.png`](frontend/src/Assets/cart_icon.png)
- [`frontend/src/Assets/cart_product_icon.png`](frontend/src/Assets/cart_product_icon.png)
- [`frontend/src/Assets/dropdown_icon.png`](frontend/src/Assets/dropdown_icon.png)
- [`frontend/src/Assets/instagram_icon.png`](frontend/src/Assets/instagram_icon.png)
- [`frontend/src/Assets/leaf.png`](frontend/src/Assets/leaf.png)
- [`frontend/src/Assets/main.mp4`](frontend/src/Assets/main.mp4)
- [`frontend/src/Assets/new_collections.js`](frontend/src/Assets/new_collections.js)
- [`frontend/src/Assets/pintester_icon.png`](frontend/src/Assets/pintester_icon.png)
- [`frontend/src/Assets/star_dull_icon.png`](frontend/src/Assets/star_dull_icon.png)
- [`frontend/src/Assets/star_icon.png`](frontend/src/Assets/star_icon.png)
- [`frontend/src/Assets/whatsapp_icon.png`](frontend/src/Assets/whatsapp_icon.png)
- [`frontend/src/Components/AIChatWindow.tsx`](frontend/src/Components/AIChatWindow.tsx)
- [`frontend/src/Components/Breadcrum.tsx`](frontend/src/Components/Breadcrum.tsx)
- [`frontend/src/Components/Card.tsx`](frontend/src/Components/Card.tsx)
- [`frontend/src/Components/CartItems.tsx`](frontend/src/Components/CartItems.tsx)
- [`frontend/src/Components/CategorySection.tsx`](frontend/src/Components/CategorySection.tsx)
- [`frontend/src/Components/DescriptionBox.css`](frontend/src/Components/DescriptionBox.css)
- [`frontend/src/Components/DescriptionBox.tsx`](frontend/src/Components/DescriptionBox.tsx)
- [`frontend/src/Components/Disclaimer.tsx`](frontend/src/Components/Disclaimer.tsx)
- [`frontend/src/Components/Filter.tsx`](frontend/src/Components/Filter.tsx)
- [`frontend/src/Components/Footer.tsx`](frontend/src/Components/Footer.tsx)
- [`frontend/src/Components/Hero.tsx`](frontend/src/Components/Hero.tsx)
- [`frontend/src/Components/Item.css`](frontend/src/Components/Item.css)
- [`frontend/src/Components/Item.tsx`](frontend/src/Components/Item.tsx)
- [`frontend/src/Components/Navbar.tsx`](frontend/src/Components/Navbar.tsx)
- [`frontend/src/Components/NewCollections.tsx`](frontend/src/Components/NewCollections.tsx)
- [`frontend/src/Components/NewsLetter.tsx`](frontend/src/Components/NewsLetter.tsx)
- [`frontend/src/Components/Offers.tsx`](frontend/src/Components/Offers.tsx)
- [`frontend/src/Components/OurStory.tsx`](frontend/src/Components/OurStory.tsx)
- [`frontend/src/Components/Popular.tsx`](frontend/src/Components/Popular.tsx)
- [`frontend/src/Components/PrivacyPolicy.tsx`](frontend/src/Components/PrivacyPolicy.tsx)
- [`frontend/src/Components/ProductDisplay.css`](frontend/src/Components/ProductDisplay.css)
- [`frontend/src/Components/ProductDisplay.tsx`](frontend/src/Components/ProductDisplay.tsx)
- [`frontend/src/Components/RelatedProducts.css`](frontend/src/Components/RelatedProducts.css)
- [`frontend/src/Components/RelatedProducts.tsx`](frontend/src/Components/RelatedProducts.tsx)
- [`frontend/src/Components/ReturnPolicy.tsx`](frontend/src/Components/ReturnPolicy.tsx)
- [`frontend/src/Components/SearchBar.tsx`](frontend/src/Components/SearchBar.tsx)
- [`frontend/src/Components/TermsOfService.tsx`](frontend/src/Components/TermsOfService.tsx)
- [`frontend/src/Components/Toast.tsx`](frontend/src/Components/Toast.tsx)
- [`frontend/src/Components/Toaster.tsx`](frontend/src/Components/Toaster.tsx)
- [`frontend/src/Components/UserProfile.tsx`](frontend/src/Components/UserProfile.tsx)
- [`frontend/src/Context/AuthContext.tsx`](frontend/src/Context/AuthContext.tsx)
- [`frontend/src/Context/ShopContext.tsx`](frontend/src/Context/ShopContext.tsx)
- [`frontend/src/Pages/About.tsx`](frontend/src/Pages/About.tsx)
- [`frontend/src/Pages/Cart.tsx`](frontend/src/Pages/Cart.tsx)
- [`frontend/src/Pages/Checkout.tsx`](frontend/src/Pages/Checkout.tsx)
- [`frontend/src/Pages/Contact.tsx`](frontend/src/Pages/Contact.tsx)
- [`frontend/src/Pages/ForgetPassword.tsx`](frontend/src/Pages/ForgetPassword.tsx)
- [`frontend/src/Pages/LoginSignup.tsx`](frontend/src/Pages/LoginSignup.tsx)
- [`frontend/src/Pages/Product.tsx`](frontend/src/Pages/Product.tsx)
- [`frontend/src/Pages/ResetPassword.tsx`](frontend/src/Pages/ResetPassword.tsx)
- [`frontend/src/Pages/Shop.tsx`](frontend/src/Pages/Shop.tsx)
- [`frontend/src/Pages/ShopCategory.tsx`](frontend/src/Pages/ShopCategory.tsx)
- [`frontend/src/Pages/VerificationEmailPage.tsx`](frontend/src/Pages/VerificationEmailPage.tsx)
- [`frontend/src/brand.css`](frontend/src/brand.css)
- [`frontend/src/index.css`](frontend/src/index.css)
- [`frontend/src/lib/products.ts`](frontend/src/lib/products.ts)
- [`frontend/src/lib/utils.js`](frontend/src/lib/utils.js)
- [`frontend/src/main.tsx`](frontend/src/main.tsx)
- [`frontend/tailwind.config.cjs`](frontend/tailwind.config.cjs)
- [`frontend/tsconfig.json`](frontend/tsconfig.json)
- [`frontend/vite.config.js`](frontend/vite.config.js)
- [`package.json`](package.json)
- [`tests/MANUAL-TEST-CASES.md`](tests/MANUAL-TEST-CASES.md)
- [`tests/README.md`](tests/README.md)
- [`tests/RELEASE-CHECKLIST.md`](tests/RELEASE-CHECKLIST.md)
- [`tests/TEST-PLAN.md`](tests/TEST-PLAN.md)
- [`tests/browser/admin.test.cjs`](tests/browser/admin.test.cjs)
- [`tests/browser/helpers.cjs`](tests/browser/helpers.cjs)
- [`tests/browser/package.json`](tests/browser/package.json)
- [`tests/browser/release.test.cjs`](tests/browser/release.test.cjs)
- [`tests/browser/storefront.test.cjs`](tests/browser/storefront.test.cjs)
- [`tests/fixtures/catalog.cjs`](tests/fixtures/catalog.cjs)
- [`tests/integration/api.test.cjs`](tests/integration/api.test.cjs)
- [`tests/smoke/services.test.cjs`](tests/smoke/services.test.cjs)
- [`tests/unit/ai.test.cjs`](tests/unit/ai.test.cjs)
- [`tests/unit/catalog.test.cjs`](tests/unit/catalog.test.cjs)
- [`tests/unit/models.test.cjs`](tests/unit/models.test.cjs)
- [`tsconfig.json`](tsconfig.json)
- [`yarn.lock`](yarn.lock)

</details>

## AI Business Analyst: period comparison

The authenticated business assistant now exposes `compare_sales_periods` alongside existing sales and stock tools. Two equal rolling windows use a single database aggregation and return paid order counts and amounts. Percentage change is unavailable if the previous amount is zero. The tool does not infer profit, traffic, refunds or currency. See `backend/ai/tools.js`, `backend/routes/aiRoutes.js` and `tests/unit/ai.test.cjs`.
