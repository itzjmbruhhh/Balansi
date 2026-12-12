# Balansi: Data Schema (draft)

> **Purpose:** the data model's intent, relationships, and invariants.
> **Authority:** until migrations exist, this file is the design. Once `supabase/migrations/` exists, the migrations win for exact columns and types, and this file keeps only intent, invariants, and RLS rationale. Do not duplicate column lists after that.
> **Status:** draft, all `[proposed]` unless tagged. Nothing here is built. Requirements live in `PRD.md`; rules in `RULES.md`.
> **Diagram:** `balansi-erd.drawio` (open in draw.io). It is the visual copy of section 1. Keep the two in step.
> **Auth:** intended identity provider is Clerk, with Supabase configured as a third-party auth provider (`RULES.md` 7b). This integration is not implemented: the local Clerk provider is disabled in `supabase/config.toml`, and the app does not forward Clerk tokens. Supabase Auth and `auth.users` are not the selected identity model.
> **Maintenance:** update only when intent or an invariant changes.

---

## 1. Entities

```mermaid
erDiagram
    CLERK_USER ||--o{ ACCOUNTS : owns
    CLERK_USER ||--o{ MAIN_CATEGORIES : owns
    CLERK_USER ||--o{ ACTUAL_TRANSACTIONS : owns
    CLERK_USER ||--o| USER_SETTINGS : has
    MAIN_CATEGORIES ||--o{ SUB_CATEGORIES : "has many"
    MAIN_CATEGORIES ||--o{ ACTUAL_TRANSACTIONS : classifies
    MAIN_CATEGORIES ||--o{ EXPECTED_TRANSACTIONS : classifies
    SUB_CATEGORIES |o--o{ ACTUAL_TRANSACTIONS : "optionally refines"
    SUB_CATEGORIES |o--o{ EXPECTED_TRANSACTIONS : "optionally refines"
    EXPECTED_TRANSACTIONS o|--o{ ACTUAL_TRANSACTIONS : "compared with (optional link)"
    ACCOUNTS |o--o{ ACTUAL_TRANSACTIONS : "optionally tied to"
    ACCOUNTS |o--o{ PAYMENT_METHODS : "optionally linked"
    PAYMENT_METHODS ||--o{ ACTUAL_TRANSACTIONS : "paid with"
    ACTUAL_TRANSACTIONS ||--o{ TRANSACTION_TAGS : has
    TAGS ||--o{ TRANSACTION_TAGS : labels
```

Relationships only. Columns are in section 2.

`CLERK_USER` is not a table. Users live in Clerk, and rows reference them by the Clerk user ID in `user_id`, with no foreign key. Clerk user records are not synced into Supabase. Every table carries `user_id`; the diagram draws ownership lines for the main tables only. A Clerk account deletion must also remove that user's stored Balansi rows through a secure, retry-safe server-side cleanup path; the mechanism is not implemented.

The diagram currently allows zero or many actual rows per expected row. The need to link entries for comparison is confirmed, but whether one expected item may be fulfilled by multiple actual rows remains open.

Derived views (section 5), not tables: `v_actual_income`, `v_actual_expenses`, `v_expected_income`, `v_expected_summary`.

Scope matches `PRD.md` F-001 to F-008, F-011 to F-017, including yearly reporting (F-014) and links from actual to expected transactions (F-017). Not modeled yet: debts and urgent payments (F-009), recurring transactions, transfers between accounts, currency conversion. Each is added by a migration when its feature starts.

## 2. Tables

All tables: `id uuid` primary key (except `transaction_tags`), `user_id text` holding the Clerk user ID, `created_at`, `updated_at`.

`user_id` defaults to `(select auth.jwt()->>'sub')`, so inserts do not need to send it, and it has no foreign key.

**accounts** (unchanged) `[stated]`
| Column | Notes |
|---|---|
| `name` | Bank or wallet name, as the user writes it (Savings account, GCash, a bank branch) |
| `kind` | `bank` or `wallet` |
| `purpose` | `savings`, `emergency_fund`, `necessities`, `guilt_free`, `investments` |
| `balance_minor` | `bigint` centavos. Can be entered/edited by hand and is adjusted atomically by actual transactions that select this account. The final persisted-vs-derived balance design remains to be decided. |
| `currency_code` | Default `PHP` |

**payment_methods** `[stated]` (Cash, GCash, Bank Branch, and so on)
| Column | Notes |
|---|---|
| `name` | Unique per user `[proposed]` |
| `account_id` | Optional link to a matching account for convenience. Payment method means how money was spent; account means where it is kept. Similar services (such as GCash or GoTyme) may be both, while cash is only a payment method. Selecting a payment method alone does not select an account or change its balance. `[stated]` |

**main_categories** `[stated]` (separate from sub categories, by request)
| Column | Notes |
|---|---|
| `name` | Unique per user and type `[proposed]` |
| `type` | `income` or `expense`. This separates income and expense category classifications even though they share a table. Category reads and pickers filter by the transaction's type. A subcategory follows its main category's type. |

