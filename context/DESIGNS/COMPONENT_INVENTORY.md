# Balansi: Component Inventory

> **Scope:** parts used by sign-in chrome, the dashboard, the analytics figures, the add-transaction sheet, and the Tier B screens (Plans, Category detail, Accounts, Profile) at low fidelity.
> **Look:** `DESIGN_TOKENS.md`. **Where they sit:** `SCREEN_SPECIFICATIONS.md`.
> **Source anatomy:** `DESIGNS/DESIGN.md` sections 4 and 6. Balansi names and content overrides are in `DESIGN.md`.
> **Tags:** `[stated]` owner-approved (Phase 3). `[proposed]` draft.
> **Out of scope:** partner-brand rows, notification bell, milestone illustrations, projection charts, invest range switch (1D / 1W / 1Y), gradients outside the current Dashboard Total Owned card.
> **Implementation status:** the shared auth controls, initial tab bar, Dashboard Total Owned summary card, Explore cards, My Accounts and Recent Transactions sections, and their empty states exist. The Dashboard currently supplies populated sample data from `apps/mobile/constants/mockFilled.ts`, so sample account cards and transaction rows are displayed; the empty states are present but not shown with this fixture. These records are not live or user-scoped finance data. Other components below describe design targets unless explicitly labeled current; they are not evidence that the corresponding screens or finance flows are implemented.

Variants listed here are the ones the reference already defines, plus the Tier B additions in section 15. No extra visual styles.

The current Dashboard Total Owned card uses the Oak gradient and clipped lower-right half-circle in `DESIGN_TOKENS.md`. The proposed month summary card below remains a separate, solid-brand treatment.

---

## 1. Button

Pill radius. Label `type-button`. Press: scale 0.98. Disabled: fill at 35% opacity, label at 60%.

| Variant | Fill | Label | Use in this scope |
|---|---|---|---|
| Primary | `action` | `on-action`, 16pt / 800 | Save on the sheet. Empty-state add action. Add pill |
| Secondary | `brand` | `on-brand`, 15pt / 800 | A second brand action, if a screen needs one. Not used on the dashboard by default |
| Outline | transparent, `border-outline` | `outline-brand`, 15pt / 800 | Edit, once edit exists. Not required yet |
| Text | none | `action-text`, 14pt / 800 | Retry, or a quiet alternate action |

Padding: 15pt vertical, 30pt horizontal. Full width on the sheet with 18pt side insets. Minimum height 48pt. Hit area at least 44pt.

Pressed primary fill is `action-pressed`. Pressed secondary fill is `brand-pressed`. Pressed outline fill is `brand-wash`. Pressed text button drops to 60% opacity.

## 2. Amount entry

The sheet's amount. No box. Centered. `type-hero` or `type-amount-lg`, weight 900, tabular. Caret uses `action`. Peso prefix, same weight, about 70% of the amount size. Helper line under it in `type-meta`, `text-secondary`.

One variant. States: empty (prefix and a zero or a bare caret), filled, disabled while saving.

## 3. Text field

Used for note, account name, and custom auth screens. Auth fields are shared NativeWind controls from `apps/mobile/src/components/auth/AuthUI.tsx`, not Clerk-rendered fields.

Height 52pt. Fill `surface`. Radius `radius-md`. No border at rest. Focus: `border-focus`. Placeholder `text-secondary`, `type-body`. Label sits above on focus, `type-label`, `text-secondary`.

States: rest, focus, disabled.

Implemented auth variant: visible label above the input; 56pt height; `surface` fill; rounded corners; a border at rest, with an error border and message when validation fails. Email, username, password, verification-code, and password-reset fields use the shared `AuthField` component. Password visibility is masked by default. This is the current implementation rather than the proposed generic field behavior above.

## 4. Choice group

Two uses on the sheet, same control.

- Expense / Income
- Actual / Expected

Selected segment: `action` fill, `on-action` label. Unselected: `surface` fill, `text-primary` label. Radius `radius-md` on the track. Each segment at least 44pt tall.

## 5. Month control

Sits in the "This month" section header on the dashboard, and is the month field on the sheet. Shows the month and year with step buttons backward and forward. Current month is the default. It scopes only the month figures: left over, the summary card, and the category list. It does not change total owned or the donut. `[stated]`

Minimum hit area 44pt. Label `type-meta`. No separate screen. A month picker sheet is deferred; yearly reporting is an MVP requirement but its controls still need a design.

