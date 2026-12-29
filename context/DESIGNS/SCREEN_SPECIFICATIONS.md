# Balansi: Screen Specifications

> **Scope:** sign-in and sign-up, dashboard, the analytics figures on that dashboard, the add-transaction sheet (Tier A, fully specified), and the Plans, Category detail, Accounts, and Profile screens (Tier B, low fidelity). Sign-in/sign-up are implemented. The Dashboard currently uses populated sample data, so it displays fixture-based summary amounts, sample account cards, and sample recent transaction rows; it has no live finance data. Plans, Accounts, and Add remain placeholders. Apart from auth, current navigation, and explicitly noted implementation details, these specs are product direction.
> **Tokens:** `DESIGN_TOKENS.md`. **Parts:** `COMPONENT_INVENTORY.md`. **Direction:** `DESIGN_BRIEF.md`.
> **Tags:** `[stated]` from `PRD.md` or approved by the owner in Phase 3. `[proposed]` my draft, not yet approved.
> **Out of scope:** debts, AI, recurring transactions, transfers, and currency conversion. Yearly reports and reversible transaction removal are in MVP scope; their detailed screen designs remain to be specified.

Analytics is not a separate route. F-007 lives on the dashboard.

Both themes use the tokens. The default follows the system theme. `[stated]`

---

## 1. Navigation

```
(auth)/SignIn
(auth)/SignUp
(tabs)/
  index                  Dashboard
  categories/index       Category list for the month        Tier B
  categories/[id]        Category detail + transactions     Tier B
  accounts/index         Accounts and balances              Tier B
  profile                Sign out                           Tier B
Overlays
  add-transaction        Bottom sheet
  account-form           Bottom sheet                       Tier B
```

Current destinations are Dashboard (`index`), Plans, Accounts, and Settings, with a center Add action slot. The tab metadata and icon mapping live in `apps/mobile/constants/data.ts` and `constants/icons.ts`; the bar uses theme variables for active/inactive tint, surface, and border. It overlays tab screens at the bottom edge with a fixed 65pt height and does not reserve the device bottom inset, allowing the iOS Home indicator to overlap it. Screen content continues to respect safe areas. The operating system controls the indicator's appearance and opacity. Navigation SVGs have filled and outlined variants. Settings is the current destination for theme controls and sign out. Profile remains the planned product destination; it has not replaced Settings in the route tree.

The Dashboard tab route is `apps/mobile/src/app/(tabs)/index.tsx`; Plans and Accounts currently render placeholder labels. The Add route remains a placeholder; the center Add action opens the empty transaction sheet over the currently selected tab. The sheet has a title and close controls but no entry fields or save behavior. The Dashboard has no separate feature screen and currently renders fixture-based content from `apps/mobile/constants/mockFilled.ts`, not live data. `mockEmpty.ts` remains in the repository but is not used by the route. The onboarding route was removed, and the Dashboard no longer links to it.

Add is a circular primary action raised at the center of the tab bar. It stays visible across tab destinations and opens the Add transaction sheet without replacing the selected tab. It is a floating action, not a fifth tab.

## 2. Sign in and account creation (F-001)

**Implemented.** Balansi owns the native UI and flow logic. Clerk provides identity, session, verification, and password-reset services. The screens use NativeWind and shared controls in `apps/mobile/src/components/auth/AuthUI.tsx`. See `AUTH_SCREEN_SPECIFICATIONS.md` for the implemented flow summary; it does not define an additional Welcome or OAuth flow.

**Sign-up flow.** Collect email, username, and password twice. Username is required and validated as 4–64 characters with no spaces; Clerk enforces uniqueness and instance-specific character rules. Create the account, send an email verification code, verify it, then activate the session and route to `(tabs)`. Users can resend the code or return to edit their details.

**Sign-in flow.** Collect email and password, validate email locally, then activate the session and route to `(tabs)`. If required, the flow handles device-trust email verification and email, phone, authenticator TOTP, and backup-code MFA.

**Password recovery.** The user requests an email code, verifies it, chooses and confirms a new password, and is signed in after the update. Other sessions are signed out when the password changes.

**Visual treatment.** The sign-in and sign-up screens share the warm lilac canvas, Balansi wordmark, Oak and Green accents, rounded controls, and existing light/dark theme tokens. The layout scrolls with the keyboard and respects safe areas. No new artwork or decorative motion is used.

**States.** Clerk initialization/loading, submitting, field validation, provider errors, email verification, MFA, password reset, and signed-in routing. A missing publishable key shows setup guidance.

