# Dashboard — Code-First Batch Prompts

## BATCH 0 — Dashboard-specific primitives + route manifest
Read the Dashboard source spec and code-first adapter. Reuse the existing CRM shell and design system. Create only missing Dashboard-specific primitives: Attention item, KPI/snapshot card, DomainWidget, WhatsAppHealth row, TeamWorkload row, Campaign summary, Automation health, Trend primitive, AI insight card, Activity item, Continue Work item, Setup progress and Usage warning.
Register all Dashboard deterministic routes/states. Do not build final content yet.
Run build/type-check.

## BATCH 1 — Main Dashboard
Implement `DASH-S01` at `/dashboard` using the source hierarchy: header/context, compact welcome/quick actions, Attention first, conditional Setup, business snapshot, WhatsApp health + Inbox, Sales/Calling + Campaigns, Orders/Payments + Team, Automation health, Trends, AI summary, Recent Activity/Continue Work, conditional Usage warning.
Create owner/admin default plus `state=setup-incomplete` and `state=healthy` variants using shared components.
Run QA.

## BATCH 2 — Attention + WhatsApp health
Implement `DASH-S02–S06` at the canonical routes/query states.
Wire alerts to exact owning-module placeholders.
Preserve number identity in multi-number health states.
Run QA.

## BATCH 3 — Controls + secondary overlays
Implement `DASH-S07–S16`: Filters, Saved Views, Customise mode, Quick Actions, Recent Activity, AI Summary, AI Insight, Export, Reassign Work, Guided Tour.
Use shared popover/drawer/modal systems.
Run QA.

## BATCH 4 — Roles + states
Implement Manager/Team Lead and simplified Agent variants plus Loading, Refreshing, Partial Error, Widget Empty/Error/Restricted/Disconnected/Partial Data and filter-empty patterns.
Do not duplicate the entire dashboard unnecessarily.
Verify revenue/payments/billing and other sensitive metrics are hidden for roles that should not see them.
Run QA.

## BATCH 5 — Prototype destinations + wiring
Wire every meaningful metric/alert to the correct placeholder route with current date/branch/number/team/user/source context.
Do not design the destination module.
Verify Back/return context.
Run QA.

## BATCH 6 — Final audit
Audit every `DASH-S` surface, source-spec flow, role, state and cross-module transition.
Fix every FAIL.
Return a final deterministic route/state inventory suitable for Figma capture.
