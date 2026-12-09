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

In development the app calls the API on the computer running the Expo dev server, port 3000
(the address is shown on the home screen). Phone and computer must be on the same Wi-Fi.
To point it elsewhere, set `EXPO_PUBLIC_API_URL` in `apps/mobile/.env` and restart with `npx expo start -c`.

## Checks

```bash
npm run typecheck    # all workspaces
npm test             # API unit tests
npm run test:e2e -w @price-compare/api
npm run build        # shared + API
```