## 6. Hero total

Centered stack.

- Label, `type-meta`, `text-secondary`: "Total owned"
- Amount, `type-hero`, `text-primary`, tabular
- Line under it, `type-meta`, `text-secondary`: "Balances as of [date]", taken from the most recent account update

The hero has no delta line. Left over lives in the month section. Ticker runs when the amount changes, 300ms, unless reduce-motion is on.

## 7. Left over line

First row of the "This month" section.

- Amount, `type-delta`, with ▲ in `positive-text` when positive or ▼ in `negative-text` when negative
- Words "left over this month" in `text-secondary`

## 8. Month summary card

Full width minus 18pt. Radius `radius-xl`. Padding 18pt. Solid `brand` fill, no gradient. Shadow `shadow-summary`.

Contents: eyebrow "This month" in `on-brand-85`, `type-label`. Two lines, actual expenses and expected expenses, amounts in `on-brand`, `type-amount-lg` for the leading figure and `type-money` for the second. Subtitles in `on-brand-80`, `type-meta`. A line stating the gap in words (for example "under expected") when both figures exist.

One variant. Not pressable until a detail screen exists.

## 9. Purpose donut

Outer diameter about 168pt (144pt at 375pt wide, 184pt at 430pt). Inner hole about 110pt at the standard size, filled with `canvas`. Segments use the `chart-*` purpose tokens in the order savings, emergency fund, necessities, guilt-free, investments. Only purposes that have a positive balance get a segment. Gaps 0 to 2 degrees.

Center: title `type-label` in `text-secondary`, value `type-subtitle` in `text-primary`. Title: "By purpose". Value: total owned.

Load: segments sweep in clockwise from 12 o'clock over 600ms. Center fades in at 400ms. Reduce-motion draws the finished ring.

Tap a segment: highlight that segment and move the legend to its row. Hit area along the ring at least 44pt. One accessibility summary for the whole donut.

The donut has no shadow. No donut is drawn when there are no positive balances.

## 10. Legend row

Padding 9pt vertical. Divider `border-row`. Leading chip 12pt, radius `radius-xs`, the segment color. Name `type-row`. Share `type-meta`, `text-secondary`. Amount `type-money`, tabular, right aligned, about 78pt wide.

Full row is tappable, at least 56pt. Tap matches the donut highlight.

Variants: normal, highlighted (row fill `surface-pressed`).

## 11. Category row

List of this month's expense totals, on the dashboard and on the Plans screen.

Height about 62pt. Inset 22pt. Name `type-row`. Actual total `type-money`, `text-primary`, trailing. Expected total, when present, `type-meta`, `text-secondary`, under the name. Under that, the share bar (section 15).

No leading color chip. `[stated]` Divider `border-row`. No shadow.

On the dashboard the row is not pressable. On the Plans tab it opens Category detail.

## 12. Transaction row

Used on Category detail. Same height and inset as the category row.

Income amount: `positive-text` with a leading "+". Expense amount: `text-primary`, no minus sign. Subtitle: month, plus the account name when one is set. An "Expected" tag in `type-meta` when the row is expected. `[proposed]`

Current low-fidelity row is not pressable. Transaction removal must be reversible (archive/restore) in the MVP; row actions and confirmation states still need design. `[stated]`

## 13. Bottom sheet and in-sheet pane

Scrim `scrim`. Panel fill `surface`. Top radius `radius-sheet`. Shadow `shadow-sheet`. Side inset 18pt. Bottom inset includes the safe area. The amount stays above the keyboard.

Parts: grab area, title in `type-subtitle`, body, full-width primary button.

States: open, saving (button busy, fields still showing their values), error (message in `negative-text` with the retry copy, values kept).

The backdrop fades while the sheet slides from the screen edge. Both transitions are disabled when reduce motion is enabled.

Close: scrim tap, close control (at least 44pt, accessible name "Close"), system back. If an amount has been typed, closing opens the system discard alert (M4).

In-sheet pane: the category and subcategory picker slides in inside the same sheet with a back arrow. Sheets are never stacked. `[stated]`

## 14. Tab bar and Add pill

