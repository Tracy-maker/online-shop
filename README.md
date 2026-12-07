# Online Shop

An e-commerce project that explores how a customer-facing shop, an administration interface and a backend work together. The project covers product browsing, account flows, shopping carts and product administration.

## How it works

The storefront and admin interface are separate React applications. Both communicate with an Express backend. The backend organises requests into routes and controllers and uses Mongoose models to work with MongoDB. Image storage and email integrations are handled through separate service configuration.

```mermaid
flowchart TD
    C[Customer] --> F[React storefront]
    A[Administrator] --> U[React admin]
    F --> E[Express API]
    U --> E
    E --> R[Routes and controllers]
    R --> M[Mongoose models]
    M --> DB[(MongoDB)]
    R --> S[Image and email services]
```

## Project structure

| Folder | What it does |
| --- | --- |
| `frontend/` | Customer storefront, product pages and cart |
| `admin/` | Product management and administration screens |
| `backend/routes/` and `backend/controllers/` | API endpoints and business operations |
| `backend/models/` | Product, user and order data models |
| `backend/config/` and `backend/middleware/` | Service configuration, authentication and uploads |

**Built with:** React, TypeScript, Vite, Node.js, Express and MongoDB.

## Run locally

Use Node.js 22 and Yarn Classic. Configure the backend database and service credentials privately before starting.

```bash
yarn install
yarn dev
yarn build
```

This is a development project. Live payment processing and complete order fulfilment are not yet verified.
