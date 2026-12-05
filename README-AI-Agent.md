# Rimberio — AI Agent (Local MVP)

The AI upgrade retains the existing React, Express and MongoDB project and routes. It requires no additional npm dependencies.

## Install and configure

If you already have a running local project, back it up and review or merge the updated source files before replacing them. Preserve your local `backend/.env`, installed dependencies and database. If using a separate full-project directory, follow [Local Setup](README-Local-Setup.md), then copy the required local environment configuration privately. Keep the same MongoDB URI to access existing products.

Stop the existing services with Ctrl+C in the VS Code terminal. Add these settings to `backend/.env` without removing your existing database or administrator settings:

```dotenv
OPENAI_API_KEY=your-api-key
OPENAI_MODEL=gpt-6.1-terra
AI_SHOP_ENABLED=true
```

Create a key at https://platform.openai.com/api-keys. API billing is separate from ChatGPT subscriptions. Model availability depends on your account; the example model identifier has not been verified with a live API call. Set `OPENAI_MODEL` to an available model that supports Chat Completions and tool calling. Keep the key server-side; never commit it to GitHub or share it in chat.

Public shopping assistance is disabled by default in the environment example. Enable it only for local testing. User requests, selected product fields and aggregate metrics are sent to the model provider; order addresses, customer names and email addresses are not sent by the tools. Do not enter sensitive personal information.

Run `yarn dev` from the project root. Node.js 22 is recommended (minimum 20).

## Features

| Entry point | Feature |
|---|---|
| http://localhost:5173 | AI Stylist: queries existing products and returns product links and recorded size availability. |
| http://localhost:5174/addproduct | AI product listing: after administrator login, enter a product name and verified facts to generate English titles, descriptions and SEO suggestions. Review the draft before applying it; publishing is manual. |
| http://localhost:5174/ai-business | AI Business Analyst: after administrator login, query paid orders, recorded order amounts, average order value and inventory levels over supported reporting periods. |

The `/admin` dashboard includes an AI Business Analyst entry point. The `/addproduct` form supports inventory quantities per size. The original form initialised quantities to zero; existing stock records are not automatically rewritten.

## Acceptance checklist

- Confirm that http://localhost:4000/api/health returns `success: true`.
- Sign in to the admin application and open Add Product. Enter a name and verified facts, select Generate AI Draft, review the result, then apply the title and description. Complete the original category, price, size, image and stock fields before submitting manually.
- In the storefront chat, ask `Find women's tops under $50 in size M`. Matching products should have valid product links. If no products appear, check the actual categories, prices and inventory. Ask a follow-up question with a different budget.
- In AI Business Analyst, ask `Summarise paid orders over the last 7 days.` and check the `sales_summary` tool. Ask `Which products have recorded stock of 5 units or less?` and check `inventory_summary`.
- Sign out and confirm that the administrator AI endpoints reject unauthorised requests.
- Run `node --test backend/tests/ai.test.js` from the root. These tests use simulated models and database tools and do not consume API credits.

## Implementation and scope

- `backend/ai/agent.js`: multi-turn function calling, tool allowlist, round limit, timeout and error handling.
- `backend/ai/tools.js`: read-only product, sales and inventory queries with validated filter arguments.
- `backend/routes/aiRoutes.js`: storefront and administrator endpoints, administrator JWT validation and local in-memory rate limiting.
- `frontend/src/Components/AIChatWindow.tsx`: connected shopping assistant.
- `admin/src/Pages/AIBusiness.tsx`: business analysis workspace.
- `admin/src/Components/AddProduct.tsx`: AI text drafts and inventory quantity inputs.
- SEO titles and descriptions are copyable suggestions only; the original product model has no SEO fields. Image recognition, RAG, order tracking, automated promotions, automatic price changes and order placement are not implemented.
- The original Stripe payment flow uses a placeholder client secret and the order controller is not mounted as a route. Reports can only analyse existing order records. The original data model does not include the refund, currency, profit and traffic fields required to calculate net revenue or conversion rates. Recorded stock is not independently verified physical stock.
- This is a local MVP, not a public production deployment. Production use requires stronger authentication, rate limiting, cost quotas, privacy and security review, and real payment and order acceptance tests. The AI does not automatically write to the database or perform financial actions.
- Nine Node unit tests and backend JavaScript syntax checks were previously completed, along with transpilation syntax checks on modified TypeScript/TSX files. Full Vite builds and live OpenAI, MongoDB and Cloudinary integration tests remain outstanding.

API reference: https://developers.openai.com/api/docs/guides/function-calling
