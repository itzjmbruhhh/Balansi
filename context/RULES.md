# Balansi: Rules and Conventions

> **Purpose:** how code is written in this repo. Applies to every task.
> **Not here:** what the product does (`PRD.md`), data model (`SCHEMA.md`), system design (`ARCHITECTURE.md`), stack rationale (`RECOMMENDED.md`).
> **Source tags:** `[RECOMMENDED]` = decided in `RECOMMENDED.md`. `[PREF]` = the owner's stated coding preferences. `[REC]` = recommendation, change freely. `[TODO]` = undecided.
> **Size:** keep under ~200 lines. One line per rule. Link instead of copying.

---

## 1. Doc Map and Conflict Order

| Question | File | Status |
|---|---|---|
| What are we building? | `PRD.md` | exists |
| How is code written? | `RULES.md` | this file |
| What does the data look like? | `SCHEMA.md` until migrations exist, then `supabase/migrations/` | draft exists |
| How is it put together? | `ARCHITECTURE.md` | current implementation and target boundaries |
| How does it look? | `DESIGN.md` | draft exists |
| Why this stack? | `RECOMMENDED.md` (rationale only) | exists |

**Conflict order:**
- Running code, migrations, and passing tests win for *what exists now*.
- `PRD.md` wins for intended behavior.
- `RULES.md` wins for conventions.
- `RECOMMENDED.md` yields to all of the above.
- Flag conflicts instead of silently picking one.

## 2. Project Layout `[RECOMMENDED]`

- The intended pnpm workspace is `apps/mobile` (Expo, current and first), `apps/web` (Next.js, later), `packages/core`, `packages/data`, and `supabase/`. Only `apps/mobile` and Supabase CLI configuration currently exist.
- Mobile is the first platform. Do not create `apps/web` until it is needed. `[stated by owner]`

## 3. Non-Negotiables `[RECOMMENDED]`

1. Target architecture: apps do not make Supabase data calls directly; `packages/data` owns them through repository functions. The current mobile app has a client utility but no data queries; `packages/data` does not exist yet.
2. When created, `packages/core` has no React and no Supabase imports.
3. Money is stored as integer minor units plus a currency code. Never floats.
4. Every future user-owned table has `user_id` and an RLS policy.
5. If transfers are added, each transfer between accounts is one database transaction.
6. When database schema work begins, changes go through migration files in `supabase/migrations/`, never manual dashboard edits.
7. Secret keys and privileged third-party API keys stay server-side (Edge Functions or backend), never in the apps. Client-safe publishable/anon keys may use documented `EXPO_PUBLIC_` variables; never treat them as secrets or expose secret keys in the app.
8. Free tiers only for now. Do not add paid services without asking.
9. Actual transaction writes that affect a selected account balance, and their edit/archive/restore reversals, must be atomic and idempotent at the database boundary. Expected rows and unassigned actual rows do not affect account balances.
10. Deleting a Clerk identity must trigger secure, retry-safe deletion of that user's database rows; no finance data may remain after the account deletion workflow completes.

## 4. TypeScript

- Strict types, meaningful names. No `any` without a written reason. `[PREF]`
- Prefer simplicity over cleverness. No abstraction until it is clearly needed. `[PREF]`
- Avoid comments that restate the code. Code should be self-explanatory. `[PREF]`
- Validate external input (forms, API responses) with Zod schemas from `core` when that package exists. `[REC]`

## 5. React and React Native `[PREF]`

**Components**
- Functional components with one clear responsibility. Split when they grow large or complex.
- Keep logic out of JSX. Extract a named helper instead of nesting logic inline.
- Prefer explicit props and composition; use Context only for genuinely cross-cutting values needed deep in the tree. Do not replace modest prop chains with Context.

**State**
- Keep state minimal and local. Lift it only when necessary.
- Never store derived values in state. Compute them during render.

**`useEffect`**
- Only for real side effects: subscriptions, timers, DOM or native interactions.
- Never for deriving state from props, simple calculations, or state computable during render.
- Always correct dependency arrays. Clean up subscriptions and timers.

**`useCallback`, `useMemo`, `React.memo`**
- Off by default. Use only when:
  - passing a function or value to a memoized child, or
  - there is an expensive computation, or
  - there is a measured performance problem.
- Prefer plain functions for handlers. Do not wrap everything.
- Avoid passing unstable objects or functions as props where it causes needless re-renders.

## 5a. Component Communication and State `[REC]`

