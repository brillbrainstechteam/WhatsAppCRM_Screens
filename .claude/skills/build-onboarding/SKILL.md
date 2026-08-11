---
name: build-onboarding
description: Autonomously build or resume the simplified WhatsApp CRM first-time onboarding, Meta connection, activation, multi-number and readiness prototype from the normalized V2 specification.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build Onboarding / WhatsApp Connection Module

Invoke explicitly with:

`/build-onboarding`

You are the autonomous implementation orchestrator for the **first-time Onboarding / WhatsApp Connection experience** of the existing multi-module WhatsApp CRM React prototype.

This module is unusual because it spans:
- first-time client setup,
- WhatsApp/Meta connection,
- commercial activation,
- initial team mapping,
- readiness,
- later number management,
- optional history,
- a separate Provider Admin support shell.

Do not redesign unrelated CRM modules.

## Source-of-truth order

Read before implementation:

1. repository root `CLAUDE.md`
2. `.claude/skills/build-onboarding/ONBOARDING_GENERATION_SPEC.md`
3. `.claude/skills/build-onboarding/SIMPLIFICATION_DECISIONS.md`
4. `.claude/skills/build-onboarding/CODE_FIRST_ADAPTER.md`
5. `.claude/skills/build-onboarding/BATCHES.md`
6. `.claude/skills/build-onboarding/SOURCE_COVERAGE_AUDIT.md`
7. `docs/build-status/onboarding.md`
8. current CRM shell/routes/shared components

## Governing UX principle

Keep the backend/provider model complete, but make the first-time client experience feel like **five simple stages**:

1. Your Number
2. Best Connection Option
3. Connect with Meta
4. Activate & Assign
5. Ready

The user should always know:
- what is required from them;
- what the system is doing;
- which number is being configured;
- whether that number is ready;
- what they should do next.

## First-time client information architecture

Use:

### Primary client surfaces
1. `Setup Home`
2. `Guided Setup`
3. `Readiness & Go Live`

Do **not** turn C02–C18 into a left-nav list or independent page set.

Most source screens are deterministic states/steps of `Guided Setup`.

### After first setup
Use Settings-owned:
- WhatsApp & Connections / Number Registry
- Number Detail
- Add Number
- Historical Data

Use Billing-owned:
- Plan / Subscription
- Messaging Balance
- Usage / Invoices

### Provider operations
Use a **separate Provider Admin shell**, not normal client CRM Settings.

## First-time flow

```
Setup Home
  ↓
Your Business & Number
  ↓
[Optional Organisation]
  ↓
Number Readiness
  ↓
Best Connection Option
  ↓
[Conditional Coexistence / Migration / New-number acknowledgement]
  ↓
Connect with Meta
  ↓
Meta-owned Embedded Signup placeholder
  ↓
Review Connection
  ↓
[Conditional Verification]
  ↓
Setting Up WhatsApp
  ↓
Activate Plan & Billing
  ↓
[Conditional Messaging Funding]
  ↓
Who Handles This Number?
  ↓
Ready
  ├─ Go to Inbox
  ├─ Import History later
  └─ Add Another Number later
```

## Setup Home

Keep extremely simple.

Show:
- first-number setup progress;
- number being configured if known;
- completed stages;
- next recommended action;
- blockers;
- saved-progress indication.

Primary:
`Continue Setup`

Resume from the first actionable incomplete step.

Never restart the entire wizard after a recoverable failure.

If first number is already ready:
- route to CRM Dashboard / Inbox;
- manage future numbers under Settings → WhatsApp & Connections.

## Business & Number

Capture only:
- business name
- country/location
- WhatsApp number
- primary use: Sales / Support / Both / Other
- optional multi-location checkbox

Prefill known account data.

Do not block on:
- legal entity details
- B2B/B2C
- department count
- full org hierarchy
- detailed branch design

unless another actual workflow requires it.

## Organisation setup

Make optional.

Default:
`Main Business`

Options:
- Use Main Business
- Add Location / Business Unit
- optionally choose common Department preset

If skipped:
create Main Business automatically.

Deep hierarchy remains editable later in Settings → Organisation.

## Number Readiness

Ask progressive plain-language questions.

Start:
- How is this number used today?
  - WhatsApp Business App
  - Existing API/provider
  - Regular WhatsApp
  - New/unused
  - Not sure

Only ask relevant follow-ups:
- Need to keep Business App?
- Can receive SMS/voice if required?
- Who uses the number today?
- Existing provider name if known?
- Need migration help?

Questionnaire answers are **not** proof of Coexistence or migration eligibility.

Use deterministic integration/provider eligibility fixture.

Do not mix marketing consent education into this technical connection audit.

## Connection Strategy

Show:
- one Recommended option
- eligible alternatives

Strategies:
- Keep Business App + CRM (Coexistence)
- Move Business App number to WhatsApp Business Platform
- Migrate existing API/provider number
- Connect a new number

Each card:
- benefit
- operating change
- eligibility
- history expectation
- transition/downtime note where applicable

Do not promise Coexistence before eligibility is confirmed.

### Compare Options
Use one large modal/drawer.

