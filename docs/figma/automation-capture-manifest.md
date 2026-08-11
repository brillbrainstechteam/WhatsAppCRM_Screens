# Journeys & Automation — Figma Capture Manifest

Deterministic routes for capturing the Automation module (AUT-S01–S03 plus
every contextual panel/modal/state) once this batch has passed QA. Every URL
is reproducible — no click-through sequences required. Scope keys (`role`,
`branchId`, `whatsappNumberId`) follow the shared `useScopedHref` convention;
Builder overlay keys (`node`, `panel`, `modal`, `issue`) follow
CODE_FIRST_ADAPTER.md §1.

Capture at 1440px desktop.

## 00 — Foundations
1. `/automation` — Owner default, All view (baseline)

## 01 — Automation Library (AUT-S01)
2. `/automation?view=all`
3. `/automation?view=draft`
4. `/automation?view=testing`
5. `/automation?view=live`
6. `/automation?view=paused`
7. `/automation?view=inactive`
8. `/automation?state=loading` — loading skeleton
9. `/automation?state=empty` — forced first-time-empty
10. `/automation?q=zzzznomatch&state=no-results` — search-empty
11. `/automation?category=lead-capture` — type filter
12. `/automation?ownerId=user_vikram` — owner filter
13. `/automation?role=owner` / `?role=manager` / `?role=agent` — role variants (agent is permission-denied, module hidden from nav)

## 02 — Starter Flow Gallery (AUT-S02)
14. `/automation/new` — all 7 starters (6 ready-made + Minimal Flow)
15. `/automation/new?category=lead-capture`
16. `/automation/new?category=catalogue-quotation`
17. `/automation/new?category=appointment-registration`
18. `/automation/new?category=order-payment`
19. `/automation/new?category=dispatch-delivery`
20. `/automation/new?category=feedback-escalation`
21. `/automation/new?category=minimal`

## 03 — Flow Builder shell + palette (AUT-S03)
22. `/automation/flow_price_live` — Live + Tested, no panel selected, Basic palette open
23. `/automation/flow_catalogue_draft` — Draft, Advanced palette expanded (toggle in capture)

## 04 — Node configuration panel
24. `/automation/flow_price_live?panel=node&node=start` — Trigger panel (keyword)
25. `/automation/flow_price_live?panel=node&node=msg_01` — Send Message (text)
26. `/automation/flow_price_live?panel=node&node=msg_02` — Send Message (interactive)
27. `/automation/flow_price_live?panel=node&node=question_01` — Ask Question (single select)
28. `/automation/flow_price_live?panel=node&node=branch_01` — Simple Branch
29. `/automation/flow_price_live?panel=node&node=wait_01` — Delay/Wait
30. `/automation/flow_price_live?panel=node&node=handover_01` — Human Handover
31. `/automation/flow_price_live?panel=node&node=ai_handoff_01` — AI Agent Handoff
32. `/automation/flow_catalogue_draft?panel=node&node=api_01&state=integration-unavailable` — Advanced block, integration not connected
33. `/automation/flow_dispatch_changed?panel=node&node=<update_contact_id>` — Update Contact

## 05 — Validation panel (AUT-S03-VALIDATION)
34. `/automation/flow_price_live?panel=validation` — clean, "No issues found"
35. `/automation/flow_disconnected_invalid?panel=validation` — disconnected node + missing fallback errors
36. `/automation/flow_price_draft_duplicate?panel=validation&issue=duplicate-trigger` — duplicate live-trigger conflict, names "Pricing Enquiry — Bulk vs One-off", "Inspect conflicting flow" link
37. `/automation/flow_session_risk_demo?panel=validation` — session-window risk warning
38. `/automation/flow_lead_testing?panel=validation` — "never tested" warning
39. `/automation/flow_dispatch_changed?panel=validation` — "changed since last test" warning