- Pass render data down through typed props and user actions up through callback props. Keep UI state in its component; lift it only to the closest common owner when multiple components need the same state.
- Keep derived values out of state. Compute them from the current inputs, as `getDashboardSummary` does for the dashboard fixture.
- Use Context for deep, cross-cutting concerns, not as a default feature store. Clerk's existing provider is appropriate for session state; do not add another provider for state with one local owner.
- Use refs only for imperative native operations such as focusing an input. Use props and state for normal rendering and communication.
- Keep server state separate from client-owned UI state. When the planned data layer exists, screens should use TanStack Query hooks from `packages/data`; repositories own Supabase calls. Do not add a global client-state library to cache server data or before shared client state is demonstrated.
- Extract a custom hook when stateful behavior is genuinely reused or has a clear lifecycle boundary. Keep one-off form and screen state local; keep reusable pure calculations in helpers or `packages/core` when that package exists.
- Do not add an event emitter for ordinary screen communication. Consider one only for a genuinely decoupled plugin-like integration that cannot be expressed through props, Context, or a store.
- Current example: `AuthField` receives `label`, `value`, and `onChangeText`; `AuthButton` receives `onPress`. Future finance screens should consume data hooks, derive display totals from integer minor units, and pass focused values and callbacks to presentational children. These future hooks are not implemented yet.

## 6. Data Fetching and Forms

- Target: server data comes from TanStack Query hooks in `packages/data`; screens call hooks, not Supabase. These packages and hooks do not exist yet.
- Every fetch handles loading and error states in the UI. `[PREF]`
- Do not add `useEffect` for fetching when a Query hook covers it. Use `useEffect` for fetching only when a real side effect requires it. `[PREF]`
- Target: forms use React Hook Form with Zod schemas from `core`. Neither package is currently installed/implemented as a shared data layer; the existing auth forms use local React state and Clerk.
- Paginate transaction lists, and index `(user_id, date)`. `[RECOMMENDED]`

## 7. Mobile Styling

- **Default: NativeWind v5** (`className`). `[stated by owner]`
- **Fallback: React Native `StyleSheet`**, used if NativeWind v5 cannot do something needed, is unstable in the monorepo, or is abandoned. `[stated by owner]`
- Do not mix both approaches within one component. Pick one per component.
- Pin NativeWind and its peer dependencies (Tailwind, react-native-css, Reanimated) to exact versions and upgrade them deliberately. `[REC]`
- Decision: use NativeWind v5 (release candidate) from the start, accepting pre-release risk, to avoid a later v4-to-v5 migration. `[stated by owner]` Install the exact RC pair from the NativeWind v5 docs, and check generated Expo package versions against the version the docs list as tested. `[REC]`
- Layout, spacing, and color tokens live in one place: `apps/mobile/global.css` (Tailwind v4 theme variables), named in `DESIGN.md`. `[REC]`
- The signed-in bottom tab bar overlays its screens at the device edge and does not apply the bottom safe-area inset to its height or padding. Keep screen content safe-area aware; the iOS Home indicator may overlay the tab bar, and its opacity is controlled by iOS. `[stated by owner]`
- Conditional `className` values are combined with `clsx`. A `className` with no condition stays a plain string. `[stated by owner]` Add `clsx` to `apps/mobile` only; `apps/web` gets it when it is created.
- `[TODO]` Whether to add `tailwind-merge` (or a shared `cn` helper over both) is undecided. Add it only when conflicting Tailwind classes actually need resolving.

## 7a. UI, Copy, and Code Quality (antislop) `[stated by owner]`

