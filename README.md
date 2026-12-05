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
