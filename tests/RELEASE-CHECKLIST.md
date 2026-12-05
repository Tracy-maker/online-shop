# Release Checklist

Target commit: __________  
Environment: __________  
Executed by: __________  
Date: __________

| Gate | Required evidence | Status |
| --- | --- | --- |
| Unit suite | Successful test output for target commit | Not Run |
| API integration | Successful test output using isolated database | Not Run |
| Storefront and admin builds | Build logs for target commit | Not Run |
| Service smoke | Service startup and endpoint logs | Not Run |
| Browser regression | Successful Chromium interaction tests | Not Run |
| Release requirements | REL-01 to REL-03 all pass | Not Run |
| External integrations | AI, image storage, email and payment sandbox evidence | Not Run |
| Orders and checkout | Complete persisted order and payment workflow | Blocked by incomplete implementation |
| Security and data integrity | Authorization, payment integrity, secret review, dependency audit | Not Run |
| Manual UAT | ST, AU, AD, OR, AI and NF cases signed off | Not Run |
| Deployment readiness | Staging configuration, backup and recovery | Not Run |

Do not approve release while any mandatory case is Failed, Blocked or Not Run. A green regression build is not production release approval.

## Execution record

| Case ID | Commit | Date | Expected result | Actual result | Status | Evidence / issue |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | Not Run | |

## Known blockers

- Payment intent and verified order processing are incomplete.
- Order and cart backend routes are not mounted.
- Admin feedback UI does not use the existing messages API.
- Real catalog search and stock-aware size selection are incomplete.
- Product descriptions and full-line cart removal need release regression fixes.
- External providers and responsive/accessibility acceptance are not yet verified.

## Sign-off

QA: __________  
Product owner: __________  
Release decision: Not approved until mandatory gates are satisfied.
