# Balansi: System Architecture

> **Purpose:** describe how Balansi's apps, shared packages, and services fit together.
> **Not here:** product behavior (`PRD.md`), code conventions (`RULES.md`), data invariants (`SCHEMA.md`), or stack rationale (`RECOMMENDED.md`).
> **Status:** The Expo app has a working Clerk client-side authentication flow, an initial signed-in tab shell, and an early Supabase client setup. The Dashboard renders a static summary from a hard-coded mock fixture; it is not connected to user data. Finance data access and mutations are not implemented. Planned components below are not implemented unless marked current.
> **Conflict order:** follow `RULES.md`. Record conflicts here rather than silently choosing a design.

---

## 1. Current System

- `apps/mobile` is an Expo SDK 58, React Native, TypeScript app using Expo Router and NativeWind.
- The root Expo Router layout wraps the app in `ClerkProvider` with Clerk's Expo secure token cache. It waits for Clerk to load and routes signed-out users to `(auth)` and signed-in users to `(tabs)`.
- `(auth)/SignIn.tsx` and `(auth)/SignUp.tsx` implement custom email/password screens. Sign-up requires a username and email verification; sign-in includes password reset and supported email, phone, TOTP, and backup-code verification steps. Shared NativeWind UI and validation live in `src/components/auth/AuthUI.tsx`.
- The Settings tab exposes sign-out. The flow requires `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`; the app renders a setup message when it is missing.
- The signed-in tab bar is generated from `apps/mobile/constants/data.ts` and uses SVG icon components mapped in `apps/mobile/constants/icons.ts`. Filled and outlined SVGs are transformed by `react-native-svg-transformer`; their configured source colors are replaced with `currentColor` so the tab tint can follow the active theme. The destinations are Dashboard (`index`), Categories, Accounts, and Settings, with a center Add action slot that opens the Add transaction route.
- The tab bar reads primary, muted, surface, and border colors through `useNativeVariable`. It is absolutely positioned over tab screens at the bottom edge, with a fixed 65pt height and 4pt bottom padding; it does not reserve space for the device bottom inset, so the bar can extend behind the iOS Home indicator. Its appearance and opacity remain system controlled. The Dashboard tab route (`src/app/(tabs)/index.tsx`) renders a time-based greeting, a current-month label based on the device's local date, a Total Owned card, monthly income and expense amounts, four non-functional Explore cards, a My Accounts section with two identical static Savings cards, and a Recent Transactions list. The account cards are hard-coded display placeholders, not user accounts. The Recent Transactions list uses the hard-coded `constants/mock.ts` fixture and `utils/transactions.ts` to sort newest-first and group rows by month; the rows are not labeled as sample data. The reusable `dashboard/ViewAllButton.tsx` accepts an Expo Router `href`; both dashboard section actions direct to the Accounts placeholder. The summary amounts are synchronously derived from the same fixture by `utils/dashboard.ts` and filtered to the current month; fixture transaction dates remain unchanged. Neither the summary nor the list is fetched or scoped to the signed-in Clerk user, and the fixture figures are not labeled as sample data. Categories, Accounts, and Add otherwise remain placeholders. Profile and live finance flows are not implemented.
- The raised Add tab control and its Reanimated press feedback live in `apps/mobile/src/components/navigation/AddTabBarButton.tsx`; `(tabs)/_layout.tsx` declares route order and delegates the control rendering to this component.
- `apps/mobile/utils/date.ts` provides Day.js-based display formatting through `formatDate`. It supports `numeric` (`MM/DD/YYYY`), `text` (`MMMM D, YYYY`), `monthYear` (`MMMM YYYY`), and `monthKey` (`YYYY-MM`) formats, and defaults to the current date when no date is passed. The Dashboard uses the current local date for its month label and summary filter.
- `apps/mobile/utils/supabase.ts` creates a Supabase client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`, with AsyncStorage configured for Supabase Auth session persistence. It does not forward Clerk session tokens, and there are no repositories, queries, or finance data mutations.
- The root `.env.example` documents `EXPO_PUBLIC_SUPABASE_ANON_KEY`, while the client reads `EXPO_PUBLIC_SUPABASE_KEY`; reconcile the example and client before configuring Supabase access. Do not inspect local `.env` files.
- The repository contains `supabase/config.toml`, but no migrations or `seed.sql`; the local config currently names `./seed.sql` as a seed path. Supabase and Clerk provider settings may also be configured externally; no app-level Clerk-to-Supabase integration is present.
- `apps/mobile/app.json` still points the app icon to the Expo starter artwork in `apps/mobile/assets/images/icon.png`; this is not a designed Balansi logo or approved app icon.
- The repository is a pnpm workspace. `packages/core`, `packages/data`, and `apps/web` are planned but absent. `supabase/` currently contains local CLI configuration only.
- The product is mobile-first and fully online. Web is a later platform; offline support is out of scope (`PRD.md`).

### Current Repository Structure

```text
.
├── AGENTS.md                       # Shared agent instructions
├── CLAUDE.md                       # Claude entry instructions
├── .agents/skills/                 # Shared installed skills
├── .claude/skills/                 # Claude skill copies and settings
├── .codex/skills/                  # Codex skill copies
├── apps/
│   └── mobile/                     # Expo application
│       ├── app.json                # Expo app configuration
│       ├── package.json            # Mobile dependencies and scripts
│       ├── global.css               # Tailwind / NativeWind entry point
│       ├── styles/                  # Screen component styles imported by global.css
│       ├── constants/               # Tab destinations, SVG icon registry, and dashboard mock fixture
│       ├── assets/icons/            # Filled and outlined tab SVGs
│       ├── utils/
│       │   ├── date.ts              # Day.js-based date display formats
│       │   ├── dashboard.ts         # Dashboard totals and peso formatting
│       │   ├── greeting.ts          # Time-based dashboard greeting
│       │   ├── transactions.ts      # Date formatting and month-grouped transaction list items
│       │   └── supabase.ts          # Current Supabase client setup
│       └── src/
│           ├── app/
│           │   ├── _layout.tsx     # Clerk provider, auth gate, and root stack
│           │   ├── (auth)/         # Custom sign-in and sign-up screens
│           │   └── (tabs)/         # Dashboard (index.tsx), Categories, Accounts, Settings, Add, and tab layout
│           ├── components/
│           │   ├── accounts/       # Static dashboard account card
│           │   ├── auth/           # Shared custom auth UI and validation
│           │   ├── dashboard/      # Dashboard header, summary, Explore, My Accounts, Recent Transactions
│           │   ├── layout/         # Shared screen container
│           │   └── navigation/     # Tab bar controls
│           └── theme/              # Appearance hook
├── context/
│   ├── ARCHITECTURE.md             # System structure and data flow
│   ├── DESIGN.md                   # Balansi design direction
│   ├── PRD.md                      # Product requirements and feature status
│   ├── RECOMMENDED.md              # Stack rationale and recommendations
│   ├── RULES.md                    # Development conventions
│   ├── SCHEMA.md                   # Proposed data model
│   └── DESIGNS/                    # Design references, tokens, and screen specs
├── package.json                    # Workspace-level scripts
├── pnpm-lock.yaml                  # Locked dependency graph
└── pnpm-workspace.yaml             # Workspace package globs
```

This tree lists the main source and project configuration files; it omits generated files, dependencies, and editor settings. `apps/mobile/assets/` contains Expo app images and SVG navigation icons. The repository has no root `README.md`, `packages/`, Supabase migrations, or `apps/web/` at this time.

## 2. Target System

```mermaid
flowchart TD
    User --> Mobile[Mobile app: Expo]
    User -. later .-> Web[Web app: Next.js]
    Mobile --> Query[Shared data hooks]
    Web -. later .-> Query
    Query --> Repo[Repository functions]
    Repo --> Client[Supabase client]
    Client --> DB[(Supabase Postgres + RLS)]
    Core[Shared core: types, validation, money and domain rules] -. used by .-> Mobile
    Core -. used by .-> Query
    Clerk[Clerk authentication] -->|session token| Client
