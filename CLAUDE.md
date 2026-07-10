# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Rentiva is a **portfolio demo**: a rent-guarantee platform UI that runs 100% without a backend. All GraphQL operations resolve against client-side mocks; auth is simulated. Everything brand-related (name, palette, insurers "Fidenza Fianzas" / "Seguros Cumbre", people, data) is fictional.

`AGENTS.md` documents coding style, naming conventions, and component patterns — read it for those. This file covers the parts that aren't obvious from file-level browsing.

## Commands

```bash
npm run dev         # Remix + Vite dev server
npm run build       # Production build (remix vite:build)
npm run start       # Serve the production build
npm run typecheck   # tsc --noEmit, strict
npm run lint        # ESLint, uses ./node_modules/.cache/eslint
npm run create-index  # Regenerate barrel exports in app/lib/atomic/**
```

No test infrastructure is configured.

A Husky pre-commit hook runs `npm run create-index` and `git add app/lib .` — regenerated `app/lib/atomic/<layer>/index.ts` files get pulled into whatever commit you're making. If you edit those barrel files by hand, `scripts/createIndex.mjs` will overwrite them. To change exports, add/remove folders under `app/lib/atomic/{atoms,molecules,organisms,templates}/<ComponentName>/` and let the script regenerate.

## Architecture

### Stack

Remix v2 (Vite) + TypeScript strict + Apollo Client (GraphQL) + Zustand + HeroUI + Tailwind. Node >= 20.

### Path aliases

- `~/*` → `./app/*`
- `@/*` → `./app/lib/*`

### Demo mode (the load-bearing part)

`VITE_DEMO_MODE` defaults to ON (`!== "false"`). In demo mode:

- **GraphQL**: `createApolloClient` (`app/service/apollo.client.ts`) and `usePublicApolloClient` (`app/hooks/usePublicApolloClient.ts`) use `createMockLink()` from `app/mocks/` instead of an `HttpLink`. The mock link dispatches by `operationName` against a handler registry, backed by a demo DB (`app/mocks/db.ts`) persisted in `localStorage("demoDb")` — mutations really write, follow-up queries really read. Operations without a handler get a generic filled response and a `[demo]` console warning. `app/mocks/shape.ts` fills every requested selection-set field and injects `__typename` so `InMemoryCache` stays quiet.
- **Auth**: `app/config/firebase.ts` is a stub that keeps the original Firebase-module API surface (same exports, same `FirebaseUser` shape) but never touches the network. Any credential logs in; `DemoLoginCard` on the login screen picks one of the 6 roles. The demo token is a **well-formed fake JWT** with a far-future `exp` — `app/utils/tokenUtils.ts` decodes it with `jwt-decode`, so a plain string would break the session logic.
- **Role plumbing**: the selected role is stored in the demo DB; mock handlers `GetCurrentLoginUser` and `GetWorkspace` answer consistently with it, and `app/hooks/useCurrentRole.ts` derives the role through the real code path (untouched). Sidebar filtering by `allowedRoles` lives in `app/pages/dashboard/utils.tsx`.
- **REST strays**: file upload (`app/hooks/useUploadFile.ts`), the inflation-index fetch in `app/pages/calculator/useCalculatorPage.ts`, and the postal-code lookup (`app/routes/api.cp.$cp.tsx` / `app/service/postalCode.ts`) are all short-circuited to local data.

When adding a new GraphQL operation, also add a mock handler for it in `app/mocks/handlers/<domain>.ts` (registered in `app/mocks/registry.ts`) — otherwise the demo answers with empty data.

### API layer convention (`app/api/<domain>/`)

Each domain (transactions, client, prospect, owner, guarantor, aserta*, etc.) contains `mutations.ts`, query definitions, and `types.ts` (request/response TypeScript types). Query files: the misspelling `querys.ts` is the dominant convention (8 of 11 domains); only `notifications`, `transactions`, and `owner` use `queries.ts` — check before importing. These are consumed by matching hooks in `app/hooks/use<Domain>.ts` that wrap `useQuery` / `useMutation`. Don't inline `gql` in components or hooks.

*Internal names like `aserta`, `Rgp`, `cotizarRGP` survive from the original domain model; in the UI they're presented as the fictional insurer.

### Quote engine

Pricing math lives in the npm package `@rgasesores/cotizador` — the app uses `cotizarRGP`/`CotizadorRGP`, which are pure math with no network calls. Consumed by `app/pages/calculator/useCalculatorPage.ts` and `app/pages/singles/useTransitionsPage.ts`.

### State

Zustand stores in `app/store/` (e.g. `TransactionStore`, `ProspectStore`, `dashboardStore`, `loginStore`). `dashboardStore` holds breadcrumbs that route components populate via `setBreadcrumbs` in a `useEffect`. `loginStore.setFirebaseUser` is the heart of the session: it converts the (stubbed) user into the app `User` and writes `localStorage.authToken`.

### Routing

Remix flat routes in `app/routes/`. Public tokenized forms live under `public.*` — one route per role and person type (físico/moral): owner, prospect, guarantor, joint-obligor, plus `public.collaborator-form.$token` and `public.aserta-form.$idAsertaCase`. Each validates its link token (mocked to always be valid against a seed transaction), then renders a presentational form from `app/pages/public/` whose submit writes into the demo DB. Every public route builds its own Apollo client via `usePublicApolloClient` and wraps content in its own `<ApolloProvider>` — the root client only exists for authenticated sessions.

`.gitignore` has `**/*spec*` (test specs), which also matches any new file whose name contains "pro**spec**t" — `!**/*prospect*` / `!**/*Prospect*` negations keep prospect routes/forms tracked.

### Atomic design layer (`app/lib/atomic/`)

`atoms/` → `molecules/` → `organisms/` → `templates/`. The folder name IS the export name (`AtButton/` → `export { AtButton }`). If a `types.ts(x)` exists in the folder, `scripts/createIndex.mjs` also re-exports `type <ComponentName>Props`. Pages compose templates (`TmDashboard`, `TmHalfImage`, `TmEmailCode`) around page sections from `app/pages/`.

### Pages vs routes vs components

- `app/routes/` — thin wrappers; set breadcrumbs, render a page section inside `<TmDashboard>`.
- `app/pages/<feature>/Sections/` — feature screens.
- `app/components/` — shared composite components outside the atomic layer (modals, filters, domain-aware cards).
- `app/lib/atomic/` — generic UI primitives regenerated into barrel exports.

### Remix + HeroUI bundling quirk

`remix.config.js` forces `@heroui/*`, `@iconify/*`, `chart.js`, `react-chartjs-2`, `framer-motion`, `swiper`, and `zustand` into `serverDependenciesToBundle`. If you add a new ESM-only library that breaks SSR, add it here.

## Environment

No environment variables are required — demo mode is the default. `.env.example` documents the only flag (`VITE_DEMO_MODE`).
