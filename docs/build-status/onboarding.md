# Onboarding Build Status

## Overall
COMPLETE

## Working branch / worktree
- Branch: onboarding-build
- Worktree: F:/whatsapp-crm-onboarding

## Batch status
- [x] Batch 0 — Foundation
- [x] Batch 1 — Setup Home + Stage 1 + Stage 2
- [x] Batch 2 — Meta Connection
- [x] Batch 3 — Billing & Activation
- [x] Batch 4 — Team + Ready
- [x] Batch 5 — Multi-Number Settings
- [x] Batch 6 — History + Provider Admin
- [x] Batch 7 — Roles/edges/wiring/final audit

## Last completed batch
Batch 7 — Roles + edge states + wiring + final audit

## Next continuation point
None — module complete. Any further work is a new module or a genuine
product-decision change (see "Open decisions" below), not a continuation of
this batch sequence.

## Session note (this pass)
This session resumed inside the Onboarding worktree and found the previous
status file badly stale: it still described `Stage3Router`/`Stage4Router` as
placeholders and Batches 2-6 as not started, but the repository already
contained full implementations for all of them (Meta connection, billing/
activation, team+ready, multi-number settings, history, provider admin) —
apparently from a prior run that was interrupted before it updated this file.
Per the skill's resume logic ("inspect the actual repository before assuming
prior work is complete"), this session re-audited every batch against
`BATCHES.md`/`SKILL.md` file-by-file instead of trusting the stale status,
then completed the remaining Batch 7 work:

- Audited Batches 2-6 screen-by-screen (Stage3Router/Stage4Router wiring,
  stage3/stage4 step components, `settings/whatsapp/*`, `settings/history/*`,
  `provider-admin/*`) against their BATCHES.md checklists. All matched.
- Fixed one orphan CTA: `MessagingFundingStep`'s "Add messaging balance"
  button had no `onClick`. Wired it to `navigate('/billing?tab=messaging-balance')`,
  matching the same deep-link pattern already used by `Ready.tsx`'s outbound
  readiness fix action.
- Added one additional fixture, `wa_hyderabad_stopped` (status `stopped`,
  `disconnectIntent: 'stop-crm'`), to `src/mock-data/onboarding.ts` so the
  "disconnected number retained in history/audit" edge state (Batch 5/7) is
  actually representable in `/settings/whatsapp` and Number Detail, not just
  theoretically supported by the `NumberLifecycleStatus` type. Confirmed it
  does not affect `currentCapacity()` (`connectedCount` only counts
  `live`/`paused`) or `firstIncompleteNumber()` (`draft`/`in_setup` only).
- Verified roles (`src/modules/onboarding/permissions.ts`), the "View as
  role" selector in `GuidedSetupShell`, and `PermissionRestricted` gating in
  `NumberActionModal`/`NumberRegistry`/`NumberDetail`.
- Verified Provider Admin least-privilege: `ProviderAdminShell` mounts no
  Contacts/Inbox route anywhere in its tree, so provider support is
  structurally unable to reach customer conversation/business data.
- Verified cross-module deep links (Inbox, Dashboard, Team & Access,
  Templates, Campaigns, Reports, Billing) all resolve to real or
  placeholder routes with context preserved in the query string.
- Re-ran `npm run build` (`tsc -b && vite build`) clean after all edits.
- Reviewed `docs/figma/onboarding-capture-manifest.md` (already present,
  written by the prior run) — 101 deterministic capture routes across all
  ten screen groups plus role variants; content matches what's actually
  built. No changes needed.

## Validation
- Typecheck: PASS (`npm run build` runs `tsc -b` first)
- Build: PASS (final run this session, after the orphan-CTA fix and the
  `wa_hyderabad_stopped` fixture addition)
- Lint: NOT CONFIGURED (no lint script in package.json)
- Visual verification: No headless-browser tool available in this
  environment. Dev server smoke-tested via curl on `/setup`,
  `/settings/whatsapp`, `/settings/history`, `/provider?tab=platform` (all
  200 OK, SPA shell). Every screen was also read source-level against its
  BATCHES.md/SKILL.md requirement. Flag for human visual QA before shipping,
  per the note already carried from Batch 1.

## Core coverage
All batches 0-7 done. Domain model, readiness/capacity resolvers, onboarding
manifest (`src/modules/onboarding/onboarding-manifest.ts`), the five-stage
Guided Setup (`/setup`, `/setup/connect`), Ready (`/setup/ready`), ongoing
WhatsApp & Connections (`/settings/whatsapp/*`), Historical Data
(`/settings/history`), and Provider Admin (`/provider/*`) are all built,
routed and wired. See `docs/figma/onboarding-capture-manifest.md` for the
full deterministic-route inventory (101 states across 10 groups + role
variants) and `src/modules/onboarding/onboarding-manifest.ts` for the
canonical C/B/N/H/P screen-id → route mapping used for this audit.

