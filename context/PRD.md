# Balansi: Product Requirements (PRD)

> **Purpose:** what Balansi does, for whom, and how we know a feature is done.
> **Not here:** how it is built (`RULES.md`, `ARCHITECTURE.md`), data model (`SCHEMA.md`), stack rationale (`RECOMMENDED.md`).
> **Status legend:** `MVP` is planned for the first product release, not a claim that the feature is implemented; `LATER` planned after the MVP, `IDEA` not committed, `DROPPED` decided against, `TBD` needs a decision.
> **Tags:** `[stated]` the owner said or confirmed it. `[proposed]` my draft, awaiting confirmation. `TODO` undecided; do not treat as a requirement.
> **Maintenance:** stable IDs (`F-xxx`), never renumbered. Edit one feature at a time. Keep under ~200 lines.

---

## 1. Product Summary

- **Problem:** track personal expenses (past, current, and predicted) to manage how much goes to savings, emergency funds, necessities, guilt-free purchases, and possibly investments. `[stated]`
- **Users:** the owner, plus a couple of close friends as testers. `[stated]` Testers have separate, private data. `[proposed]`
- **Platform:** mobile first (Expo). Web later. `[stated]`
- **Connectivity:** fully online. No offline support. `[stated]`
- **Currency:** pesos only. Conversion to other currencies is a possible future addition. `[stated]`
- **MVP principle:** keep it simple, just track how money is spent. `[stated]`

## 2. Primary Flow `[stated]`

Login, then Dashboard (actual, expected, and past expenses), then a screen per expense category, then manual expense input.

**Implementation snapshot:** the Expo app currently implements the Clerk sign-in/sign-up flows, route guard, and a signed-in tab shell. The Dashboard route renders a greeting, the current-month label, and summary amounts computed from a hard-coded fixture in `apps/mobile/constants/mock.ts` and filtered to the current month. It also renders four non-functional Explore cards, two identical static Savings account cards under My Accounts, and a Recent Transactions list from the fixture, sorted newest-first and grouped by month. The account cards and transaction list are presentation-only mock content, not live user data; fixture transaction dates remain unchanged. My Accounts and Recent Transactions each have a View All action to the Accounts placeholder. Categories, Accounts, and Add remain placeholders. Transaction entry, finance data access, and reporting are not implemented. The primary flow above describes the intended product, not the current app behavior. See `ARCHITECTURE.md` for the implementation boundary.

## 3. Features

| ID | Feature | Status | Notes |
|---|---|---|---|
| F-001 | Sign in and account creation | MVP | Implemented in the mobile app: custom email/password flow via Clerk; username required at sign-up, email verification, password reset, protected signed-in routes, sign-out, and supported email/phone/TOTP/backup-code verification (`RULES.md` 7b) |
| F-002 | Accounts (bank accounts and wallets) | MVP | Name, balance, and purpose label; actual transactions may update a selected account balance |
| F-003 | Main and sub categories | MVP | Income and expense are separate category classifications; eleven generalized expense starter labels are specified in 3.1, with customizable subcategories |
| F-004 | Add actual expense (manual) | MVP | Money already spent; requires a payment method; may select an account whose balance is updated |
| F-005 | Category screen | MVP | Expenses per main category and sub category |
| F-006 | Dashboard | MVP | Actual, expected, and past |
| F-007 | Analytics | MVP | Monthly total by category; actual vs expected; left over (actual income minus actual expenses) |
| F-008 | Expected income and expenses | MVP | Entered by hand; kept apart from actual entries; may include system-suggested categories |
| F-009 | Debts and urgent payments | LATER | Moved out of the MVP; to be improved later |
| F-010 | Offline use and sync | DROPPED | The app is fully online |
| F-011 | Allocation buckets | MVP | A purpose label on each account (see 3.2) |
| F-012 | Add actual income (manual) | MVP | Money already received; add and remove |
| F-013 | Monthly grouping | MVP | Entries grouped by month |
| F-014 | Yearly grouping | MVP | Yearly reports are important and in the MVP |
| F-015 | Payment methods | MVP | Cash, GCash, Bank Branch and similar; chosen on each actual expense `[stated]` |
| F-016 | Custom tags | MVP | User-defined tags apply to actual entries; paid/not paid are statuses, not tags `[stated]` |
| F-017 | Link actual entries to expected entries | MVP | Link actual entries to expected entries for comparison `[stated]`; whether one expected entry may link to several actual entries remains to be confirmed |
| F-020 | AI forecasting | LATER | `[stated]` |
| F-021 | AI trend analysis | LATER | `[stated]` |
| F-022 | Computer vision for grocery prices | LATER | `[stated]` |
| F-023 | Web app | LATER | `[stated]` |
| F-024 | Currency conversion | LATER | Pesos only for now `[stated]` |
| F-025 | Calendar deadlines | LATER | Deadlines on specific days `[stated]` |

