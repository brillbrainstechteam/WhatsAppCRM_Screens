# AI Agents — Figma Capture Manifest

Deterministic routes for capturing the AI Agents module (AIA-S01–S04 plus the
shared Agent Picker) once this batch has passed QA. Every URL is reproducible
— no click-through sequences required. Scope keys (`role`, `branchId`,
`whatsappNumberId`) and overlay keys (`tab`, `step`, `view`, `modal`,
`drawer`, `state`) follow CODE_FIRST_ADAPTER.md.

Capture at 1440px desktop.

## 00 — Foundations
1. `/ai-agents` — Owner default, All view (baseline), Phase-2 preview cards visible at the bottom

## 01 — Agents Library (AIA-S01)
2. `/ai-agents?view=all`
3. `/ai-agents?view=draft` — `agent_appointment_scheduler` (missing handover, blocking safety issue)
4. `/ai-agents?view=ready-to-test` — `agent_lead_qualifier` (data access not reviewed)
5. `/ai-agents?view=active` — `agent_sales_advisor`
6. `/ai-agents?view=paused` — `agent_support_faq`
7. `/ai-agents?view=inactive` — `agent_promo_concierge`
8. `/ai-agents?state=loading`
9. `/ai-agents?state=empty`
10. `/ai-agents?q=zzzznomatch&state=no-results`
11. `/ai-agents?role=owner` / `?role=manager` — role variants (Delete/Create gating)
12. `/ai-agents?role=agent&state=permission-denied` — module hidden from the Agent role
13. `/ai-agents/new?step=purpose` — Create Agent entry

## 02 — Agent Setup / Detail (AIA-S02)
14. `/ai-agents/agent_sales_advisor` — Active, Tested, full readiness
15. `/ai-agents/agent_sales_advisor?tab=knowledge`
16. `/ai-agents/agent_lead_qualifier?tab=knowledge&state=processing` — `ks_lead_sheet` processing row
17. `/ai-agents/agent_support_faq?tab=knowledge&state=failed` — `ks_support_website` crawl failure
18. `/ai-agents/agent_sales_advisor?tab=knowledge&drawer=source&sourceId=ks_sales_pricing_pdf` — outdated source preview
19. `/ai-agents/agent_appointment_scheduler?tab=safety&state=missing-handover` — missing handover banner
20. `/ai-agents/agent_sales_advisor?tab=safety&state=restricted-topic` — restricted topics list populated
21. `/ai-agents/agent_sales_advisor?tab=safety&state=sensitive-approval` — sensitive-action approval toggles
22. `/ai-agents/agent_order_assist?tab=safety` — data access + masking + handover fallback rules
23. `/ai-agents/agent_sales_advisor?tab=versions`
24. `/ai-agents/agent_order_assist?tab=versions&modal=rollback&version=v2` — rollback confirmation (re-test required)
25. `/ai-agents/agent_sales_advisor?tab=activity`
26. `/ai-agents/agent_support_faq?tab=activity` — correction-proposed / test-feedback events
27. `/ai-agents/agent_lead_qualifier?modal=activate&state=blocked` — activation blocked by readiness checklist
28. `/ai-agents/agent_lead_qualifier?modal=activate` — readiness checklist with outstanding items
29. `/ai-agents/agent_sales_advisor?modal=pause`
30. `/ai-agents/agent_support_faq?modal=deactivate`
31. `/ai-agents/agent_promo_concierge?modal=delete`
32. `/ai-agents/does_not_exist` — not-found ErrorState

### Guided creation (`/ai-agents/new`)
33. `/ai-agents/new?step=purpose` — starter use-case template picker
34. `/ai-agents/new?step=knowledge&agentId=agent_lead_qualifier`
35. `/ai-agents/new?step=safety&agentId=agent_lead_qualifier`
36. `/ai-agents/new?step=test&agentId=agent_lead_qualifier` — hands off to Test Lab with `returnTo`
37. `/ai-agents/new?step=activate&agentId=agent_lead_qualifier` — readiness summary before Review & Activate

## 03 — Test Lab (AIA-S03)
38. `/ai-agents/agent_sales_advisor/test?view=cases` — all 7 standard tests passing
39. `/ai-agents/agent_support_faq/test?view=cases` — one required test failing (missing-integration)
40. `/ai-agents/agent_sales_advisor/test?view=simulator`
41. `/ai-agents/agent_sales_advisor/test?view=simulator&case=restricted-topic` — prefilled restricted-topic message
42. `/ai-agents/agent_sales_advisor/test?view=simulator&case=sensitive-action` — approval-request action chip
43. `/ai-agents/agent_support_faq/test?view=simulator&case=unknown-handover&state=failed` — safe-stop + handover, no team configured fallback
44. `/ai-agents/agent_sales_advisor/test?view=simulator&state=running` — loading state
45. `/ai-agents/agent_sales_advisor/test?view=simulator&state=passed`
46. `/ai-agents/agent_support_faq/test?drawer=sources&runId=run_sf_001` — source/action drawer on a failed run
47. `/ai-agents/agent_support_faq/test?modal=correction&feedback=incomplete` — propose-correction modal

## 04 — Usage & Cost (AIA-S04)
48. `/ai-agents/usage?period=this-month`
49. `/ai-agents/usage?agent=agent_sales_advisor`
50. `/ai-agents/usage?state=threshold-warning` — `agent_support_faq` (warning) + `agent_order_assist` (exceeded)
51. `/ai-agents/usage?state=cost-unavailable` — `agent_promo_concierge`

## 05 — Shared Agent Picker
52. `/ai-agents/picker?source=automation&flowId=flow_001&nodeId=ai_handoff_01` — only `active` agents selectable (`agent_sales_advisor`)
53. `/ai-agents/picker?source=automation` — no active agents variant (temporarily deactivate all Active fixtures to capture)

## 06 — Deferred Phase 2/3 surfaces (not captured — entry points only)
- Conversation Agent, Lead Qualification runtime, Sales Assistance, Support Agent runtime, Calling Assistance, Content Drafting, Flow Generation/Review — non-interactive "Coming soon" preview cards at the bottom of `/ai-agents` (see capture #1)
- No standalone screens exist for any Phase 2/3 item; no dead CTAs anywhere in the module
