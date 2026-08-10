# Onboarding — Autonomous Build Batches

Execute every incomplete batch sequentially.

## Batch 0 — Foundation + domain + routes

Inspect:
- root CLAUDE.md
- authenticated shell
- any setup/onboarding shell
- Settings routes
- Billing routes
- Team & Access routes
- Inbox routes
- current domain types

Create:
- Tenant/WABA/WhatsAppNumber
- OnboardingSession
- Subscription/Plan/NumberAddOn
- Wallet/WalletTransaction
- Payment
- readiness resolver
- capacity resolver
- deterministic fixtures
- route manifest

Build/typecheck/update status.

## Batch 1 — Setup Home + Stage 1 + Stage 2

Build:
- C01 Setup Home
- C02 Basics
- C03 optional Organisation
- C04 Readiness
- C05 Strategy
- C06 Compare
- C07 Coexistence acknowledgement
- C08 migration state
- C09 new-number state

States:
- business app
- provider migration
- new number
- not sure
- coexistence eligible/unavailable
- save/exit/resume

Build/typecheck/update status.

## Batch 2 — Meta Connection

Build:
- C10 Preflight
- Meta external placeholder
- C11 Return states
- C12 Review assets
- C13 Verification
- C14 Progress
- C15 Issue drawer

States:
- completed
- cancelled
- permission missing
- wrong asset
- verification required
- verification failed
- partial setup
- webhook/registration/payer support issue

Preserve successful steps.

Build/typecheck/update status.

## Batch 3 — Billing & Activation

Build:
- B01 plan activation
- B02 funding/payer model
- B03 payment result
- wallet/paid/promo distinction
- pending/success/fail
- idempotent-success fixture
- low-balance state
- direct-payer state

Do not hard-code real plan/price/promo values.

Build/typecheck/update status.

## Batch 4 — Team + Ready

Build:
- C16 minimal Team & Inbox Setup
- Team & Access deep link
- C19 Readiness
- C17 optional History card
- C18 Rollout guidance
- Go to Inbox
- Dashboard
- Add Number
- Review Settings

Verify:
first number is enough to finish onboarding.

Build/typecheck/update status.

## Batch 5 — Ongoing Multi-Number Settings

Build:
- N01 Registry
- N02 Detail
- N03 Add Number
- N04 Mapping
- N05 intent-based stop/disconnect/move
- N06 plan/capacity state

Verify:
- same tenant reused
- WABA hidden by default
- plan vs Meta capacity separate
- number-specific context
- disconnected number retained in history/audit
- cross-module number handoffs

Build/typecheck/update status.

## Batch 6 — History + Provider Admin

Build History:
- H01 Centre
- H02 Import wizard
- H03 Manual Summary
- partial import

Build Provider Admin separate shell:
- P01 Platform readiness
- P02 Client monitor
- P03 Connection support
- P04 Billing/payer health

Verify provider least privilege.

Build/typecheck/update status.

## Batch 7 — Roles + edge states + wiring + final audit

Roles:
- Owner/Super Admin
- Client Admin
- Manager/Lead
- Agent
- Provider Support

Edges:
- loading
- no numbers
- Meta cancel
- partial connection
- billing pending
- payment failed
- low/no balance
- plan number limit
- Meta capacity
- disconnected number
- partial history
- permission denied
- provider intervention

Cross-module:
- Inbox
- Dashboard
- Team & Access
- Templates
- Campaigns
- Billing
- Reports

Audit source coverage.
Run build/typecheck/lint.
Visual verification.
Fix reasonable core FAIL.

Create:
`docs/figma/onboarding-capture-manifest.md`

Mark COMPLETE only after audit passes.
