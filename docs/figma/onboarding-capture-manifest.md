# Onboarding / WhatsApp Connection — Figma Capture Manifest

Deterministic routes for capturing the Onboarding module (Setup Home, Guided
Setup stages 1–5, ongoing WhatsApp & Connections, Historical Data, Provider
Admin) once this batch has passed QA. Every URL is reproducible — no
click-through sequences required. Query keys follow
`.claude/skills/build-onboarding/CODE_FIRST_ADAPTER.md`; screen IDs follow
`src/modules/onboarding/onboarding-manifest.ts`.

Capture at 1440px desktop. Use the Guided Setup shell's "View as role"
selector for role variants where noted.

## 00 — Setup Home (ONB-S01/C01)

1. `/setup` — first-use (no number started)
2. `/setup?state=first-use`
3. `/setup?state=resume` — resumes `wa_jaipur_pending` mid Stage 3, webhook blocker banner
4. `/setup?state=blocked` — resumes `wa_chennai_migrate` at payment, payment-failed blocker banner
5. `/setup?number=wa_kolkata_ready` — all groups complete, "Continue setup" → Ready

## 01 — Stage 1 · Your Number (C02–C04)

6. `/setup/connect?stage=number&step=basics`
7. `/setup/connect?stage=number&step=organisation`
8. `/setup/connect?stage=number&step=readiness`
9. `/setup/connect?stage=number&step=readiness&numberId=wa_delhi_sales` — usage today: Business App
10. `/setup/connect?stage=number&step=readiness&numberId=wa_mumbai_sales` — usage today: existing provider
11. `/setup/connect?stage=number&step=readiness&numberId=wa_pune_new` — usage today: not sure

## 02 — Stage 2 · Best Connection Option (C05–C09)

12. `/setup/connect?stage=strategy&usageToday=business_app` — Coexistence recommended
13. `/setup/connect?stage=strategy&usageToday=existing_provider` — Migrate provider recommended
14. `/setup/connect?stage=strategy&usageToday=new_unused` — New number recommended
15. `/setup/connect?stage=strategy&usageToday=not_sure` — requires-confirmation banner
16. `/setup/connect?stage=strategy&state=coexistence-unavailable` — Coexistence ineligible banner
17. `/setup/connect?stage=strategy&drawer=compare` — C06 Compare Options drawer
18. `/setup/connect?stage=strategy&strategy=coexistence&step=acknowledge` — C07 Coexistence acknowledgement
19. `/setup/connect?stage=strategy&strategy=migrate-business-app` — C08 Migration, Business App → Platform
20. `/setup/connect?stage=strategy&strategy=migrate-provider` — C08 Migration, existing API/provider
21. `/setup/connect?stage=strategy&strategy=new-number` — C09 New Number

## 03 — Stage 3 · Connect with Meta (C10–C15)

22. `/setup/connect?stage=meta&step=preflight` — C10 Preflight
23. `/setup/connect?stage=meta&step=external` — Meta external placeholder + simulated outcomes
24. `/setup/connect?stage=meta&step=return&state=completed` — C11 Return, completed
25. `/setup/connect?stage=meta&step=return&state=cancelled` — C11 Return, cancelled
26. `/setup/connect?stage=meta&step=return&state=permission_missing` — C11 Return, permission missing
27. `/setup/connect?stage=meta&step=return&state=error` — C11 Return, generic error
28. `/setup/connect?stage=meta&step=review&numberId=wa_kolkata_ready` — C12 Review connected assets
29. `/setup/connect?stage=meta&step=review&strategy=new_number` — C12 Review, wrong-selection reversible path
30. `/setup/connect?stage=meta&step=verification&state=required` — C13 Verification required (Meta-owned + CRM-OTP fallback)
31. `/setup/connect?stage=meta&step=verification&state=complete` — C13 Verification complete
32. `/setup/connect?stage=meta&step=verification&state=failed` — C13 Verification failed, retry/contact support
33. `/setup/connect?stage=meta&step=progress&numberId=wa_kolkata_ready` — C14 Progress, all complete
34. `/setup/connect?stage=meta&step=progress&numberId=wa_jaipur_pending` — C14 Progress, webhook step failed (partial setup)
35. `/setup/connect?stage=meta&step=progress&numberId=wa_jaipur_pending&drawer=issue&issue=webhooks` — C15 Setup Issue drawer
36. `/setup/connect?stage=meta&step=progress&drawer=issue&issue=number` — C15 Setup Issue, "Previous provider" who-can-fix