**sub_categories** `[stated]`
| Column | Notes |
|---|---|
| `main_category_id` | Required. One main category has many sub categories |
| `name` | Unique within its main category `[proposed]` |

**actual_transactions** `[stated]` (money that has happened; archive and restore)
| Column | Notes |
|---|---|
| `type` | `income` or `expense` |
| `main_category_id` | Required; its `type` must match |
| `sub_category_id` | Optional; must belong to the main category |
| `account_id` | Optional. When selected, the actual transaction changes this account's balance atomically. An unassigned transaction does not change an account balance. |
| `payment_method_id` | Required for expenses. Payment method is distinct from account; income may omit it. `[stated]` |
| `expected_transaction_id` | Optional link to the expected entry being compared/fulfilled. One expected entry may link to multiple actual entries if this proposed behavior is approved. `[proposed]` |
| `status` | Paid/not paid is a status, not a tag. Exact allowed values, applicability, and whether an unpaid entry posts to a selected account remain to be decided. |
| `archived_at` | Optional timestamp for reversible removal. Archived entries are excluded from active reports and their account balance effect is reversed; restoring reapplies it. `[stated]` |
| `amount_minor` | `bigint` centavos, always greater than 0; `type` gives the direction |
| `currency_code` | Default `PHP` |
| `transaction_date` | Date of the transaction. Reports use only the month; the UI does not ask for a precise day |
| `remarks` | Optional description |

**expected_transactions** `[stated]` (planned money, entered by hand)
| Column | Notes |
|---|---|
| `type` | `income` or `expense` |
| `main_category_id` | Required; its `type` must match |
| `sub_category_id` | Optional; must belong to the main category |
| `amount_minor` | `bigint` centavos, always greater than 0 |
| `currency_code` | Default `PHP` |
| `expected_date` | The date or month expected. Reports use only the month |
| `remarks` | Optional |
| `archived_at` | Optional timestamp for reversible removal. Archived rows are excluded from expected reports. `[stated]` |

Expected rows have no payment method, account, or tags: those belong to a real purchase. `[proposed]`

**tags** `[stated]` (custom labels such as debt; paid/not paid are statuses)
| Column | Notes |
|---|---|
| `name` | Unique per user |

**transaction_tags** (join; many tags per actual transaction)
| Column | Notes |
|---|---|
| `actual_transaction_id`, `tag_id` | Composite primary key |
| `user_id` | Needed so RLS can check ownership |

Tags attach to actual rows only. `[stated]`

**user_settings** `[proposed]`
| Column | Notes |
|---|---|
| `user_id` | Unique; one row per user |
| `seeded_at` | When approved starter categories were copied, if that approach is adopted (section 5) |

## 3. Invariants

1. Money is integer minor units plus a currency code. Never floats. 1 peso = 100 centavos.
2. Use PostgreSQL `bigint` for stored monetary minor units. TypeScript inputs and results must stay within `Number.isSafeInteger`; define explicit serialization for values that exceed JavaScript's safe integer range. Initial-release rows are PHP; if `currency_code` remains, constrain it to `PHP` and never aggregate different currencies. `[proposed]`
3. Every table has `user_id` (`text`, the Clerk user ID) and RLS enabled. No table is readable without a policy. `[stated]`
4. Actual and expected are separate tables. `[stated]` Past expenses are not a table or flag: they are actual expense rows dated in earlier periods.
5. Transaction and report totals are computed, never stored: monthly/yearly totals by category, actual vs expected, left over (actual income minus actual expenses), and total owned (sum of current account balances). Account balances are updated by a selected actual transaction as specified below.
6. Left over uses `actual_transactions` only. Expected rows never count toward it. `[stated]`
7. Income and expense categories are separate classifications keyed by `main_categories.type`; do not present them as one mixed category list. Each classification has main and subcategories one level deep. A transaction may reference a main category alone. `[stated]`
8. Every link between a user's rows must stay inside that user. RLS alone does not guarantee this, because a foreign key check ignores RLS. Use composite foreign keys on `(user_id, id)`, which work the same with a `text` `user_id`. `[proposed]`
9. A subcategory must belong to the transaction's main category. `sub_categories` has a unique key on `(user_id, main_category_id, id)`, and both transaction tables reference it with `(user_id, main_category_id, sub_category_id)`. When `sub_category_id` is null the check is skipped, which is the intended optional behavior. `[proposed]`
10. A transaction's `type` must equal its main category's `type`. `main_categories` has a unique key on `(user_id, id, type)`, and both transaction tables reference it with `(user_id, main_category_id, type)`. `[proposed]`
11. A main category with subcategories or transactions cannot be deleted. A subcategory with transactions cannot be deleted. Restrict, no cascade. `[proposed]`
12. An actual expense must have a `payment_method_id`. A database constraint enforces it. `[stated]`
13. `expected_transaction_id` must point to an expected row with the same owner, type, and main category: a composite reference on `(user_id, expected_transaction_id, type, main_category_id)`. One expected row may be linked to many actual rows. `[proposed]`
14. Months and years are derived from `transaction_date` and `expected_date`. There is no period table. Monthly and yearly reports are MVP requirements. `[stated]`
15. An actual transaction changes an account balance only when `account_id` is selected. Income adds and expense subtracts. An unassigned transaction and an expected transaction do not affect balances. The update, edit, archive, and restore effects must be atomic and applied exactly once. Whether a `not_paid` status delays the expense deduction is unresolved.
16. Reversible removal uses an archive marker (proposed as `archived_at`) on actual and expected rows. Archived rows are excluded from reports; for actual rows, the corresponding account effect is reversed and restore reapplies it. Hard deletion/retention policy is not finalized.
17. Deleting a Clerk user must delete their stored rows as well. Since there is no Clerk foreign key, this requires a secure, idempotent server-side cleanup workflow that covers every user-owned table and can retry after partial failure.
18. Calendar deadlines (`PRD.md` F-025) will be added later as a separate nullable `due_date` column or table, not by overloading the date columns. `[proposed]`

