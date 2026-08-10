# Onboarding — Simplification Decisions

The uploaded V2 is already a simplified specification. These decisions simplify the UI implementation further without removing its production-model distinctions.

## 1. C02–C18 are not separate navigation destinations

They become states of one Guided Setup surface.

Reason:
The source explicitly wants the client to perceive 4–6 simple stages, not many screens.

## 2. Client first-time experience is five stages

Use:
- Your Number
- Best Connection Option
- Connect with Meta
- Activate & Assign
- Ready

Reason:
This is the source's governing UX model.

## 3. Organisation hierarchy is optional

Default Main Business.

Detailed branches/departments:
Settings → Organisation / Team & Access.

Reason:
Do not block first number connection on org design.

## 4. Comparison, acknowledgement and issue handling are overlays/states

C06 Compare:
large modal/drawer.

C07/C08/C09:
conditional step state.

C15:
drawer/inline issue state.

Reason:
Avoid perceived wizard length.

## 5. Meta Embedded Signup is not recreated

Use external-step placeholder + return states.

Reason:
Meta owns the signup UI.

## 6. OTP is not built as a universal screen

Verification is a status/conditional state.

Only show CRM SMS/voice entry if an explicit implementation fixture says CRM owns it.

Reason:
The source explicitly warns not to duplicate Meta verification UI.

## 7. Technical setup uses business-language progress

Technical IDs/details are collapsed under Advanced Details.

Reason:
SME users need outcome/progress, not WABA/system-user jargon.

## 8. Billing is split from WhatsApp usage funding

Keep:
- CRM plan/subscription
- Messaging balance / payer status
- paid balance
- promo credit
- usage debit

Do not use one `credits` number.

Reason:
The source makes these separate auditable commercial objects.

## 9. B04/B05 are ongoing Billing surfaces, not mandatory first-time pages

During onboarding:
use only the amount of messaging-funding setup needed to establish readiness.

After onboarding:
full top-up/usage ledger belongs to Billing.

Reason:
Keeps the first-time path short.

## 10. First number ends onboarding

Do not encourage users to connect all numbers during first setup.

Add another number later.

Reason:
The source explicitly says first number is sufficient.

## 11. WABA is hidden from ordinary users

The system chooses/recommends underlying account structure.

Technical IDs only under Advanced Details.

Reason:
Client does not need WABA architecture to complete setup.

## 12. N01–N06 remain Settings-owned after onboarding

Number Registry/Detail/Add Number are ongoing WhatsApp administration, not permanent Onboarding navigation.

Reason:
Onboarding should disappear as a primary destination after completion.

## 13. History is fully optional for first go-live

Move History choice to completion/later Settings.

Reason:
The source explicitly says it is non-blocking.

## 14. Rollout education is card-based, not a form

Reason:
Do not create another blocking questionnaire.

## 15. Provider Admin is a separate shell

P01–P04 may be built in the same repository, but never inside client Settings.

Reason:
Provider and client roles/data scopes are fundamentally different.

## 16. Provider Admin is consolidated into one workspace with tabs

Tabs:
- Platform
- Clients
- Connection Support
- Billing/Payer

Reason:
Avoid four standalone admin products.

## 17. No hard-coded number 25

Use dynamic capacity fixture.

Reason:
The source explicitly says the common 25-number value is not stable product logic.

## 18. No fake message-credit conversion

Messaging usage is value/cost based unless a transparent conversion is explicitly configured.

## 19. Auto top-up defaults OFF in prototype

The exact product decision is unresolved.

Reason:
Auto-charge requires explicit user consent and policy finalisation.

## 20. Commercial numbers remain configurable placeholders

Do not invent:
- plan price
- add-on price
- top-up minimum
- promo amount
- tax/refund terms

Reason:
Section 23 explicitly leaves them open.

## 21. Provider payer model is configurable

Support:
- provider_wallet
- direct_meta
- needs_attention

Do not assume one model applies to production.

## 22. Readiness is split into five dimensions

Connection, Inbox, Outbound, Billing, History.

Reason:
A binary Ready state hides recoverable partial readiness.

## What remains protected

The simplification does NOT remove:
- Coexistence vs migration vs new-number branches
- Meta return/recovery
- asset review
- conditional verification
- technical connection checklist
- payment states
- payer/wallet model
- multi-number
- plan vs Meta capacity
- disconnect intent
- history
- provider support
- permissions
- multi-tenant WABA/number model