## 04 — Stage 4 · Activate & Assign (B01–B03, C16)

37. `/setup/connect?stage=activate&step=plan` — B01 Plan Activation
38. `/setup/connect?stage=activate&step=payment&state=pending` — B03 Payment, pending
39. `/setup/connect?stage=activate&step=payment&state=success` — B03 Payment, success
40. `/setup/connect?stage=activate&step=payment&state=failed` — B03 Payment, failed (idempotent retry)
41. `/setup/connect?stage=activate&step=funding&payer=provider_wallet` — B02 Funding, wallet paid/promo balances
42. `/setup/connect?stage=activate&step=funding&payer=provider_wallet&state=low-balance` — B02 Funding, low-balance warning
43. `/setup/connect?stage=activate&step=funding&payer=provider_wallet&state=no-balance` — B02 Funding, no-balance (outbound blocked)
44. `/setup/connect?stage=activate&step=funding&payer=direct_meta` — B02 Funding, direct Meta billing (no forced wallet)
45. `/setup/connect?stage=activate&step=funding&payer=needs_attention` — B02 Funding, payer model undetermined
46. `/setup/connect?stage=activate&step=team&numberId=wa_kolkata_ready` — C16 Who Handles This Number?

## 05 — Stage 5 · Ready (C17–C19)

47. `/setup/ready` — defaults to first incomplete number
48. `/setup/ready?number=wa_kolkata_ready` — all five dimensions ready, first-number note
49. `/setup/ready?number=wa_jaipur_pending` — connection needs attention (webhook), inbox needs attention
50. `/setup/ready?number=wa_bengaluru_service&state=connection-attention` — connection attention override
51. `/setup/ready?state=inbox-ready-outbound-needs-setup` — split readiness override
52. `/setup/ready?card=history` — C17 History card expanded
53. `/setup/ready?card=rollout` — C18 Rollout guidance scrolled into view

## 06 — Ongoing WhatsApp & Connections (N01–N06)

54. `/settings/whatsapp` — full registry, every lifecycle status represented
55. `/settings/whatsapp?state=no-numbers` — N06-adjacent empty state
56. `/settings/whatsapp?state=loading` — loading skeleton
57. `/settings/whatsapp?state=plan-limit` — N06 CRM plan allowance blocker
58. `/settings/whatsapp?state=meta-capacity-limit` — N06 Meta capacity blocker (independent of plan)
59. `/settings/whatsapp/numbers/wa_delhi_sales?tab=overview` — N02 Overview
60. `/settings/whatsapp/numbers/wa_jaipur_pending?tab=connection` — N02 Connection/Health, failed step + Get help
61. `/settings/whatsapp/numbers/wa_delhi_sales?tab=mapping` — N02 Access/Mapping
62. `/settings/whatsapp/numbers/wa_delhi_sales?tab=mapping&modal=mapping` — N04 Edit mapping modal
63. `/settings/whatsapp/numbers/wa_delhi_sales?tab=history` — N02 History tab
64. `/settings/whatsapp/numbers/wa_delhi_sales?tab=usage` — N02 Usage/Billing context
65. `/settings/whatsapp/numbers/wa_delhi_sales?tab=activity` — N02 Activity log
66. `/settings/whatsapp/numbers/does_not_exist` — not-found EmptyState
67. `/settings/whatsapp/numbers/wa_delhi_sales?modal=number-action` — N05 intent picker
68. `/settings/whatsapp/numbers/wa_delhi_sales?modal=number-action&intent=pause` — N05 pause confirm
69. `/settings/whatsapp/numbers/wa_bengaluru_service?modal=number-action&intent=stop-crm` — N05 stop-in-CRM, owner-only
70. `/settings/whatsapp/numbers/wa_bengaluru_service?modal=number-action&intent=deregister` — N05 deregister, high-risk
71. `/settings/whatsapp/numbers/wa_delhi_sales?modal=number-action&intent=move` — N05 move-provider handoff
72. `/settings/whatsapp/add-number` — N03 Add Number, reused Guided Setup, basics/organisation skipped