**Configuration.** `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` must be set. Enable email/password, username sign-up, and email verification codes in Clerk Dashboard, plus the Native API for native requests. Sign-in uses email and password. Google/Apple OAuth and passkey MFA are not implemented.

## 3. Dashboard (F-006, F-002, F-007, F-011)

**Job.** After sign-in, show what the accounts hold now, and this month's actual, expected, and past spending. `[stated]`

**Greeting.** The header uses local device time: "Good Morning!" from 05:00 to 11:59 and "Good Afternoon!" from 12:00 to 17:59, each with the sun icon; "Good Evening!" from 18:00 to 04:59 uses the moon icon.

**Current implementation.** The Dashboard tab renders a time-based greeting, Dashboard title, a calendar-marked label for the current local month, and a Total Owned summary card with monthly income and expense amounts. The label uses `formatDate` from `apps/mobile/utils/date.ts`; it is not a functional month selector. Amounts are synchronously calculated from the populated `apps/mobile/constants/mockFilled.ts` fixture by `apps/mobile/utils/dashboard.ts`; total owned sums the sample account balances and monthly amounts are filtered to the current local month. The route passes the fixture's accounts and actual transactions into My Accounts and Recent Transactions, so both sections currently display sample records. `apps/mobile/constants/mockEmpty.ts` remains in the repository but is not used by this route. The figures are not scoped to the signed-in user and are not live finance data. The card's top-right arrow opens the Accounts tab. The comparison row shows income in green with an upward arrow and expenses in red with a downward arrow.

The Dashboard also renders four Explore cards in a wrapping two-column grid: Insights, Subscriptions, Goals, and Ask AI. Titles and transformed SVG icons come from `apps/mobile/constants/data.ts`. The cards show Oak 500 icons in light mode and Oak 200 icons in dark mode. They are Pressables with pressed surface feedback, but have no actions wired; the cards do not represent implemented destinations or features.

The Dashboard also renders a My Accounts section from the supplied accounts. When accounts exist, it shows one horizontally scrollable card per account, with the account name and balance, plus a trailing View All action that opens the Accounts tab. The current sample fixture has accounts, so these cards and View All are displayed; the first-account empty state is present for an empty list but is not currently shown. The View All action opens the Accounts placeholder. No live account data is available.

Recent Transactions currently receives the fixture's sample actual transactions and displays them grouped by month, newest first. Its View All action is shown when rows exist and opens the Accounts placeholder. The empty state is present for an empty list but is not currently shown with the sample fixture.

**Two scopes.** "Now" figures do not change with the month, because balances have no history. "This month" figures follow the month control. `[stated]`

**Regions, top to bottom.**

*Now*
1. **Title row.** "Dashboard" in `type-title`, left aligned.
2. **Total owned.** Sum of account balances, `type-hero`, tabular, centered, with the label "Total owned" and the line "Balances as of [date]" under it.
3. **Purpose donut.** Account balances split by purpose, centered. Center label: "By purpose" and the total owned. The reference center copy is not used.
4. **Legend.** One row per purpose that has a balance: chip, name, share, peso amount.

*This month*
5. **Section header.** "This month" with the month control. Default is the current month.
6. **Left over.** Actual income minus actual expenses for the selected month. Positive: `positive-text` and ▲. Negative: `negative-text` and ▼. A projection using expected amounts is later.
7. **Month summary card.** Solid `brand` card. Two amounts, actual expenses and expected expenses, and the gap in words. Income is not on this card.
8. **Category list.** This month's expense total per category, with the share bar. Expected for that category is secondary meta if it exists.

Past expenses are actual rows from earlier months. They appear when the month control moves backward. There is no separate "Past" tab.

**Sample content.** Pesos, two decimals. Use the owner-provided expense and income category labels in `PRD.md` section 3.1 as separate classifications. The Figma frames label every number "Sample data".

**States.**
- **Loading.** Title and month control stay. No fake amounts. A quiet loading line sits where the hero will be.
- **Empty.** No accounts and no transactions. No zero donut. "Nothing tracked yet. Add your first expense or income." The primary button "Add transaction" opens the sheet.
- **Error.** "Couldn't load your figures." A "Try again" text button. The month control stays usable.
- **Partial.** Accounts exist and this month has no transactions. Show total owned, the donut, and an empty category list with the add action. Left over is ₱0.00 only when the month truly has zero actual income and zero actual expenses.

**Width.** One column on the phone. At 375pt the hero is 32pt and the donut is about 144pt. At 430pt the hero is 42pt and the donut is about 184pt. Content insets stay 18 to 22pt.

