# Online Shop

A full-stack e-commerce project that connects the customer shopping experience with product administration and backend business operations.

## Architecture

The storefront and administration workspace are separate React applications. Both communicate with an Express REST API. Routes and controllers manage business operations, Mongoose models represent persistent data, and dedicated integrations handle images and email.

```mermaid
flowchart TD
    C[Customer] --> F[React storefront]
    A[Administrator] --> U[React administration]
    F --> E[Express REST API]
    U --> E
    E --> R[Routes and controllers]
    R --> M[Mongoose models]
    M --> DB[(MongoDB)]
    R --> S[Image and email services]
```

## Main features

- Product browsing, category filters and shopping cart.
- Account registration and authentication flows.
- Product administration and order management interfaces.
- Backend services for customer, product and order data.

## Project structure

| Directory | Responsibility |
| --- | --- |
| `frontend/` | Customer storefront and shopping experience |
| `admin/` | Product and order administration |
| `backend/routes/`, `backend/controllers/` | API endpoints and business logic |
| `backend/models/` | MongoDB data models |
| `backend/config/`, `backend/middleware/` | Service configuration, authentication and uploads |

**Technology:** React, TypeScript, Vite, Node.js, Express and MongoDB.

## Getting started

Use Node.js 22 and Yarn Classic. Configure database and service credentials privately.

```bash
yarn install
yarn dev
```

Use `yarn build` to build both interfaces.

This is a development project; live payments and end-to-end fulfilment have not been verified. The experimental chat interface is not a production AI integration.