**Current implementation:** React Navigation tab bar is absolutely positioned over tab screens at the bottom edge, with a fixed 65pt height, 4pt bottom padding, and 4pt horizontal padding. It does not include the device bottom inset, so the bar extends behind the iOS Home indicator. Screen content remains safe-area aware. iOS controls the indicator's opacity and appearance. Four destinations occupy four evenly sized slots, with the raised Add action in the fifth, center slot. The Add action is a 70pt circle and has a 70pt touch target; while held, it scales to 0.98 and changes to `action-pressed` over 80ms, then eases back over 120ms. The tab surface and border adapt to the theme; the Add colors stay fixed across themes. SVG icons render at 28pt in a 32pt wrapper; labels are always visible at 10pt.

**Product direction:** tab bar is solid with no blur, an icon and always-visible label, and no pill behind the active item. The target inventory uses a 52pt bar plus safe area, a 22pt icon with a 44pt hit area, and `type-tab`; reconcile these dimensions when the tab bar receives its visual implementation pass.

Active: filled icon and label in `action-text`. Inactive: `text-tertiary`. No pill behind the active item.

Current destinations: Dashboard (`index`, tab label "Home"), Plans (tab label "Plans"), Accounts, and Settings. Profile is the planned product destination; the Settings route currently owns theme controls and sign out.

Add action: 70pt circular primary button raised at the center of the tab bar with a fixed dark plus icon and a theme-aware surface outline. It opens the Add transaction sheet over the current tab. `[implemented]`

## 15. Tier B additions `[proposed]`, approved at low fidelity

| Part | Anatomy |
|---|---|
| Account row | Name `type-row`, purpose in `type-meta` `text-secondary`, balance `type-money` trailing. Height about 62pt |
| Category detail header | Back arrow, category name `type-title`, month total `type-amount-lg`, month control below |
| Section header | `type-subtitle` title, optional trailing control. Used for "This month" |
| Share bar | A 4pt tall bar, `radius-sm`, `brand` fill on a `divider` track, showing the category's share of the month's expenses. Decorative to screen readers, with the value in the row text |
| Inline error banner | `type-meta` message plus a text button, on `surface`, no icon |

## 16. Overlay types

| ID | Type | Use | Status |
|---|---|---|---|
| M1 | Bottom sheet, tall | Add transaction | Empty sheet shell implemented; entry fields and save behavior are not implemented |
| M2 | In-sheet pane | Category and subcategory picker | Tier A |
| M3 | Bottom sheet, short | Add or edit account | Tier B |
| M4 | System alert | "Discard this entry?" when closing a filled sheet | Approved |
| M5 | Centered dialog | Archive confirmation | Candidate pattern for reversible transaction removal; confirm copy and restore affordance in the transaction flow |
| M6 | Month picker sheet | Jump to a month or year | Deferred; design when the yearly report controls are specified |

## 17. Empty, loading, error

Shared by the dashboard and the Tier B lists. Copy is specific to the missing data. No illustration.

| State | Content |
|---|---|
| Loading | Fixed title. No placeholder amounts |
| Empty | One sentence and a primary button that opens the sheet. Dashboard: "Nothing tracked yet. Add your first expense or income." with "Add transaction" |
| Error | What failed, plus a text button labeled "Try again". Dashboard: "Couldn't load your figures." |

## 18. Explore card (current dashboard component)

The Dashboard Explore section renders four cards from `apps/mobile/constants/data.ts` in a wrapping two-column grid. Each card uses a surface fill, 49% width, 12pt padding, 16pt radius, and a horizontal icon-and-title row. The 22pt SVG icon uses Oak 500 in light mode and Oak 200 in dark mode; SVG paths use `currentColor`. The title uses the existing bold foreground text style.

Pressed feedback darkens the card with a black overlay at 5% in light mode and 20% in dark mode. Each Pressable has a button role and title-based accessible name, but no action is wired yet. These cards are display placeholders, not implemented feature destinations.

The reusable dashboard View All action accepts an Expo Router `href` and navigates to that destination. Its label and small forward arrow share the theme-aware muted foreground color; the action uses bold 14pt text and a minimum 44pt touch target. My Accounts uses it to open the Accounts tab, and Recent Transactions shows it only when transaction rows exist. With no transactions, Recent Transactions uses a centered, bordered surface with the receipt icon, "No transactions yet" title, and one-line guidance. Its icon uses the same Oak-on-Oak-50 light treatment and Oak-200-on-night-700 dark treatment as the My Accounts empty state; there is no action button inside the card.

## 19. Explicitly not components yet

App icon, logo, yearly report visualization, search field, toast, and archive/restore controls. Add them when those screens are specified; yearly reporting and reversible transaction removal are already in MVP scope.