```

The diagram describes the intended boundaries from `RULES.md`, `SCHEMA.md`, and `RECOMMENDED.md`; it is not a claim about current code.

### Responsibilities

| Component | Responsibility | Status |
|---|---|---|
| `apps/mobile` | Screens, navigation, user interaction, presentation state, and Clerk authentication | Auth flow implemented; data access remains scaffolded |
| `apps/web` | Web UI, if and when the web platform is started | Later; absent |
| `packages/core` | Shared types, Zod validation, money/date helpers, and domain rules; no React or Supabase imports | Planned; absent |
| `packages/data` | Supabase client, repositories, auth adapter, and TanStack Query hooks | Planned; absent |
| Supabase | PostgreSQL, generated API, and RLS | Client utility exists; local Clerk provider disabled; migrations absent |
| Clerk | User sign-in and identity; user records are not copied into Supabase | Expo provider, secure token cache, custom auth screens, route guard, and sign-out are implemented |

## 3. Request and Data Flow

1. **Target flow, not implemented:** a user signs in through Clerk and the app obtains a Clerk session token for requests to Supabase.
2. Screens use TanStack Query hooks from `packages/data`; screens do not call Supabase directly.
3. Hooks call repository functions in `packages/data`. Repositories own Supabase queries and mutations.
4. Supabase validates the session token and applies Postgres RLS to user-owned rows.
5. Shared input validation and business rules live in `packages/core`; server responses and form input are validated at the appropriate boundary.

Steps 1–5 describe the target architecture, not the current runtime flow. The current client has no Clerk `accessToken` callback, and the app does not obtain or forward Clerk session tokens. Add and verify that wiring before treating Supabase requests as Clerk-authenticated; follow current Clerk and Supabase integration documentation.

### Current component state and communication

- Auth screens own their form values, flow steps, and validation/error display with local `useState`; Clerk hooks provide authentication operations through the root `ClerkProvider`. The root route guard reads Clerk auth state and redirects between the auth and tab groups.
- Shared auth controls receive display values and event callbacks through props. The Dashboard screen passes its greeting text, greeting icon, and selected month to `components/dashboard/DashboardHeader.tsx`. It computes fixture-based summary values and passes them, plus its Accounts navigation callback, to `components/dashboard/SummaryCard.tsx`; that card passes individual metric values and presentation choices to its local `SummaryMetric`. There is no current prop-drilling problem or cross-screen finance state to lift.
- `Settings` uses `useAppearance`, which keeps its selected mode in local React state and applies the change through React Native's app-wide `Appearance` API. It currently has one caller and does not persist the preference.
- Dashboard amounts are computed by a pure utility from module-level mock data, not held in React state. There are no Supabase queries or mutations, server-state hooks, global state library, application event emitter, or refs in the current app.
- These are small-app implementation choices, not a requirement to add a state library or provider. Component communication and future data-state conventions are in `RULES.md` section 5a.

## 4. Identity and Data Security

- Clerk is the identity provider. The target is to configure Supabase to accept Clerk as a third-party auth provider; the local `supabase/config.toml` currently has this provider disabled, and the app does not forward Clerk tokens. Supabase Auth user records are not the chosen identity model (`RULES.md` 7b, `SCHEMA.md`).
- Database `user_id` values are text Clerk user IDs. RLS compares `user_id` to the `sub` claim in the verified JWT.
- Every user-owned table must have RLS policies for reads and writes. Insert and update policies must check the new row's owner.
- References between a user's transaction, category, and account must not cross user boundaries. The schema draft recommends composite `(user_id, id)` foreign keys.
- Never put Clerk secret keys or other third-party secrets in the mobile or web apps.
- Verify third-party auth configuration, JWT claims, and RLS behavior against current provider documentation before implementing policies.

See `SCHEMA.md` for the proposed entities and detailed data invariants.

## 5. Database Changes and Initialization

- When database work begins, schema changes must be versioned in `supabase/migrations/`; do not make manual dashboard changes. The directory does not exist yet.
- Until migrations exist, `SCHEMA.md` is the proposed model. Once migrations exist, they define the implemented columns and types.
- Income and expense categories are separate classifications, represented by `main_categories.type`; category reads and pickers filter by the transaction type. The owner has provided eleven expense and six income starter labels in `PRD.md` section 3.1; Miscellaneous is the catch-all for other expenses. Automatic copying and main-category customization remain undecided. Subcategories are intended to be more customizable; the Savings category's accounting semantics remain unresolved (`SCHEMA.md` section 5).
- Actual transactions that select an account change its balance. Account and transaction changes, including edit/archive/restore, must update or reverse that effect atomically. Expected transactions and actual transactions without a selected account do not change balances. Payment status behavior for unpaid rows remains open.
- Monthly and yearly reports are MVP requirements. Transaction/report totals are derived from rows; current account balances reflect manual edits and selected actual transaction effects (`SCHEMA.md`).
- Deleting a Clerk user must also delete that user's rows. Because Clerk identity is external and has no database foreign key, account deletion needs a secure, idempotent server-side cleanup workflow with retry behavior.
- Keep money as integer minor units plus a currency code.

## 6. Feature Organization

Organize by feature as the codebase grows. UI belongs in the relevant app; shared domain logic belongs in `core`; persistence and query hooks belong in `data`. Candidate feature areas are transactions, accounts, and categories, matching the MVP in `PRD.md`.

Naming conventions for feature folders, repositories, hooks, and files are still undecided (`RULES.md`). Avoid creating package or service layers before they are needed.

## 7. Runtime and Operational Constraints

- The app requires connectivity; no offline queue or sync behavior is planned (`PRD.md`).
- Keep transaction lists paginated and index user/date access patterns as queries are implemented (`RULES.md`).
- Use free service tiers only unless the owner approves a paid service (`RULES.md`).
- Expo APIs change across SDK releases. Before changing Expo, EAS, or React Native APIs, use docs matching the installed SDK major version. There is currently no `apps/mobile/AGENTS.md`.

## 8. Unresolved Architecture Decisions

- Whether and when to create `packages/core`, `packages/data`, and Supabase migrations; these are target boundaries, not existing packages.
- Supabase client's Clerk `accessToken` callback and third-party auth/RLS verification. Do not treat Supabase requests as Clerk-authenticated until this is implemented.
- How to test RLS and the Clerk third-party auth setup in local development and CI.
- Whether reports use SQL views or functions; preserve caller RLS in either approach and verify behavior before relying on it.
- File storage, analytics region, and deployment details are not needed for the current MVP implementation and remain undecided where not specified in `RULES.md` or `PRD.md`.
- Whether starter categories are copied automatically and whether users can create/edit main categories; Savings category accounting semantics; paid/not-paid status scope and whether unpaid expenses affect selected account balances; and account balance persistence/manual adjustment semantics.

Do not resolve these by inference in feature work. Check the relevant product and rules documents, then record an agreed decision here when one is made.
