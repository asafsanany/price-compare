# Price Compare

Monorepo (npm workspaces):

| Path | What |
| --- | --- |
| `apps/api` | Backend: NestJS (TypeScript, ESM, Vitest) |
| `apps/mobile` | Frontend: React Native with Expo (TypeScript) |
| `packages/shared` | Types and constants used by both (`@price-compare/shared`) |

## Requirements

- Node 22+
- npm 11+ (npm 10 crashes resolving this workspace; run `npm i -g npm@11` or use `npx npm@11 install`)

## Setup

```bash
npm install
```

`postinstall` builds `packages/shared`. After changing it, run `npm run build -w @price-compare/shared`.

## Run

```bash
npm run dev:api      # NestJS on http://localhost:3000 (GET /health)
npm run dev:mobile   # Expo dev server; open in Expo Go, or press a / i / w
```

The app calls the API at `EXPO_PUBLIC_API_URL` (default `http://localhost:3000`). On a phone, copy
`apps/mobile/.env.example` to `apps/mobile/.env` and set it to your computer's LAN IP.

## Checks

```bash
npm run typecheck    # all workspaces
npm test             # API unit tests
npm run test:e2e -w @price-compare/api
npm run build        # shared + API
```