"And probably more" on the AI side is noted but not specified. `[stated]`

### 3.1 Generalized category classifications

The owner's Excel tracker uses user-created categories. Treat income and expense categories as separate classifications of transactions, not as one mixed category list. Subcategories remain more customizable. `[stated]`

**Expense categories**

| # | Starter main category |
|---|---|
| 1 | Housing |
| 2 | Food & Groceries |
| 3 | Utilities and Connectivity |
| 4 | Transportation |
| 5 | Healthcare and Insurance |
| 6 | Personal Care & Clothing |
| 7 | Family, Kids & Pets |
| 8 | Entertainment & Lifestyle |
| 9 | Gifts & Giving |
| 10 | Savings, Installments & Debt |
| 11 | Miscellaneous |

**Income categories**

Income is a separate category classification, with these owner-provided starter main-category labels: `[stated]`

| # | Starter main category |
|---|---|
| 1 | Salary |
| 2 | Business |
| 3 | Investments |
| 4 | Freelance |
| 5 | Gifts |
| 6 | Other Income |

The labels in both lists are owner-provided. Miscellaneous is the catch-all for other expenses. Whether users can add or rename main categories remains open. Savings may represent an allocation or transfer rather than spending, so its effect on expense reports and account balances needs a product decision before implementation. Subcategories should be user-customizable.

### 3.2 Feature details

Criteria come from what you stated; `[proposed]` items are my drafts.

**F-002 Accounts and F-011 Allocation buckets**
- Each account is a bank account or a wallet, with a name, a balance, and a purpose. `[stated]`
- Purpose is one of: savings, emergency fund, necessities, guilt-free, investments. `[stated]`
- "How much I own" is the sum of account balances, shown per account. `[stated]`
- Balances can be entered or edited by hand. When an actual transaction specifically selects an account, that transaction changes the account balance; an unassigned transaction does not. The balance effect must be reversible when the transaction is archived/restored or edited.
- [ ] Adding an account with a name, purpose, and balance shows it in the account list and the total. `[proposed]`

**F-003 Main and sub categories**
- Income and expense transactions use separate main-category classifications. The category picker shows only categories matching the selected transaction type. `[stated]`
- A sub category belongs to one main category. An entry may use a main category alone. `[proposed]`
- A category that has entries cannot be deleted. `[proposed]`

**F-015 Payment methods and F-016 Tags**
- A payment method records how an expense was paid: Cash, GCash, GoTyme, Bank Branch, and similar. An account records where money is kept. Some services, such as GCash and GoTyme, may be both; cash is a payment method, not an account. `[stated]`
- A payment method is required for every actual expense. `[stated]`
- Tags are custom labels on actual entries only. Paid/not paid are statuses, not tags. `[stated]`
- [ ] A saved actual expense shows its payment method, date, tags, and remarks. `[proposed]`

**F-004 Add actual expense**
- Flow: pick main category and optionally a sub category, enter amount in pesos, payment method, month (the day defaults to today and is not important), optional tags, optional remarks, optionally an account. `[stated]`
- Payment method is required for an actual expense. `[stated]`
- Selecting an account for an actual transaction applies its balance effect; expected entries never change account balances. `[stated]`
- [ ] A saved expense appears in lists and totals right away. `[proposed]`
- [ ] With no connection, adding shows a clear error and loses nothing the user typed. `[proposed]`
- Transaction removal must be reversible, through archive/restore or another reversible deletion behavior. The implementation must reverse and reapply any account balance effect exactly once.

