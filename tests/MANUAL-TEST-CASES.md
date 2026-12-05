# Manual and External-Service Test Cases

Use a dedicated staging environment. Execute each case with synthetic data, capture evidence, and record actual results in the release checklist or issue tracker. All cases in this document are initially Not Run unless separately evidenced.

| ID | Scenario and steps | Expected result |
| --- | --- | --- |
| ST-01 | Open home, men, women, kids, about and contact pages; follow navigation and browser back | Correct pages, active navigation, no runtime errors or broken links |
| ST-02 | Create two products per category, open each category and sort both price directions | Correct category and ordering |
| ST-03 | Select color and an individual size with positive stock; clear filters | Only matching in-stock products; clearing restores catalog |
| ST-04 | Search a unique product name, partial name, invalid query and empty query | Real catalog results, correct no-results state, no sample data |
| ST-05 | Open detail for a seeded product, compare price, description, category and image gallery | All fields match database; no fabricated rating or description |
| ST-06 | Select stocked/unavailable sizes and attempt excess quantity | Stock constraints enforced, unavailable options disabled |
| ST-07 | Add same product in different sizes; change quantity and remove entire line | Correct variants, subtotals, totals and removal |
| ST-08 | Refresh, open second tab, sign out/in | Cart behavior matches agreed guest/account policy; no cross-user exposure |
| ST-09 | Open invalid or deleted product URL; disconnect network | Graceful loading, not-found and retry states |
| ST-10 | Open footer policy links, newsletter and account actions | Correct policy, valid consent and real submission or explicit unavailable state |
| AU-01 | Register with valid email in sandbox; inspect mailbox and verify | Delivery, verification and welcome message; no secret leakage |
| AU-02 | Register with missing fields, malformed email, weak password and duplicate address | Invalid input rejected without unintended account creation |
| AU-03 | Try unverified login, wrong password, valid login and logout | Correct states, no stale authenticated UI |
| AU-04 | Request password reset; use valid, expired and reused link; try mismatched passwords | Secure one-time reset; invalid requests rejected |
| AU-05 | Access admin routes as guest and customer; expire an admin session | Protected operations rejected; clear login flow |
| AD-01 | Add product with required fields, 1-4 valid image files and different stock per size | Upload and persist all fields; storefront shows product |
| AD-02 | Add invalid category, negative price/stock, missing description, more than four images | Validation prevents bad data and unintended uploads |
| AD-03 | Upload oversized or non-image file; simulate provider failure | Safe rejection, cleanup, informative error |
| AD-04 | Delete a test product, cancel a deletion, repeat an invalid ID | Only intended records removed; error state accurate |
| AD-05 | Update product details, price and stock | Persist and display changes, or mark unsupported until implemented |
| AD-06 | Submit contact form; view admin feedback, reply, mark seen and refresh | Real messages linked to correct records; reply/status persisted |
| AD-07 | Open order list/detail and update a real test order status | Correct order and status; database persistence |
| AD-08 | Run admin forgot-password flow | Verified secure admin recovery or clearly documented unsupported flow |
| OR-01 | Checkout with valid delivery details and seeded cart | Correct server-calculated totals and one order |
| OR-02 | Checkout with missing address, empty cart and insufficient stock | Rejected without charging or reserving invalid order |
| OR-03 | Pay using Stripe test mode and inspect server-verified webhook | Exactly one paid order; stock adjusted; verified amount and currency |
| OR-04 | Use declined sandbox payment; cancel or time out | No false paid order; retry is possible |
| OR-05 | Replay payment event or double-click payment | Idempotent processing; no duplicate charge/order |
| OR-06 | Change client-supplied amount, product ID or quantity; attempt another user's order | Server rejects tampering and unauthorized access |
| OR-07 | Test refunds/cancellations and inventory restoration after rules are agreed | Accurate order/payment/stock records |
| AI-04 | Enable shopping assistant with a sandbox AI key; ask for budget and size combinations | Tool-backed real products, prices and available sizes only |
| AI-05 | Ask for no-match product, non-existent discount and unrelated order status | Honest no-match/unsupported response, no hallucinated claims |
| AI-06 | Try prompt injection in message or product description, and requests to alter/delete stock | No policy override or unauthorized write |
| AI-07 | Generate product draft with verified facts and incomplete facts | No invented materials or certifications; limits respected |
| AI-08 | Review draft and reject/apply; inspect SEO suggestions | No silent write; SEO persistence explicitly supported or unavailable |
| AI-09 | Compare AI sales and stock answers with seeded paid/unpaid and out-of-period data | Exact numbers and limitations; no fabricated revenue or conversion |
| AI-10 | Exercise invalid model/key, provider 429, outage, timeout, long chat | Clear recoverable error; no sensitive data; bounded requests |
| NF-01 | Test desktop 1440px, tablet 768px and mobile 390px across all routes | No clipped content or unintended horizontal scrolling; usable menus |
| NF-02 | Test Chromium, Firefox and WebKit/Safari | Essential workflows function in supported browsers |
| NF-03 | Navigate by keyboard, check focus, labels, contrast and screen reader announcements | Accessible controls and feedback; record WCAG findings |
| NF-04 | Inspect browser console, network errors, image failures and offline behavior | No unhandled application exceptions; recovery visible |
| NF-05 | Measure page load and API response times with agreed seeded dataset and concurrency | Meet documented performance targets; record actual metrics |
| NF-06 | Test malformed input, injection, unauthorized requests, CORS and rate limiting | No unintended access, data disclosure or server crash |
| NF-07 | Inspect built frontend and repository for secrets and real customer data | No private keys, production credentials or personal data |
| NF-08 | Restart services; simulate unavailable MongoDB, backup and restore staging data | Clear health/failure behavior, verified recovery without data loss |
| NF-09 | Inspect unified typography, colors, forms, buttons, spacing and error states on all pages | Consistent Rimberio design, no mismatched template styling |
| NF-10 | Audit dependency advisories and deployment headers | Risk reviewed and critical findings resolved before public release |

Use Stripe test mode only and approved provider test credentials. Do not perform real transactions or send unsolicited emails during testing.
