# Calling — Figma Capture Manifest

Deterministic routes for capturing the Calling module (CALL-S01–S14, CALL-W01–W03,
plus the drawer/modal/inline utility states) once Batch 6 audit has passed. Every
URL is reproducible — no click-through sequence is required except where a
screen is a same-route modal opened from a button (noted explicitly below).
Scope keys (`role`, `branchId`, `whatsappNumberId`) and overlay keys (`drawer`,
`modal`, `mode`, `state`) follow CODE_FIRST_ADAPTER.md.

Capture at 1440px desktop.

## 00 — Foundations
1. `/calling` — Owner default, Call Desk (baseline)
2. `/calling?role=manager`
3. `/calling?role=agent`

## 01 — Call Desk (CALL-S01)
4. `/calling` — due today / follow-ups due / overdue / unassigned / completed summary
5. `/calling?contactId=contact_priya_menon&returnTo=/contacts/customer/contact_priya_menon` — "Schedule Call" handoff from Contacts/Dashboard/Inbox; resolves-or-creates a task and jumps into the Workspace
6. Provider-disconnected state — any scope where no in-scope number has `providerConnected: true` (see `cn_delhi_support`, `cn_bengaluru_service` in `data/callingNumbers.ts`); Owner additionally sees "Configure provider" → `/settings?sourceModule=calling&returnTo=/calling`

## 02 — Call Queue (CALL-S02)
7. `/calling/queue?view=my-calls`
8. `/calling/queue?view=today`
9. `/calling/queue?view=follow-ups`
10. `/calling/queue?view=overdue`
11. `/calling/queue?view=new-leads`
12. `/calling/queue?view=high-value`
13. `/calling/queue?view=event`
14. `/calling/queue?view=unassigned`
15. `/calling/queue?view=callbacks` — Phase-2 disabled view (`SavedQueueView.phase2`)
16. `/calling/queue?view=today&q=neha` — search
17. `/calling/queue?view=today&assigneeId=user_meera` — assignee filter
18. `/calling/queue?view=today&lifecycle=qualified` — lifecycle filter
19. `/calling/queue?view=today&modal=bulk-assign` — CALL-S10 Bulk Assignment (row selection + modal)
20. `/calling/queue?view=today&drawer=preview&taskId=task_001` — CALL-S11 Quick Customer Preview drawer
21. `/calling/queue?role=agent&view=my-calls` — agent scope (no assign/bulk actions)

## 03 — Call Workspace (CALL-S03)
22. `/calling/task/task_001` — overdue, high value, one prior attempt, provider-disconnected line
23. `/calling/task/task_004` — provider-connected line, manual mode default
24. `/calling/task/task_004?mode=provider&callState=calling` — click-to-call ringing state
25. `/calling/task/task_004?mode=provider&callState=connected` — connected, live timer
26. `/calling/task/task_004?mode=provider&state=provider-failure` — provider call failed, manual fallback banner
27. `/calling/task/task_001?state=ai-unavailable` — AI suggestion unavailable, CRM talking points unaffected
28. `/calling/task/task_002` — an existing follow-up task (`followUpOfTaskId` set)
29. `/calling/task/task_003` — unassigned, new-enquiry, no contact owner
30. `/calling/task/task_001?drawer=outcome` — CALL-S04 Log Outcome drawer
31. `/calling/task/task_001?drawer=follow-up` — CALL-S05 Follow-Up drawer (opened after "Follow-up required" outcome)
32. `/calling/task/task_001?state=next-action` — CALL-S13 inline Recommended Next Action card, forced for capture
33. `/calling/task/task_001?returnTo=/inbox` — "Back to Inbox" origin action visible
34. `/calling/does_not_exist` — CALL task-not-found EmptyState

## 04 — Call History (CALL-S06) / Call Record (CALL-S07)
35. `/calling/history`
36. `/calling/history?agentId=user_meera`
37. `/calling/history?connection=connected`
38. `/calling/history?disposition=follow_up`
39. `/calling/history?q=neha`
40. `/calling/history?drawer=record&attemptId=attempt_004` — CALL-S07 Record drawer, connected/recording-unavailable indicator
41. `/calling/history?role=agent` — Agent filter hidden without `calling.view_team`

