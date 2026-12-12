# Basic Example

This basic example demonstrates how to use the `payload-authjs` plugin.

## Configuration

- The Auth.js configuration is located in `src/auth.config.ts` and the NextAuth instance is created in `src/auth.ts`.
- In the Payload CMS configuration (`src/payload.config.ts`), we added the `payload-authjs` plugin.
- The middleware uses the authConfig from `src/auth.config.ts` to be [edge-compatible](https://authjs.dev/guides/edge-compatibility).

## Setup

1. Rename the `.env.example` file to `.env` and update the values with your secrets.
2. Install dependencies: `pnpm install`
3. Start the development server: `pnpm run dev`
4. In development, "Sign in with GitHub" uses [Mockatoo](https://github.com/mockatoo/connectors/tree/main/packages/connect-authjs), a mock GitHub provider, so `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET` are only needed in production. `pnpm test:e2e` runs the sign-in test against a local GitHub mock.