- Use [antislop](https://github.com/miqdadbadjuber/anti-slop) (`miqdadbadjuber/anti-slop`) as a filter for UI, in-app copy, and code comments.
- It is a filter, not a style guide: it prescribes no colors, fonts, or layouts. Visual direction comes from this project's own `DESIGN.md`, which antislop does not supply. A plain, sterile result means `DESIGN.md` is missing direction, not that the filter failed.
- Load the skill that matches the task:

| Task | Skill |
|---|---|
| Any task | `antislop` (core, always loaded) |
| Screens and components | `antislop-ui` |
| Layout across screen sizes, tap targets | `antislop-layoutmobile` |
| Contrast, focus, states, accessibility | `antislop-human` |
| Labels, empty states, errors, any in-app text | `antislop-copywriting` |
| Comment cleanup | `antislop-code` |

- Use **during** mode while building new UI and **after** mode to audit existing work. UI work ends with the Delivery Gate PASS/FAIL report. `[REC]`
- Do not invent numbers, ratings, or placeholder claims in the UI. Finance figures shown must come from real data.
- Conflict order: `RULES.md` for code conventions, `DESIGN.md` for visual direction, antislop for what to filter out. If they disagree, flag it instead of choosing silently.
- Pin the installed antislop release and upgrade deliberately (`npx antislop-ai --update`). `[REC]`
- Review the skill files before installing, since they steer the agent. `[REC]`
- Install: run `npx antislop-ai` from the repo root, scope this project only, agents Claude Code and Codex, all six skills. Commit the result so both agents share one pinned version (v3.2.22 when checked, 2026-10-30). For claude.ai, also add the single file `antislop.md` (core only) to the Project knowledge. `[REC]`
- Never run `npx antislop`: that npm name is a different package. The correct one is `antislop-ai`. `[REC]`

## 7b. Services `[stated by owner]`

Free tiers only (section 3, rule 8). Check each service's current limits before adopting it, and ask before paying for anything.

**EAS (builds and store publishing)**
- Use EAS Build for development and release builds, and EAS Submit for the App Store and Play Store if the app is published.
- Run the CLI as `npx eas-cli@latest <command>`.
- Keep `development`, `preview`, and `production` profiles in `eas.json`, with a separate app ID for development builds. `[REC]`
- `[TODO]` Store developer accounts and their fees. Check before publishing.

**Clerk (auth, possibly billing)**
- Clerk replaces Supabase Auth from `RECOMMENDED.md`. Add it to Supabase as a third-party auth provider and pass the Clerk session token to the Supabase client.
- `user_id` columns are `text` holding the Clerk user ID. RLS policies compare it with `(select auth.jwt()->>'sub')`. The integration does not sync user records into Supabase.
- Expo packages already installed: `@clerk/expo` 4.x and `expo-secure-store`. The root provider uses Clerk's Expo `tokenCache`; the publishable key is `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`. Clerk secret keys stay server-side.
- The mobile app implements custom email/password sign-up and sign-in with required usernames at sign-up, email verification, password reset, route protection, and sign-out. Sign-in remains email/password. Clerk Dashboard settings must enable email/password, username sign-up, and email verification codes. Enable Clerk's Native API for native app requests.
- Validate usernames as required, 4–64 characters, and without spaces before submitting. Clerk remains authoritative for uniqueness and any instance-specific character restrictions.
- Current custom MFA handling supports email code, phone code, authenticator TOTP, and backup codes. Passkey and other strategies need an explicit flow before being enabled for users.
- Google and Apple sign-in are not implemented. Native OAuth and native Clerk components require their documented development-build configuration; confirm current Clerk docs before adding them.
- Supabase is not yet wired to Clerk session tokens. Do not rely on the current Supabase client for Clerk-authenticated requests until its token callback and third-party auth/RLS setup are implemented and verified.
- Billing is not in the MVP. Before adopting Clerk Billing, check its cost (0.7% per transaction plus Stripe fees), that its `PricingTable` is web-only in Expo, and whether Apple and Google require their own in-app purchase systems for digital subscriptions. `[TODO]`
- If generalized starter categories are approved, seed them on first app entry through an idempotent, race-safe Postgres function called by the app's repository (`SCHEMA.md` section 5). Clerk users do not have rows in Supabase's `auth.users`.
- Clerk account deletion must include secure, retry-safe cleanup of all user-owned Supabase rows before the deletion workflow is considered complete.

**CodeRabbit (code review)**
- Use CodeRabbit for pull request reviews. Its comments are suggestions; `RULES.md` and `pnpm check` stay authoritative.
- Confirm pricing on its pricing page before relying on it. Its docs list a free plan with PR summaries on private repos and paid plans for private-repo reviews, and other sources disagree. Paying needs the owner's approval.
- `[TODO]` Add a `.coderabbit.yaml` so reviews follow `RULES.md` (verify the supported options in its docs).

**PostHog (analytics)**
- Use `posthog-react-native`, installed with `npx expo install posthog-react-native expo-file-system expo-application expo-device expo-localization`. Keys go in `EXPO_PUBLIC_POSTHOG_API_KEY` and `EXPO_PUBLIC_POSTHOG_HOST`.
- Never send money amounts, account or bank names, notes, or emails in events. Send event names and non-financial properties only. `[REC]`
- Do not send events from local development builds. `[REC]`
- `[TODO]` Choose the PostHog region (US or EU), and decide whether a privacy policy is needed before store release.

## 8. Feature Organization `[RECOMMENDED]`

- Organize by feature (transactions, accounts, categories, later budgets).
- A feature is a folder in `core` and `data` for logic, and a folder in each app for screens.
- Removing a feature means deleting those folders and adding one migration.
- Naming conventions for files, hooks, and repositories: `[TODO]`

## 9. Testing

- Vitest tests are required for money helpers and total calculations in `core`. `[RECOMMENDED]`
- Repository and hook logic in `data` is tested where it holds real rules. `[REC]`
- Mobile UI uses React Native Testing Library, kept light. `[RECOMMENDED]`
- A bug fix adds a test that fails before the fix, where practical. `[REC]`
- Current validation scripts are `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm check`; mobile currently defines lint and typecheck scripts only, with no test script or test suite.

## 10. Definition of Done

- [ ] Lint, type check, and tests pass.
- [ ] No rule in sections 3 to 7b is broken.
- [ ] Docs updated per the table below.

| If the change touches... | Update |
|---|---|
| Requirements or behavior | `PRD.md` |
| Tables, columns, or RLS | a migration, plus `SCHEMA.md` if intent or invariants change |
| Package boundaries or data flow | `ARCHITECTURE.md` |
| UI patterns or tokens | `DESIGN.md` |
| A convention in this file | `RULES.md` |

## 11. Open Decisions

- Naming conventions (files, hooks, repositories)
- ESLint and Prettier rule set
- Root `AGENTS.md` and `CLAUDE.md` index files for Codex and Claude Code, and how they share one set of instructions
- How default categories are seeded with Clerk (7b)
- Clerk Billing vs app-store in-app purchases (7b)
- PostHog region and privacy policy (7b)
- CodeRabbit plan (7b)
- `tailwind-merge` or a shared `cn` helper alongside `clsx` (section 7)