## 05 — Call Lists (CALL-S08) / Call List Detail (CALL-S09)
42. `/calling/lists?status=active`
43. `/calling/lists?status=paused`
44. `/calling/lists?status=completed`
45. `/calling/lists?status=closed`
46. `/calling/lists/list_festive` — active, KPI strip + customer-level progress
47. `/calling/lists/list_mumbai` — paused
48. `/calling/lists/list_completed` — completed
49. `/calling/lists/list_closed` — closed, `closedNote` shown (moved-to-queue/cancelled record)
50. `/calling/lists/list_festive` then click "Assign/Redistribute" — CALL-S10 Bulk Assignment modal (same route, local state — no query param)
51. `/calling/lists/list_festive` then click "Close List" — CloseListModal, Move-to-queue/Cancel-remaining choice (same route, local state)
52. `/calling/lists/does_not_exist` — not-found state

## 06 — Create Call List Wizard (CALL-W01–W03)
53. `/calling/lists/new?step=audience` — Audience, filters mode (default)
54. `/calling/lists/new?step=audience&segmentId=segment_high_value_delhi` — Audience, segment mode prefilled from Contacts → Segment "Create Calling List" handoff
55. `/calling/lists/new?step=audience` with a manually-added contact who has an open task — duplicate-active-task conflict + "create anyway" override
56. `/calling/lists/new?step=assignment` — Assignment: equal / single / keep-owner / manual, Contact-Owner-vs-Call-Assignee preview table
57. `/calling/lists/new?step=review` — Review: summary + per-agent assignment counts

## 07 — Calling Analytics (CALL-S14)
58. `/calling/analytics` — primary metrics (attempted/connected/completed/connection rate/follow-ups/interested/converted)
59. `/calling/analytics?agentId=user_meera`
60. `/calling/analytics?teamId=team_delhi_sales`
61. `/calling/analytics?source=Call+List%3A+Festive+Bulk+Outreach`
62. `/calling/analytics?range=7` / `?range=30`
63. `/calling/analytics?listId=list_festive` — scoped from List Detail's "View Analytics" link
64. `/calling/analytics?role=agent` — Agent/Team filters and Provider usage panel hidden
65. `/calling/analytics?role=manager` — `PermissionRestricted` state if `calling.view_analytics` is ever denied to a scope

## 08 — Cross-module handoffs (entry points only, not owned by Calling)
- Dashboard/Inbox/Contacts → `/calling?contactId=…&returnTo=…` ("Schedule Call")
- Contacts Segment Detail → `/calling/lists/new?segmentId=…&returnTo=/contacts/segments/…` ("Create Calling List")
- Calling Workspace → `/contacts/customer/:id?returnTo=/calling/task/:taskId` (customer profile)
- Calling Workspace → Inbox handoff (`inboxHandoffPath`) with Contact ID + Call Task ID + outcome context
- Calling Analytics → `/reports?sourceModule=calling&returnTo=/calling/analytics` (placeholder module)
- Calling Analytics → `/team-access?sourceModule=calling&returnTo=/calling/analytics` (placeholder module, `calling.view_team` gated)
- Call Desk (no provider) → `/settings?sourceModule=calling&returnTo=/calling` (placeholder module, `calling.configure_provider` gated, Owner only)

## 09 — Deferred / provider-dependent (not captured as core pages)
- CALL-S15 Cost & Usage — represented only as the Analytics "Provider usage" panel (`?role` with `calling.view_cost`) and per-number `costLabel ?? 'Not provided by telephony provider'`; no dedicated page
- CALL-S16 Incoming Call Pop — Phase 2 inbound telephony event, not built
- CALL-S17 Unknown Caller — Phase 2 inbound dependency, not built
- CALL-S18 Missed Call / Callback automation — represented only as the disabled `?view=callbacks` queue view
- CALL-S19 Recording / Transcript — represented only as `recordingAvailable`/`providerReference` indicators in the Record drawer; no player
- CALL-S20 AI Receptionist Activity — not built
- CALL-CFG-S01–S05, CALL-CFG-W01 — telephony/Voice AI configuration, Settings-owned, not built in Calling
