# Dashboard — Figma Capture Manifest

Deterministic routes for capturing the Dashboard module (DASH-S01–S16) once
this batch has passed QA. Every URL is reproducible — no click-through
sequences required. Scope keys (`role`, `branchId`, `whatsappNumberId`) and
overlay keys (`drawer`, `modal`, `popover`, `mode`, `state`) follow
CODE_FIRST_ADAPTER.md.

Capture at 1440px desktop.

## 00 — Foundations
1. `/dashboard` — Owner default (baseline for every new widget/primitive)

## 01 — Dashboard Core (DASH-S01)
2. `/dashboard` — Owner/Admin default
3. `/dashboard?state=setup-incomplete` — same as default; setup checklist prominent
4. `/dashboard?state=healthy` — 100% setup, zero open alerts (positive Attention state)
5. `/dashboard?state=loading` — full-page skeleton
6. `/dashboard?state=partial-error` — page banner + Campaigns/Trends error, WhatsApp Health partial, Automation disconnected

## 02 — Attention & Account Health (DASH-S02–S06)
7. `/dashboard/alerts` — full alert list, default (open) filter
8. `/dashboard/alerts?severity=critical` — filtered list
9. `/dashboard/alerts?severity=zzz` — filter-empty state (use an unmatched value)
10. `/dashboard?drawer=alert&alertId=alert_wa_mumbai_quality` — Alert Detail, dismissible=false example
11. `/dashboard?drawer=alert&alertId=alert_unassigned_chats` — Alert Detail, dismissible/resolvable example
12. `/dashboard?drawer=setup` — Setup Checklist drawer
13. `/dashboard?drawer=wa-health&whatsappNumberId=wa_delhi_sales` — WhatsApp Number Health, healthy number
14. `/dashboard?drawer=wa-health&whatsappNumberId=wa_mumbai_sales` — WhatsApp Number Health, degraded + alert
15. `/dashboard?role=manager&drawer=wa-health&whatsappNumberId=wa_bengaluru_service` — Restricted (stale deep-link) state
16. `/dashboard?drawer=number-comparison` — Number Health Comparison (wide drawer)

## 03 — Controls & Secondary Overlays (DASH-S07–S16)
17. `/dashboard?popover=filters` — Dashboard Filter
18. `/dashboard?popover=saved-views` — Saved Views
19. `/dashboard?mode=customise` — Customise Dashboard (in-page edit mode)
20. `/dashboard?popover=quick-actions` — Quick Actions launcher
21. `/dashboard?drawer=recent-activity` — Recent Activity (full feed)
22. `/dashboard?drawer=ai-summary` — AI Management Summary
23. `/dashboard?drawer=ai-insight&insightId=insight_campaign_replies_down` — AI Insight Detail
24. `/dashboard?modal=export` — Export Dashboard
25. `/dashboard?modal=reassign-work` — Reassign Pending Work (large-impact warning shown)
26. `/dashboard?tour=1&step=1` through `&step=4` — Guided Tour, four coach-mark steps

## 04 — Role & State Variants
27. `/dashboard?role=owner` — Owner/Admin (full)
28. `/dashboard?role=manager` — Manager/Team Lead (no payments amounts, no usage warning, no cross-branch)
29. `/dashboard?role=agent` — Agent (personal-only page: My work today, personal activity/continue work, inbox-only attention)
30. `/dashboard?scope=delhi` — Branch-scoped example (alerts, numbers, team, campaigns all narrow correctly)

## 05 — Prototype Destinations
Representative external placeholders reached from Dashboard CTAs (already built
by their own modules or standing as `ModulePlaceholder`):
31. `/inbox?status=unassigned&returnTo=%2Fdashboard`
32. `/calling?status=overdue&returnTo=%2Fdashboard`
33. `/catalogue-orders?status=delayed&returnTo=%2Fdashboard`
34. `/campaigns/camp_festive_launch?tab=results&returnTo=%2Fdashboard`
35. `/automation/auto_payment_reminder?tab=runs&returnTo=%2Fdashboard`
36. `/team-access?tab=workload&teamId=team_delhi_sales&returnTo=%2Fdashboard`
37. `/settings/whatsapp-accounts?whatsappNumberId=wa_bengaluru_service`
38. `/billing?tab=usage`
39. `/contacts/all?stage=qualified` — real Contacts screen, confirms cross-module filter handoff works end to end

## 06 — Prototype Map & QA
Not a separate Figma page per DASHBOARD_GENERATION_SPEC.md §4 — this manifest
plus `docs/build-status/dashboard.md` serves as the coverage record.