## 4. Row Level Security `[proposed]`

- Identity: the Clerk session token's `sub` claim, read as `(select auth.jwt()->>'sub')`. Wrapping it in `select` lets Postgres evaluate it once per query instead of once per row. `[stated]`
- Intent: a user can select, insert, update, and delete only rows where `user_id` equals that claim.
- Policies apply `to authenticated` only. No policy grants anything to `anon`.
- Insert and update policies must also check the new row's `user_id` (`with check`), so a user cannot write rows for someone else.
- Test with two users: user B must see zero of user A's rows in every table, including `transaction_tags`.
- Verify the third-party auth setup and the claim name against current Supabase and Clerk docs before writing the first policy.

## 5. Defaults and Derived Data

- **Starter categories:** the owner provided eleven generalized expense main-category labels and six income main-category labels in `PRD.md` section 3.1. They are distinct classifications selected by `main_categories.type`; Miscellaneous is the catch-all for other expenses. Whether onboarding automatically copies either set to each user, and whether users can add or rename main categories, remain open. Subcategories are intended to be more customizable. The meaning of Savings in expense reports and account balances needs a product decision. There is no trigger on `auth.users`, because Clerk users are not rows in Supabase. `[stated]`
- **Seeding mechanism:** if the starter categories are copied automatically, initialize them on first app entry through a server-side function, not an `auth.users` trigger. Clerk users have no rows in that table. This is application data initialization rather than an authentication event. `[proposed]`
- **Shape:** a Postgres function called through a repository in `packages/data`. It runs as the caller, so `user_id` comes from the token's `sub` claim and RLS still applies. An Edge Function is the alternative if the logic outgrows SQL. `[proposed]`
- **Idempotent and race-safe:** if starter categories are copied automatically, a repeated or concurrent call (two devices, a retry) must never duplicate them. Seeding needs a per-user marker that the function claims atomically (`user_settings.seeded_at`), not a check for "no categories yet", because a user may legitimately delete or rename every category later. `[proposed]`
- It is added by its own migration and does not block the table migration.
- **Views** `[proposed]`: actual views exclude archived rows; expected views read `expected_transactions`. Group by month and year and category. `v_expected_summary` returns expected income, expected expenses, and expected leftover for both reporting periods. A view must preserve caller RLS; verify behavior before relying on it.
- **Actual vs expected:** compare the two tables by month and category with a join. No union is needed.

## 6. Indexes `[proposed]`

- `actual_transactions (user_id, transaction_date)`, per `RECOMMENDED.md`.
- `expected_transactions (user_id, expected_date)`.
- Add others only after a real query needs them.

## 7. Open Items

- Whether the starter main categories are automatically copied to each user and whether users can add/rename main categories.
- How the Savings grouping is classified and counted in expense reports and account balance changes.
- Exact paid/not paid status values and which transaction types may have a status.
- Whether a not-paid actual expense with an account selected changes the account balance immediately or only when marked paid.
- "Repeated" income: the draft allows many entries per sub category. Auto-repeating entries are recurring transactions, which `PRD.md` leaves out of the MVP.
- Final account balance storage design (persisted current balance vs a value derived from an opening balance and active transactions), and how manual balance edits interact with transaction history.
- Whether purpose changes need history (question 3). The draft assumes not.
- Whether transaction/payment status and account balance changes need an audit history beyond reversible archiving and timestamps.
- Whether selecting a payment method that is linked to an account should preselect or constrain the transaction's separate `account_id`.
- Whether one expected transaction may be fulfilled by multiple actual transactions (partial fulfillment).