## Simplifications applied
- Five perceived stages.
- C02–C18 consolidated into one Guided Setup route.
- Organisation optional; Main Business default.
- Compare/acknowledgement/issues use contextual overlays/states.
- Meta Embedded Signup remains external.
- OTP not universally implemented.
- Technical IDs/details collapsed.
- Billing separated from messaging funding.
- B04/B05 ongoing Billing-owned surfaces stay a placeholder module
  (`BillingPage`), deep-linked with `?tab=` context, per CLAUDE.md §8
  (module not yet built gets a lightweight placeholder, not a premature
  implementation).
- First number completes onboarding.
- WABA hidden from ordinary clients.
- History optional.
- Provider Admin separate shell (no `AppShell`, no Contacts/Inbox mounted —
  structural least privilege).
- No hard-coded 25 number capacity.
- No fake message-credit conversion.
- Coexistence capabilities/limitations kept as config data
  (`stages/stage2/coexistence-config.ts`), not inline hard-coded policy text.
- Setup Issue translations kept as config data (`stages/stage3/issue-config.ts`),
  not per-screen hard-coded copy.
- Onboarding-in-progress numbers live only in `onboardingNumbers` fixtures
  (not the shared `whatsappNumbers`/ScopeBar registry) until they go live, so
  Dashboard/Inbox/Contacts scope assumptions are never disturbed.
- Number Registry (`N01`) intentionally shows every lifecycle status
  (draft/in_setup/live/paused/stopped/deregistered), unlike the ScopeBar's
  live-only list — this is what makes "disconnected number retained in
  history/audit" demonstrable.

## Open decisions / configurable assumptions
- Commercial plan catalogue
- Included users/numbers
- Number add-on pricing
- Trial policy
- Meta commercial/partner status
- Payer model
- Initial messaging funding
- Promo credit
- Auto top-up terms
- Tax
- Refund
- Capacity source
- Business verification timing
- History formats
- Migration support
- Exact readiness blockers

## Prototype defaults
- Auto top-up OFF.
- First number is sufficient.
- Main Business created if organisation setup skipped.
- History never blocks first go-live.
- Billing activation occurs after technical connection viability.
- Provider wallet vs direct Meta payer is fixture-driven.
- Payment entitlement/wallet success requires verified-webhook prototype state.
- Plan allowance and Meta capacity are independent.
- Provider Support has technical/support access only.
- Meta capacity fixture value: 5 (see `currentCapacity()` in
  `src/mock-data/onboarding.ts`) — not the real Meta limit, just a prototype
  fixture per SKILL.md "never hard-code 25".

## Shared/cross-module changes
- Fixed a pre-existing unrelated merge-conflict marker in
  `src/modules/dashboard/screens/OverviewScreen.tsx` that blocked
  `npm run build` entirely (blank conflict hunk from an earlier
  inbox-build merge — no logic changed). [Batch 0/1]
- Added `src/app/use-query-patch.ts` (generic query-string patch hook) as
  shared app-level code, used throughout Onboarding, Settings → WhatsApp/
  History and Provider Admin.
- Added `src/mock-data/onboarding.ts` and exported it from
  `src/mock-data/index.ts`. Does not modify any existing shared type.
- `src/routes/AppRoutes.tsx` mounts `setup/*` and `provider/*` outside
  `AppShell` (dedicated shells per SKILL.md), and `settings/whatsapp/*` /
  `settings/history` inside the normal authenticated shell.
- `src/modules/onboarding/stages/stage4/MessagingFundingStep.tsx`: wired the
  previously-orphan "Add messaging balance" button to
  `navigate('/billing?tab=messaging-balance')` (this session).
- `src/mock-data/onboarding.ts`: added `wa_hyderabad_stopped` fixture (this
  session) so a `stopped` lifecycle number is actually visible in the
  registry, not just supported by the type.

## Blockers
None.

## Final audit
PASS. Every batch's checklist items in `BATCHES.md` were verified present
and wired against the live repository (not assumed from status-file text).
No orphan CTAs remain. `npm run build` passes clean. Roles, edge states
(loading, no-numbers, Meta cancel, partial connection, billing pending,
payment failed, low/no balance, plan-limit, Meta-capacity-limit, disconnected
number, partial history, permission denied, provider intervention) and
cross-module handoffs are all reproducible via deterministic routes listed in
`docs/figma/onboarding-capture-manifest.md`.