## 07 — Historical Data (H01–H03)

73. `/settings/history` — H01 per-number picker
74. `/settings/history?numberId=wa_delhi_sales` — H01, status "Imported"
75. `/settings/history?numberId=wa_mumbai_sales` — H01, status "Manual summary added"
76. `/settings/history?numberId=wa_kolkata_ready` — H01, "Not added" (never blocks go-live)
77. `/settings/history?numberId=wa_kolkata_ready&wizard=import&step=upload` — H02 Upload
78. `/settings/history?numberId=wa_kolkata_ready&wizard=import&step=validate` — H02 Validate
79. `/settings/history?numberId=wa_kolkata_ready&wizard=import&step=map` — H02 Map
80. `/settings/history?numberId=wa_kolkata_ready&wizard=import&step=review` — H02 Review
81. `/settings/history?numberId=wa_kolkata_ready&wizard=import&step=result` — H02 Result, success
82. `/settings/history?numberId=wa_mumbai_sales&wizard=import&step=result` — H02 Result, partial import (260 skipped)
83. `/settings/history?numberId=wa_kolkata_ready&drawer=manual-summary` — H03 Manual history summary

## 08 — Provider Admin (P01–P04)

84. `/provider?tab=platform` — P01 Meta Platform Readiness (KPIs + degraded webhook metric)
85. `/provider?tab=clients` — P02 Client Onboarding Monitor
86. `/provider?tab=connection` — P02/P03 Connection Support queue (open technical issues only)
87. `/provider?tab=billing` — P02/P04 Billing/Payer queue (failed payment + needs-attention payer)
88. `/provider?client=tenant_northline&dtab=connection` — Client detail drawer, Connection Support
89. `/provider?client=tenant_northline&dtab=billing` — Client detail drawer, Billing/Payer Health
90. `/provider/clients/tenant_northline?tab=connection` — P03 full-page, deep-linked
91. `/provider/clients/tenant_urbanfit?tab=billing` — P04 full-page, payment-failed client

## 09 — Cross-module handoffs

92. `/settings/whatsapp/numbers/wa_delhi_sales` → "Inbox" jump → `/inbox?whatsappNumberId=wa_delhi_sales`
93. `/settings/whatsapp/numbers/wa_delhi_sales` → "Team & Access" jump → `/team-access?returnTo=...`
94. `/settings/whatsapp/numbers/wa_delhi_sales` → "Billing" jump → `/billing?tab=plan`
95. `/setup/connect?stage=activate&step=team` → "Manage advanced permissions later" → `/team-access?returnTo=/setup/connect?stage=activate%26step=team`
96. `/setup/ready?number=wa_kolkata_ready` → "Go to Inbox" → `/inbox`; "Review settings" → `/settings/whatsapp/numbers/wa_kolkata_ready`
97. Provider Admin → "Exit to client CRM" → `/dashboard` (structurally cannot reach Inbox/Contacts — least privilege)

## 10 — Role variants

Use the Guided Setup shell's "View as role" selector, or the shared workspace
scope switcher outside `/setup`, to capture:

98. `owner` — full access: start connection, activate plan, manage numbers, manage disconnect
99. `manager` — can edit team mapping (`?modal=mapping`), cannot manage disconnect (`?modal=number-action&intent=stop-crm` shows `PermissionRestricted`)
100. `agent` — read-mostly; "Add number" and disconnect actions disabled with explanatory `title`
101. `provider_support` — only reachable via `/provider`; structurally excluded from client Contacts/Inbox/business data

## Assumptions / open commercial decisions carried into capture

Plan catalogue, included users/numbers, add-on pricing, trial policy, Meta
commercial/partner status, payer model default, initial messaging funding,
promo credit, auto top-up terms, tax, refund, capacity source, business
verification timing, history formats, migration support and exact readiness
blockers all remain prototype fixtures (see
`docs/build-status/onboarding.md` → "Open decisions / configurable
assumptions"), not final product values.