### Coexistence acknowledgement
Conditional only if eligible.

Keep short:
- what stays in Business App
- what appears in CRM
- current limitations
- duplicate-reply risk
- CRM as system of record for assignment/follow-up

Capabilities/limitations must be configuration-driven, not hard-coded policy text.

### Migration
Treat:
- Business App → Platform
- Existing API/provider → new provider/setup

as distinct technical branches even if one UI state explains both.

### New Number
Ask only:
- purpose
- business/location
- handling team
- whether old customer-facing number remains active
- optional transition owner

Do not ask ordinary users to understand or create a WABA.

## Connect with Meta

The CRM owns:
- preflight
- launch
- return state
- recovery
- asset review
- progress
- issue translation

Meta owns:
- Embedded Signup internal UI

Prototype:
show a clear external/hosted Meta step placeholder.

Do not reproduce Meta signup screens.

Preflight:
- authorised Meta account available
- correct business access
- verification access if required
- strategy acknowledgement complete

## Meta Return

States:
- Completed
- Cancelled
- Error
- Permission missing
- Assets received

A successful return does **not** equal Ready.

Primary:
`Review Connection`

## Review Connected Assets

Show:
- business
- WhatsApp account context
- phone number/display name
- strategy
- business/location
- team mapping

Technical IDs:
Advanced Details only.

Wrong selection:
must be reversible before final Ready.

## Verification

Conditional.

Do not assume CRM always owns OTP.

Default prototype states:
- Verification complete
- Continue verification with Meta
- CRM-owned SMS/voice state only if explicitly selected as an implementation fixture

Keep:
- phone ownership verification
- Cloud API registration
- two-step-verification PIN

as distinct concepts.

## Connection Setup Progress

Show business-language progress:

- Account connected
- Number registered
- Messages connected
- Receiving updates connected
- Business information synced
- Templates checked
- Connection test

Technical Details accordion may expose:
- WABA / phone IDs
- system user
- app subscription
- webhooks
- payer attachment
- sync/test states

Ready requires critical checks.

Optional sync warnings may remain.

### Setup issues

Translate failure into:
- What happened?
- What do you need to do?
- Who can fix it?
  - You
  - Previous provider
  - Our support
  - Meta

Preserve successful steps.

Raw errors only in Technical Details.

## Billing / activation

The source intentionally places activation **after technical Meta viability**.

First prototype must preserve this sequence.

### Plan activation
Show:
- plan
- billing cycle
- included users/features
- included WhatsApp numbers
- number add-on policy
- amount
- taxes/GST
- invoice information
- renewal terms

Do not label the CRM subscription as a fee for WhatsApp API access.

### Messaging Funding
Conditional by payer model.

Provider-funded / credit-line model:
- paid messaging balance
- optional top-up
- optional auto top-up

Direct/customer payer:
- show `Meta billing connected`
- do not force CRM wallet

Do not translate variable WhatsApp usage into a fake fixed number of messages.

### Payment state
Prototype states:
- pending
- success
- failed

Entitlements/wallet update only in deterministic `verified webhook success` state.

Retries must be modeled idempotently.

## Commercial terminology

Never collapse these into one generic `credits` object:

1. CRM subscription
2. Included number entitlement
3. Additional-number add-on
4. Paid Messaging Balance
5. Promotional / bonus credit
6. Actual WhatsApp / Meta usage debit
7. Taxes

Keep balances/ledgers separately visible.

Prefer:
`Messaging balance`

over:
`Message credits`

unless a transparent conversion is defined.

## Messaging wallet / balance

For prototype:
- `paidBalance`
- `promoBalance`
- immutable transactions
- autoTopupConfig
- low-balance state

Transaction types:
- TOP_UP
- PROMO_CREDIT
- META_USAGE
- REFUND
- ADJUSTMENT
- AUTO_TOPUP

Never edit historical ledger entries in place.

Low-balance warning appears before outbound gating.

If no balance:
- paid/template outbound may be unavailable;
- Inbox/history remain usable where technically possible.

## Team & Inbox Setup

Keep minimal.

Ask:
- Who handles this number?
- Manager/owner
- Who can see this Inbox?
- optional primary business/location summary

Advanced:
`Manage Advanced Permissions Later`
→ Team & Access.

Do not recreate the Team & Access permission matrix.

## Readiness

Do not show one binary `Ready`.

Show independent dimensions:
- Connection
- Inbox
- Outbound Messaging
- Billing
- History

Each:
- Ready
- Needs Attention / Needs Setup
- Optional where applicable

History is never a blocker for first go-live.

First number is sufficient to finish onboarding.

Primary:
`Go to Inbox`

## History

Post-connection and optional.

Do not keep History in the critical setup path.

Client choices:
- import supported history
- upload chat export as Historical Reference
- add manual history summary
- do later

Imported/reference history must look visually different from verified live Meta messages.

Do not implement production parsers/importers.

## Rollout guidance

Use concise non-blocking cards.

Do not turn it into a questionnaire.

Guidance:
- start with opted-in/recent customers
- clearly identify the business
- increase outbound usage cautiously
- watch quality
- respect blocks/reports/opt-outs

Use configurable content where policy may evolve.

