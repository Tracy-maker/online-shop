# Rimberio QA Test Suite

This is the canonical test directory for the storefront, administration application and Express API. All test code, fixtures, case identifiers and documentation are maintained in English.

## Suites and commands

Run from the repository root with Node.js 22 and Yarn Classic.

| Suite | Command | Requirements |
| --- | --- | --- |
| Unit | `yarn test` | Root dependencies installed |
| API integration | `yarn test:integration` | Local MongoDB on port 27017 |
| Browser regression | `yarn test:browser` | Local storefront and admin servers; Chromium installed |
| Service smoke | `yarn test:smoke` | Three isolated running services; disabled live AI; test administrator credentials |
| Release requirements | `yarn test:release` | Local frontend servers; known failures must be fixed before release |

```bash
yarn install --frozen-lockfile
yarn test
yarn test:integration
npm install --prefix tests/browser --no-package-lock
(cd tests/browser && npx playwright install chromium)
yarn build
# Start local storefront and admin preview servers in separate terminals.
yarn workspace frontend preview --host 127.0.0.1 --port 5173
yarn workspace admin preview --host 127.0.0.1 --port 5174
# Run from the root in a third terminal.
yarn test:browser
yarn test:release
```

On Linux CI, use `npx playwright install --with-deps chromium`. Browser tests intercept application API calls and block external HTTPS requests. They verify actual browser behavior using synthetic fixtures, not real external services.

The integration suite only accepts a loopback MongoDB address without credentials or a database path. It creates a randomly named test database and drops only that database at teardown. Email, Cloudinary and OpenAI are stubbed; no live provider keys are needed. Test uploads are isolated in a temporary directory.

The smoke suite targets running services rather than mounting route modules. Run it only with an isolated backend, disabled AI, no provider credentials and a test administrator. Set TEST_ADMIN_EMAIL and TEST_ADMIN_PASSWORD to the disposable account. See the GitHub workflow for its complete configuration.

## Test policy

- The unit, API integration, build, smoke and browser regression checks must pass.
- The release-requirements suite runs separately and is intentionally allowed to fail in development CI until existing defects are resolved. Its failures remain visible in job logs and are release blockers.
- Manual and sandbox-provider cases must be signed off using the test plan before production release. Do not infer their results from mock tests.
- Use synthetic records only. Never copy live customer data, production keys or real payment details into tests.
- Add a regression test for every confirmed bug. Keep the test plan and case identifiers in sync with changes.

See [Test Plan](TEST-PLAN.md), [Manual Test Cases](MANUAL-TEST-CASES.md) and [Release Checklist](RELEASE-CHECKLIST.md).
