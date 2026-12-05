# Rimberio Test Plan

## Objective and scope

Validate the React storefront, admin workspace, Express API, MongoDB models and AI tool-calling flows. Verify happy paths, invalid inputs, authorization, boundary conditions and errors. Establish production release criteria without claiming unfinished features are complete.

## Test environments

| Environment | Data and dependencies |
| --- | --- |
| Unit | Synthetic objects; no database or provider access |
| API integration | Disposable local MongoDB; actual Express routers; mocked email, image and AI providers |
| Browser regression | Chromium with local Vite-built applications; intercepted API responses |
| Service smoke | Real backend process and both preview servers; isolated MongoDB |
| Release acceptance | Dedicated staging database, sandbox provider credentials, supported browsers and manual QA |

## Automated coverage matrix

| Case ID | Requirement | Suite | Expected outcome |
| --- | --- | --- | --- |
| MOD-01 to MOD-05 | Product, user, message and order schema validation/defaults | Unit | Valid data accepted; missing and invalid data rejected |
| CAT-02 to CAT-03 | Product API normalization and error handling | Unit | Correct mapping; empty catalog and failed responses handled |
| AI-U01 to AI-U09 | Existing agent validation, safe filtering, product projection, tool execution, allowlist, loop bounds, empty data, metrics and missing credentials | Unit | Deterministic outputs and bounded failures |
| API-01 | Catalog listing and detail | Integration | Seeded data returned; invalid identifier rejected |
| AUTH-01 | Admin authentication | Integration | Wrong password rejected; correct JWT role |
| AUTH-02 | Registration, duplicate account, verification, password hash, login and auth check | Integration | Expected success or rejection; no password returned |
| AUTH-03 | Password reset, expired/reused token and logout | Integration | Token single-use, old password rejected |
| SEC-01 | Admin API authorization | Integration | Missing, invalid, expired and customer tokens rejected |
| CAT-01 | Multipart upload, persistence and removal | Integration | Mock image URL and real stock persisted; removed record absent |
| MSG-01 | Feedback submission, list, reply, seen | Integration | Real database state changes |
| AI-01 | Catalog search, paid-order totals and inventory aggregation | Integration | Exact fixture-backed quantities |
| AI-02 | Disabled/unconfigured AI and tool calling | Integration | Clear configuration error and correct tool traces |
| AI-03 | Draft validation, provider failure and rate limit | Integration | Correct response and rejection paths |
| UI-01 | Category-specific products | Browser | Only correct category records displayed |
| UI-02 | Product/cart quantities, totals and local persistence | Browser | Totals and quantities update correctly |
| UI-03 | Shopping assistant on mobile viewport | Browser | Prompt, answer, product link, clear and close |
| UI-04 | Reset password mismatch | Browser | Form shows validation error |
| UI-05 | Admin login and analytics | Browser | Token forwarded and analysis displayed |
| UI-06 | AI product listing draft | Browser | Facts required; explicit application |
| UI-07 | Product list and order demonstration | Browser | Catalog displayed; demo data identified |
| SMK-01 to SMK-03 | Health, served pages, product endpoint, login and AI authorization | Smoke | Real services respond correctly |
| REL-01 | Catalog-backed product description | Release | Actual description visible, not placeholder |
| REL-02 | Out-of-stock size | Release | Unavailable size disabled |
| REL-03 | Remove whole cart line | Release | All units removed |

AI-U identifiers refer to the nine pre-existing named tests now maintained under tests/unit/ai.test.cjs.

## Test execution and defect management

Record case ID, commit SHA, execution date, environment, fixture, actual result, evidence and status. Valid statuses are Not Run, Passed, Failed and Blocked. A feature can be covered by several tests, and a passed unit test does not imply a passed end-to-end workflow.

For a failure, record severity, reproduction steps, expected and actual behavior, log/screenshot evidence, owner and retest status. Payment integrity, authorization bypass, data loss and exposed credentials are critical release blockers.

## Existing gaps and assumptions

Orders are a demonstration UI; the cart and order routes are not mounted in the current backend. Checkout contains a placeholder payment client secret. Feedback UI calls a different endpoint from the implemented message API and falls back to sample records. Product detail uses hard-coded sizes and description; cart removal decrements one unit. Search uses sample fruit strings. Size filtering does not correctly distinguish individual stocked sizes. SEO suggestions are not persisted as product fields. These are defects or incomplete requirements, not passed features.

The desired release behavior in REL-01 to REL-03 is proposed QA acceptance criteria. Final product rules for inventory, currencies, refunds, order statuses and retention must be agreed before implementation.

## Non-functional scope

Check responsive layouts, keyboard navigation, accessibility, performance, browser compatibility, upload safety, rate limits, secret handling, data integrity and deployment recovery. The manual cases define repeatable checks; no penetration test, formal accessibility certification or load capacity is claimed.