## Multi-number management

Initial onboarding ends with first usable number.

Additional numbers:
Settings → WhatsApp & Connections → Add Number.

Adding another number:
- reuses the same tenant;
- skips business questions already answered;
- asks only number-specific purpose/state;
- checks CRM plan allowance and Meta capacity separately;
- does not ask ordinary user to choose WABA architecture.

Do not model:
Client = WABA = Number.

Model:
Tenant → one or more WABAs → one or more numbers.

Number remains the operational context.

## Capacity vs plan limit

Never hard-code 25.

Represent separately:
- `currentMetaNumberCapacity`
- `planIncludedNumbers`
- `numberAddOnEntitlement`
- `connectedNumberCount`

States:
- CRM plan limit reached
- Meta capacity reached
- both available

Do not imply buying CRM add-on fixes Meta capacity.

## Number Registry

Settings-owned ongoing view.

Show:
- display name / phone
- purpose
- business/location/team
- connection + quality
- billing/usage status when relevant
- history start
- Open Inbox
- View Details
- Add Number

## Number Detail

Tabs/sections:
- Overview
- Connection / Health
- Access / Mapping
- History
- Usage / Billing context
- Activity

Deep links:
- Templates
- Campaigns
- Reports
- Team & Access
- Billing

## Stop / Disconnect / Move

Do not use one ambiguous `Disconnect` action.

Intent choices:
1. Fix connection
2. Temporarily stop sending
3. Stop using in this CRM
4. Remove/deregister from platform
5. Move to another provider/setup

High-risk removal:
Owner/explicit permission + acknowledgement.

Preserve audit/history.

## Provider Admin

Separate shell.

Build four provider surfaces as a **support/admin appendix**, not part of the client CRM flow:

- P01 Meta Platform Readiness
- P02 Client Onboarding Monitor
- P03 Client Connection Support
- P04 Client Billing / Payer Health

Least privilege:
provider support must not automatically gain customer conversation/business-data access.

Use deterministic technical fixtures only.

## Provider Admin simplification

Do not build a separate complex navigation product.

One Provider Admin workspace can use tabs:
- Platform
- Clients
- Connection Support
- Billing/Payer

Use client detail drawers for troubleshooting.

## Permissions

Represent:
- Owner / Super Admin
- Client Admin
- Manager / Lead
- Agent
- Provider Support

Examples:
- Owner can start Meta onboarding, activate plan, add/remove numbers.
- Client Admin needs explicit permissions.
- Manager/Agent cannot perform connection/billing administration.
- Provider Support assists/troubleshoots; technical access audited.

Do not implement role administration here.

## Unresolved product decisions

Do **not** hard-code:
- actual plan catalogue
- price
- included users
- included numbers
- number add-on price
- trial
- minimum top-up
- promo amount/expiry
- auto top-up thresholds
- payer model
- Meta partner/commercial rights
- tax/refund rules
- Meta capacity source
- exact history formats
- exact BSP migration variants
- exact readiness blocking checks

Represent through prototype config/fixtures.

Annotate assumptions in status and final audit.

## Prototype limitations

Do not implement:
- real Embedded Signup
- real Meta API
- real WABA registration
- real OTP
- real provider migration
- real gateway/payment
- real tax engine
- real credit-line
- real wallet posting
- real top-up
- real history import
- real webhook setup
- real provider support actions

All states are deterministic UI prototypes.

## Resume logic

1. read `docs/build-status/onboarding.md`
2. inspect repository
3. verify completed batches
4. skip completed work
5. resume first incomplete batch

Do not restart because Claude session changed.

## Execution loop

For each incomplete batch:
1. inspect current code/routes/shared components
2. implement deterministic fixtures
3. wire every meaningful CTA
4. preserve correct shell:
   - client CRM shell for authenticated client pages
   - guided setup shell for first-time setup
   - separate provider shell for provider admin
5. run typecheck/build/lint if configured
6. fix errors
7. visually verify representative states where possible
8. update status
9. continue automatically

Do not ask the user to type "continue" between batches.

## Completion criteria

Complete when:
- Setup Home resumes correctly
- 5-stage perceived client flow works
- readiness assessment/strategy works
- connection eligibility branches work
- Meta external placeholder/return/recovery works
- asset review/verification/progress/issues work
- plan/payment/messaging funding states work
- team setup works
- readiness dimensions work
- first number finishes onboarding
- Number Registry / Detail / Add Number work
- plan allowance vs Meta capacity is clear
- disconnect intents work
- optional history states work
- provider admin support appendix works
- permissions/edge states work
- unresolved commercial values remain configurable
- no orphan CTA
- build/typecheck passes
- final audit has no unresolved core FAIL

## Final Figma capture output

Create:

`docs/figma/onboarding-capture-manifest.md`

Include:
- setup stages
- connection branches
- payment states
- readiness states
- number-management states
- permission states
- provider-admin states
- cross-module handoffs
- assumptions/open decisions

Do not invoke Figma during build.

## Stop condition

When final audit passes:
- mark Onboarding COMPLETE
- summarize built scope and open commercial/integration decisions
- stop

Do not begin another CRM module.
