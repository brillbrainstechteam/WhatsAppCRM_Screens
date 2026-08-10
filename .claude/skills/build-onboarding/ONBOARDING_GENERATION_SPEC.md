# Onboarding / WhatsApp Connection — Simplified Generation Specification

## 1. Product purpose

Help an SME connect its first WhatsApp number to the CRM without forcing the user to understand Meta platform architecture.

First-time experience must feel like five stages:
1. Your Number
2. Best Connection Option
3. Connect with Meta
4. Activate & Assign
5. Ready

The technical backend may perform many more checks.

## 2. Primary client surfaces

### ONB-S01 — Setup Home
Resume, progress, blockers, next step.

### ONB-S02 — Guided Setup
All first-time steps and conditional states.

### ONB-S03 — Readiness & Go Live
Capability readiness + next actions.

### ONB-S04 — WhatsApp Number Registry
Ongoing Settings surface after initial setup.

### ONB-S05 — Number Detail
Ongoing per-number Settings surface.

Provider Admin is separate.

## 3. Setup Home

Represent source C01.

Progress groups:
- Business & Number
- Connection
- Activate & Assign
- Ready

Show:
- current number
- completed
- blocker
- next CTA
- saved progress

Resume first actionable incomplete step.

## 4. Guided Setup state map

### Stage 1 — Your Number
Represents:
- C02 Basics
- optional C03 Organisation
- C04 Readiness

### Stage 2 — Best Connection Option
Represents:
- C05 Strategy
- C06 Compare
- C07 Coexistence
- C08 Migration
- C09 New Number

### Stage 3 — Connect with Meta
Represents:
- C10 preflight
- external Meta placeholder
- C11 return
- C12 review assets
- C13 verification
- C14 progress
- C15 setup issue

### Stage 4 — Activate & Assign
Represents:
- B01 plan activation
- B02 messaging funding
- B03 payment result
- C16 team/inbox setup

### Stage 5 — Ready
Represents:
- C19 readiness
- C17 history choice as optional card
- C18 rollout guidance as optional cards

## 5. Connection strategy fixture

Create deterministic examples:
- Business App number, coexistence eligible
- Business App number, coexistence unavailable
- existing API/provider number
- new unused number
- unsure state

Recommendation state must distinguish:
- eligible
- unavailable
- requires provider/integration confirmation

## 6. Meta connection state

Use an external-step placeholder:
`Meta will open in a secure window`

Return fixtures:
- completed/assets received
- cancelled
- missing permission
- generic error

After complete:
Review Connection.

## 7. Technical progress

Steps:
- Meta account connected
- number registered
- messages connected
- webhooks/updates connected
- business/profile synced
- templates checked
- connection test

Mark:
- critical
- optional
- warning
- failed

Preserve completed critical steps after retry.

## 8. Billing

### Plan Activation
Configured fixture fields:
- planName
- billingCycle
- includedUsers
- includedNumbers
- additionalNumberPolicy
- subtotal
- taxes
- total

### Payment
States:
- pending
- success
- failed
- retry-safe

### Messaging Funding
Payer modes:
- provider_wallet
- direct_meta
- unavailable/needs attention

Wallet fixture:
- paid balance
- promo balance
- low balance
- auto top-up off/on

## 9. Readiness

Data shape:
- connection
- inbox
- outbound
- billing
- history

Each dimension:
- ready
- needs_attention
- optional
- not_applicable

Each issue has:
- plain-language reason
- fix CTA
- destination

## 10. Number Registry

Represent N01.

Rows/cards:
- number
- display name
- purpose
- branch/unit/team
- connection
- quality
- outbound/billing health
- history start
- actions

Primary:
Add WhatsApp Number.

## 11. Number Detail

Represent N02.

Tabs:
- Overview
- Connection & Health
- Mapping
- History
- Billing / Usage
- Activity

Actions:
- Open Inbox
- View Templates
- View Campaigns
- Manage Team Access
- Manage Billing
- Stop / Disconnect / Move

## 12. Add Number

Represent N03.

Reuse Guided Setup with `mode=add-number`.

Skip:
- business basics already known
- generic onboarding education

Keep:
- purpose
- number
- number readiness
- capacity/plan check
- strategy
- Meta connect
- progress
- mapping
- billing if needed
- test
- return to Registry

## 13. Number Mapping

Represent N04.

Simple drawer:
- Main Business / location
- Department optional
- Team
- primary manager

Advanced access:
Team & Access.

## 14. Disconnect / Move

Represent N05.

Intent selector:
- Fix connection
- Pause sending
- Stop using in CRM
- Remove/deregister
- Move provider/setup

Each intent has different impact copy and confirmation.

## 15. Capacity

Represent N06.

Track independently:
- CRM included number allowance
- active add-on entitlement
- connected count
- current Meta capacity

States:
- plan limit
- Meta limit
- both available
- both constrained

## 16. History

Represent H01–H03.

H01 Historical Data Centre:
- per-number status
- imported/reference/live distinctions

H02 Import:
- Upload
- Validate
- Map
- Review
- Result
- Partial result

H03 Manual History Summary:
- quotation
- order
- payment
- follow-up note/context

Prototype only.

## 17. Provider Admin

Represent P01–P04 in a separate route family.

### Platform Readiness
- app review
- permission
- embedded-signup readiness
- production test

### Client Monitor
- tenant
- first-number state
- count
- current step
- blocker
- billing state

### Connection Support
- technical IDs
- registration
- webhook
- recent events
- safe retry

### Billing/Payer Health
- payer mode
- line-of-credit/attachment
- currency
- wallet risk
- anomalies
- audit

Do not expose customer conversations.

## 18. Domain model

### Tenant
- id
- billingAccountId
- setupStatus

### Waba
- id
- tenantId
- payerMode
- currency
- creditAllocationId
- status

### WhatsAppNumber
- id
- tenantId
- wabaId
- phone
- displayName
- purpose
- mapping
- connectionState
- metaCapacityState
- readiness
- historyStart
- billingContext

### Subscription
- planId
- status
- cycle

### Plan
- includedUsers
- includedNumbers
- additionalNumberPolicy

### NumberAddOn
- quantity
- status

### MessagingWallet
- paidBalance
- promoBalance
- autoTopupConfig

### WalletTransaction
- id
- type
- amount
- numberId?
- reference
- timestamp

### Payment
- id
- status
- idempotencyKey
- gatewayReference

### OnboardingSession
- tenantId
- numberId
- stage
- step
- completedSteps
- blocker
- selectedStrategy
- providerReturnState

## 19. Key distinctions

Tenant ≠ WABA ≠ Number.

CRM subscription ≠ Messaging balance.

Paid balance ≠ Promo credit.

CRM plan number allowance ≠ Meta number capacity.

Successful Meta return ≠ Connection Ready.

Connection Ready ≠ Inbox Ready ≠ Outbound Ready.

History ≠ first-go-live blocker.
