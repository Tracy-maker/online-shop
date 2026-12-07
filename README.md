# Online Shop — E-commerce system

A multi-workspace e-commerce prototype consisting of a customer storefront, administration interface and Express/MongoDB backend.

## Technology stack

React, TypeScript, Vite, Node.js, Express, Mongoose, MongoDB, Cloudinary and provider integration tooling.

## Local setup and build

Use Node.js 22 and Yarn Classic as a development baseline. Configure backend database and service credentials privately according to the source configuration. From the root:

```bash
yarn install
yarn dev
yarn build
```

The root build compiles the two frontend applications. It does not test backend services or prove payment processing. The backend defaults to port 4000. Check product browsing, authentication, cart, admin operations and checkout with a dedicated test environment. Do not use production customer records. No production release is asserted.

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


## Implementation boundaries

MongoDB, Cloudinary, email and Stripe-related dependencies require appropriate configuration and separate integration verification. Never commit credentials, customer data or unrestricted keys. The presence of a package or controller does not establish a working live integration. The AI Stylist, administrator product drafts and AI business analysis upgrade is in [PR #1](https://github.com/Tracy-maker/online-shop/pull/1), not claimed as merged or deployed. The original main workspace has no configured backend test suite (its test script is a placeholder).

## Repository file index

Generated from the tracked active tree on `main`; possible secret files and generated outputs are omitted. Paths are grouped by application in the repository, and do not imply that every file is an active feature.

<details>
<summary>Expand active file list (136 files)</summary>

- [`.gitignore`](.gitignore)
- [`README.md`](README.md)
- [`admin/.dockerignore`](admin/.dockerignore)
- [`admin/.eslintrc.cjs`](admin/.eslintrc.cjs)
- [`admin/.gitignore`](admin/.gitignore)
- [`admin/Dockerfile`](admin/Dockerfile)
- [`admin/index.html`](admin/index.html)
- [`admin/package.json`](admin/package.json)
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
- [`admin/src/Pages/Admin.tsx`](admin/src/Pages/Admin.tsx)
- [`admin/src/Pages/ForgotPassword.tsx`](admin/src/Pages/ForgotPassword.tsx)
- [`admin/src/Pages/Login.tsx`](admin/src/Pages/Login.tsx)
- [`admin/src/assets/react.svg`](admin/src/assets/react.svg)
- [`admin/src/index.css`](admin/src/index.css)
- [`admin/src/main.jsx`](admin/src/main.jsx)
- [`admin/src/types/api.types.ts`](admin/src/types/api.types.ts)
- [`admin/src/types/customer.types.ts`](admin/src/types/customer.types.ts)
- [`admin/src/types/feedback.types.ts`](admin/src/types/feedback.types.ts)
- [`admin/src/types/index.ts`](admin/src/types/index.ts)
- [`admin/src/types/order.types.ts`](admin/src/types/order.types.ts)
- [`admin/src/types/product.types.ts`](admin/src/types/product.types.ts)
- [`admin/src/types/user.types.ts`](admin/src/types/user.types.ts)
- [`admin/tsconfig.json`](admin/tsconfig.json)
- [`admin/vite.config.js`](admin/vite.config.js)
- [`backend/.dockerignore`](backend/.dockerignore)
- [`backend/.gitignore`](backend/.gitignore)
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
- [`backend/routes/cartRoute.js`](backend/routes/cartRoute.js)
- [`backend/routes/productRoutes.js`](backend/routes/productRoutes.js)
- [`backend/routes/userRoutes.js`](backend/routes/userRoutes.js)
- [`backend/tsconfig.json`](backend/tsconfig.json)
- [`backend/utils/generateJWTToken.js`](backend/utils/generateJWTToken.js)
- [`backend/utils/generateVerificationToken.js`](backend/utils/generateVerificationToken.js)
- [`frontend/.gitignore`](frontend/.gitignore)
- [`frontend/eslint.config.js`](frontend/eslint.config.js)
- [`frontend/index.html`](frontend/index.html)
- [`frontend/package.json`](frontend/package.json)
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
- [`frontend/src/index.css`](frontend/src/index.css)
- [`frontend/src/lib/utils.js`](frontend/src/lib/utils.js)
- [`frontend/src/main.tsx`](frontend/src/main.tsx)
- [`frontend/tsconfig.json`](frontend/tsconfig.json)
- [`frontend/vite.config.js`](frontend/vite.config.js)
- [`package.json`](package.json)
- [`tsconfig.json`](tsconfig.json)
- [`yarn.lock`](yarn.lock)

</details>