## 4. Analytics figures (F-007)

These are the dashboard regions in section 3, not another page.

| Figure | Question | Rule | Scope |
|---|---|---|---|
| Total owned | How much do I hold? | Sum of current account balances after manual edits and selected actual transaction effects | Now |
| By purpose | What is each peso set aside for? | Donut of those balances, positive balances only | Now |
| Left over | Am I ahead this month? | Actual income minus actual expenses | Month |
| Actual vs expected | Am I on plan? | Month summary card | Month |
| Category totals | Where did it go? | Sum of that month's expenses per category | Month |

Rules for every figure: totals are computed, never stored. Amounts are integer centavos. No chart is drawn with no data. Donut slices keep 3:1 contrast against neighbors and are always named in the legend. Reduce-motion draws final states.

Not included in the current screen spec: chart choices for yearly reports, projections, and trends. Yearly reports are in the MVP and need a screen/state specification.

Transactions group by calendar month and year. `[stated]` Yearly reporting is in the MVP (F-014); its controls and layout still need a design specification.

## 5. Add transaction sheet (F-004, F-008, F-012)

**Pattern.** A tall bottom sheet, not a centered dialog. Top corners `radius-sheet` (24pt). Scrim is `scrim`. Shadow is `shadow-sheet`.

**Open.** The Add pill. Close by the scrim, a close control, and the system back gesture. If an amount has been typed, closing shows the system alert "Discard this entry?". `[stated]` After a successful save, the sheet closes and the figures on the screen below include the new row.

**Fields.**

Stated minimum:
- Amount in pesos, greater than zero.
- Expense or income.
- Actual or expected.
- Category. A subcategory's type matches its parent when one is used.
- Date. Reports use the month. The day defaults to today. `[stated]`

Proposed additions: subcategory, a month control instead of a calendar, an optional account, and an optional note. An actual expense requires a payment method. Selecting an account on an actual transaction changes that account balance; the balance behavior for a not-paid expense remains unresolved. No repeat control. Recurring entries are out of the MVP. `[stated]`

**Layout inside the sheet.**
- Amount entry first, centered, peso prefix at about 70% of the amount size, green caret, no input box, system number pad.
- Then the Expense / Income choice, then Actual / Expected.
- Then the category list filtered to the selected income/expense classification, then month, account, note.
- Category opens an in-sheet pane with categories and subcategories and a back arrow. No second sheet is stacked. `[stated]`
- Primary button full width: "Save expense" or "Save income". Disabled until amount and category are present.

**States.**
- **Editing.** Typed values stay while the sheet is open.
- **Saving.** Primary button shows a busy state and ignores a second tap.
- **Error.** "Couldn't save. Your entry is still here." Every typed value is kept.
- **Validation.** Missing amount or category: the button stays disabled. No extra rules.

**Not on this sheet.** Transfers, balance edits, receipts, and currency conversion.

## 6. Tier B screens (low fidelity) `[stated]`

These are blueprints for future destinations; the current signed-in routes still render placeholders. Detailed visual passes come later.

- **Plans.** Title and month control. One category row per category with the month's actual and expected totals and the share bar. Tap opens Category detail. The Add pill is visible.
- **Category detail.** Header with the category name, the month total, and the month control. Below it, the transaction rows for that month, newest first, with a paginated list. Rows are not pressable. The Add pill is visible. Empty: "No [category] transactions this month."
- **Accounts.** Account rows (name, purpose, balance) and a total. An "Add account" primary button opens the account form sheet. Balances can be entered/edited by hand and change when an actual transaction selects that account. Empty: "No accounts yet. Add one to see what you hold."
- **Account form sheet.** Name, kind (bank or wallet), purpose, balance. Primary button "Save account".
- **Profile.** The planned profile destination shows the signed-in email and sign-out action; Settings currently owns sign-out.

## 7. Still open

- Whether expected income appears on the dashboard besides left over's exclusion of expected rows.
- Reversible transaction removal (archive and restore behavior) is an MVP requirement, but its controls and confirmation states are not designed yet.
- Whether a not-paid actual expense with an account selected changes the account balance immediately or only when marked paid.
- Yearly report controls, layout, and empty/loading/error states.
- Whether users can add or rename main categories and how starter categories are initialized.
- How the Savings category is represented in transaction entry and reports.
- Balances at zero or below, for example a credit card. The donut excludes them. Confirm this is acceptable.
- Font loading and chart implementation dependencies.
- Haptics.
