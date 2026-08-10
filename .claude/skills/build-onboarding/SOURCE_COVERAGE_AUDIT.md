# Onboarding — Source Coverage Audit

Record PASS / FAIL / DEFERRED / EXTERNAL.

## A. Provider
- [ ] P01 Meta Platform Readiness
- [ ] P02 Client Onboarding Monitor
- [ ] P03 Client Connection Support
- [ ] P04 Billing / Payer Health
- [ ] Provider shell separate
- [ ] Provider least privilege

## B. Client first-time
- [ ] C01 Setup Home
- [ ] C02 Business & Number
- [ ] C03 Organisation optional
- [ ] C04 Readiness
- [ ] C05 Strategy
- [ ] C06 Compare
- [ ] C07 Coexistence
- [ ] C08 Migration
- [ ] C09 New Number
- [ ] C10 Connect with Meta
- [ ] Meta internal UI — EXTERNAL
- [ ] C11 Return
- [ ] C12 Asset Review
- [ ] C13 Verification
- [ ] C14 Setup Progress
- [ ] C15 Setup Issue
- [ ] C16 Team setup
- [ ] C17 History choice optional
- [ ] C18 Rollout guidance
- [ ] C19 Ready

## C. Billing
- [ ] B01 Plan activation
- [ ] B02 Messaging funding
- [ ] B03 Payment result
- [ ] B04 Top-up ongoing Billing handoff/state
- [ ] B05 Usage/credits ongoing Billing handoff/state
- [ ] CRM plan != WhatsApp usage funding
- [ ] paid balance != promo credit
- [ ] tax separate
- [ ] webhook-confirmed activation
- [ ] idempotent retry
- [ ] low balance warning
- [ ] no balance keeps Inbox/history where possible
- [ ] auto top-up consent/default-off prototype

## D. Multi-number
- [ ] N01 Registry
- [ ] N02 Number Detail
- [ ] N03 Add Number
- [ ] N04 Mapping
- [ ] N05 intent-based disconnect
- [ ] N06 capacity state
- [ ] first number completes onboarding
- [ ] same tenant reused
- [ ] WABA hidden by default
- [ ] plan allowance separate from Meta capacity
- [ ] no hard-coded 25

## E. History
- [ ] H01 History Centre
- [ ] H02 Import wizard
- [ ] H03 Manual summary
- [ ] optional after go-live
- [ ] imported/reference visually distinct
- [ ] partial success

## F. Connection strategy
- [ ] Business App coexistence
- [ ] Business App migration
- [ ] existing API/provider migration
- [ ] new number
- [ ] eligibility-driven recommendation
- [ ] no coexistence promise before verification
- [ ] compare overlay
- [ ] strategy acknowledgment
- [ ] progressive questions

## G. Meta boundary
- [ ] CRM preflight
- [ ] external Embedded Signup placeholder
- [ ] safe return/resume
- [ ] successful return != Ready
- [ ] asset review
- [ ] verification conditional
- [ ] OTP not universally duplicated
- [ ] technical details collapsed
- [ ] raw errors not primary copy

## H. Readiness
- [ ] Connection
- [ ] Inbox
- [ ] Outbound
- [ ] Billing
- [ ] History
- [ ] independent states
- [ ] history never blocker
- [ ] fix CTA per issue

## I. Tenant / WABA / Number
- [ ] Tenant != WABA != Number
- [ ] number operational context
- [ ] tenant isolation
- [ ] number-specific threads
- [ ] client user not forced to understand WABA

## J. Permissions
- [ ] Owner
- [ ] Client Admin
- [ ] Manager/Lead
- [ ] Agent
- [ ] Provider Support
- [ ] technical IDs guarded
- [ ] destructive number action guarded
- [ ] billing guarded

## K. Edge states
- [ ] loading
- [ ] no numbers
- [ ] signup cancelled
- [ ] partial connection
- [ ] billing pending
- [ ] payment failed
- [ ] low balance
- [ ] no balance
- [ ] plan limit
- [ ] Meta capacity
- [ ] disconnected number
- [ ] partial history
- [ ] permission denied

## L. Cross-module
- [ ] Ready → Inbox
- [ ] Registry → Inbox
- [ ] Number Detail → Templates
- [ ] Number Detail → Campaigns
- [ ] Team Setup → Team & Access
- [ ] History → Historical Data
- [ ] Billing handoff
- [ ] Usage → Reports/Billing
- [ ] return context preserved

## M. Simplification integrity
- [ ] five perceived stages
- [ ] no 15-step left navigation
- [ ] organisation optional
- [ ] Meta internal UI external
- [ ] billing/funding separated
- [ ] History optional
- [ ] first number enough
- [ ] ongoing number management under Settings
- [ ] provider separate
- [ ] no invented commercial values
- [ ] no hard-coded policy/capability assumptions

## N. Open decisions remain configurable
- [ ] plan/pricing
- [ ] Meta commercial status
- [ ] payer model
- [ ] initial funding
- [ ] promo credit
- [ ] auto top-up
- [ ] tax
- [ ] refund
- [ ] number add-on rule
- [ ] capacity source
- [ ] verification timing
- [ ] history support
- [ ] migration support
- [ ] blocking readiness definition

## O. Technical
- [ ] typecheck
- [ ] build
- [ ] lint or documented unavailable
- [ ] visual verification
- [ ] no shared regressions
- [ ] capture manifest

Final:
- [ ] PASS
