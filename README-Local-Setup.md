# Rimberio — Local Setup and Recovery

This project restores the original React, Express and MongoDB storefront and administration applications. The recovery changes were checked statically; full runtime acceptance testing is still required.

## Local setup on macOS

1. Install Node.js 22 LTS and MongoDB Community, or prepare a MongoDB Atlas database.
2. From the project root, run `npm install -g yarn@1.22.22` and `yarn install`. Keep the existing `yarn.lock`. The recovery uses axios and bcryptjs already present in the lockfile instead of native bcrypt.
3. Run `cp backend/.env.example backend/.env`. Set the MongoDB URI, administrator email and `JWT_SECRET`. Generate a random secret with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
4. Generate an administrator password hash from the project root:
   ```bash
   node -e "console.log(require('bcryptjs').hashSync(process.argv[1],12))" 'replace-with-your-own-password'
   ```
   Copy the complete result into `ADMIN_PASSWORD_HASH` in `backend/.env`. Never commit real credentials or passwords.
5. Start MongoDB if using a local instance, then run `yarn dev` from the project root.
6. Open the storefront at http://localhost:5173, the admin login at http://localhost:5174/login, the health endpoint at http://localhost:4000/api/health and the product API at http://localhost:4000/api/products/list.
7. Run `yarn build` to check the production frontend builds.

## External services and known limitations

- MongoDB is required. The original database was not included in the source archive; a new database starts without products.
- Cloudinary credentials are required for the existing image-upload flow. The product form defaults the usage field to `casual`. The AI upgrade adds per-size inventory quantities; existing inventory is not automatically corrected.
- Resend requires a valid API key and authorised sender domain or recipient. Missing configuration does not prevent the server from loading, but email-dependent functions will not work. The complete email verification flow has not been verified.
- The original Stripe payment flow uses a placeholder PaymentIntent client secret. Real payments are not connected. Do not enter real card details.
- Cart persistence is local to the browser, rather than using the original incomplete server-side cart. Order management, customer feedback and remote image resources have not been verified end to end.
- The original archive remains unchanged. The recovery preserves the project structure, pages and primary design, and repairs selected configuration, authentication and product APIs. It is not production-ready.
- The development sandbox could not install npm dependencies. Backend syntax checks do not substitute for build or runtime tests.

For AI configuration and visual design details, see [AI Agent setup](README-AI-Agent.md) and [Design system](README-Design-System.md).
