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

Keep both running. In development the app reaches the API through the Expo dev server: `metro.config.js`
forwards `/api/*` to `http://127.0.0.1:3000` (override with `API_PROXY_TARGET`). If the phone can load the
app, it can reach the API, on Wi-Fi or with `npx expo start --tunnel`; no other port needs to be open.
The address in use is shown on the home screen.

To call an API directly (and for release builds), set `EXPO_PUBLIC_API_URL` in `apps/mobile/.env`, then
restart with `npx expo start -c`.

## Checks

```bash
npm run typecheck    # all workspaces
npm test             # API unit tests
npm run test:e2e -w @price-compare/api
npm run build        # shared + API
```