**F-008 Expected income and expenses**
- Expected entries are stored apart from actual ones, to project and plan ahead of the date. `[stated]`
- Entered by hand with an amount, a main category, an optional sub category, a date, and optional remarks. No recurring entries in the MVP. `[stated]`
- Expected entries have no payment method, account, or tags. `[proposed]`
- The system may suggest a category. Mechanism (rule-based or AI): TODO.
- [ ] An expected entry counts toward "expected" for its month and not toward "actual". `[proposed]`

**F-017 Link actual to expected**
- Actual entries link to expected entries to support comparison. `[stated]`
- One expected entry may be fulfilled by several actual entries. `[proposed]`
- Reports can still compare totals by month and category when no item-level link exists.

**F-012 Add actual income**
- Income is recorded manually with an amount in pesos, a date, a main category, an optional sub category, and optional remarks. `[stated]`
- Income can also be expected, stored with the other expected entries (F-008). `[stated]`
- [ ] A saved income entry appears in the list and in the month's income total right away. `[proposed]`
- TODO: recurring income (for example salary) is out of the MVP unless you say otherwise.

**F-006 Dashboard and F-007 Analytics**
- Shows actual, expected, and past expenses. `[stated]`
- Analytics: monthly and yearly totals by category, actual vs expected, and expected summaries. Left over is actual income minus actual expenses. `[stated]`
- Left over: actual income minus actual expenses for the month. `[stated]` A projection using expected amounts comes later.
- Entries are grouped by month, and by year for the long term. `[stated]` The default view is the current month. `[proposed]`
- Exact days do not matter much; the app tracks generalized monthly totals. `[stated]`
- [ ] Left over for a month equals that month's actual income minus its actual expenses. `[proposed]`
- [ ] Totals for a month equal the sum of that month's entries of each kind. `[proposed]`
- TODO: layout, default month, charts.

## 4. Core Concepts

| Term | Meaning |
|---|---|
| Actual entry | Money that has already moved, income or expense. Stored on its own |
| Expected entry | A planned or upcoming income or expense, entered by hand. Stored apart from actual entries |
| Past expense | An actual expense dated in an earlier period `[proposed]` |
| Main category | A top level group of entries, either income or expense |
| Sub category | A finer group inside one main category |
| Payment method | How an expense was paid (Cash, GCash, Bank Branch) |
| Tag | A custom label on an actual entry; paid/not paid are statuses, not tags |
| Status | Paid/not paid state for an entry; exact scope and balance interaction still need definition |
| Payment method | How an actual expense was paid; may overlap by name with an account but has a distinct role |
| Account | A place where money is kept; selecting it on an actual transaction applies that transaction's balance effect |
| Account purpose | The bucket an account's money is for: savings, emergency fund, necessities, guilt-free, or investments |
| Left over | Actual income minus actual expenses for a period |
| Period | A calendar month; months roll up into years `[stated]` |

## 5. Non-Functional Requirements

- Fully online. A connection is required. `[stated]`
- Flexible, scalable, and performant. `[stated]` Measurable targets: TODO.
- NativeWind is the current mobile styling system; the app currently uses custom components. A reusable mobile component-library decision remains TODO.
- Free tiers only for now. (`RECOMMENDED.md`)

## 6. Open Questions

1. How does the system suggest categories for expected entries (rules from past entries, or AI)?
2. Can an account's purpose change over time, and do totals by purpose need history?
3. Does "repeated" income mean many entries under one subcategory, or entries that repeat on their own?
4. What are the exact paid/not paid status values and which transaction types can use them?
5. Does an unpaid actual expense with an account selected change that account balance immediately, or only when marked paid?
6. Can users create or edit main categories beyond the starter lists?
7. Should expected income appear on the dashboard, apart from expected summaries?
8. Can one expected entry link to multiple actual entries, such as partial fulfillment?