## 06 — Error deep-link state (AUT-S03-ERRORLINK)
40. `/automation/flow_disconnected_invalid?node=di_orphan&panel=validation&issue=<issueId>` — admin/failure alert lands with the failing node selected + centered

## 07 — Test Mode (AUT-S03-TEST)
41. `/automation/flow_price_live?panel=test` — idle, test-contact + simulate-reply selectors
42. `/automation/flow_price_live?panel=test&state=running` — mid-run path trace, current node highlighted
43. `/automation/flow_price_live?panel=test&state=awaiting-answer` — simulated-answer buttons for a select question
44. `/automation/flow_price_live?panel=test&state=complete` — complete run, resulting CRM updates
45. `/automation/flow_catalogue_draft?panel=test&state=failed` — failed run (unavailable integration / loop)

## 08 — Publish (AUT-S03-PUBLISH)
46. `/automation/flow_catalogue_draft?modal=publish&state=blocked` — blocking errors banner
47. `/automation/flow_lead_testing?modal=publish&state=untested-warning` — soft confirmation interrupt
48. `/automation/flow_appointment_tested?modal=publish` — clean, schedule start/stop fields
49. `/automation/flow_approval_required_demo?modal=publish&approval=required` — Send for Approval instead of Go Live

## 09 — Versions / rollback
50. `/automation/flow_price_live?panel=versions` — draft + published + superseded history
51. `/automation/flow_price_live?panel=versions&modal=rollback&version=<versionId>` — rollback confirmation

## 10 — Activity / audit
52. `/automation/flow_price_live?panel=activity` — created/edited/tested/published log
53. `/automation/flow_price_live?panel=activity&modal=export` — Export Audit toast state
54. `/automation/flow_price_live?panel=activity&role=agent` — Activity disabled (no `view_audit`/`export_audit` capability)

## 11 — Lifecycle states (Library actions + Builder top bar)
55. `/automation?view=live` — Pause action available
56. `/automation?view=paused` — Resume action available
57. `/automation?view=inactive` — archived, read-only actions only
58. Clone action on any Library row → new Draft copy opens in Builder
59. Delete confirmation (owner only)

## 12 — Advanced palette / Phase-2 states (deliberate deferrals)
60. `/automation/flow_catalogue_draft?panel=node&node=api_01&state=integration-unavailable` — API Call, not connected
61. `/automation/flow_catalogue_draft?panel=node&node=commerce_01&state=phase-2` — Commerce Action, labelled Phase 2, not configurable
62. `/automation/flow_catalogue_draft?tab=analytics&state=phase-2` — Analytics placeholder tab

## 13 — Cross-module handoffs (context preserved on return)
63. `/automation/flow_price_live?panel=node&node=ai_handoff_01` → "Manage AI Agents" → `/ai-assistance?source=automation` (placeholder, returnTo preserved)
64. `/automation/flow_price_live?panel=node&node=msg_01` → "Link a product" / "Configure" (Payment) → `/catalogue-orders?source=automation&automationId=flow_price_live&returnTo=...` (placeholder, draft preserved)
65. Send Message → Approved Template select → reuses Templates' `isActive`-filtered template list, no separate picker screen
66. Simple Branch / Update Contact → reuses Contacts field/tag/stage/owner/priority options (no field administration)
67. Human Handover → reuses Team & Access users/teams and Contacts branch list; preserves full context per spec

## 14 — Intentional Phase-2 deferrals (not captured beyond labelled placeholders)
- Advanced AND/OR condition groups, nested logic, multi-attribute rule builder
- Random/split and workload-split routing
- Full commerce workflow actions (cart/checkout/order-lifecycle blocks)
- Step-level analytics, drop-off analytics, conversion analytics, active-customer runtime inspector
- Git-like version diff UI (Versions panel stays a simple list)

## 15 — Not-found / permission states
68. `/automation/does_not_exist` — Flow not found EmptyState
69. `/automation/flow_price_live?role=agent` — permission-denied (module hidden from nav; deep link blocked)
