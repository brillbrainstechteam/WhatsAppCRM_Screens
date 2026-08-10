# Dashboard — Code-First Adapter

## Authority
Use the included `Dashboard_Module_Claude_Figma_Generation_Specification.docx` as the screen/interaction authority. This adapter changes the production method from direct Figma construction to React-first implementation.

## React route contract
### Dashboard-owned pages
- `DASH-S01` → `/dashboard`
- `DASH-S02` → `/dashboard/alerts`

### Contextual surfaces on `/dashboard`
- `DASH-S03` → `?drawer=alert&alertId=...`
- `DASH-S04` → `?drawer=setup`
- `DASH-S05` → `?drawer=wa-health&whatsappNumberId=...`
- `DASH-S06` → `?drawer=number-comparison`
- `DASH-S07` → `?popover=filters`
- `DASH-S08` → `?popover=saved-views`
- `DASH-S09` → `?mode=customise`
- `DASH-S10` → `?popover=quick-actions`
- `DASH-S11` → `?drawer=recent-activity`
- `DASH-S12` → `?drawer=ai-summary`
- `DASH-S13` → `?drawer=ai-insight&insightId=...`
- `DASH-S14` → `?modal=export`
- `DASH-S15` → `?modal=reassign-work`
- `DASH-S16` → `?tour=1&step=...`

## Representative directly reproducible variants
- `/dashboard?role=owner`
- `/dashboard?role=manager`
- `/dashboard?role=agent`
- `/dashboard?state=setup-incomplete`
- `/dashboard?state=healthy`
- `/dashboard?state=partial-error`
- `/dashboard?state=loading`
- `/dashboard?scope=delhi`

## Cross-module behavior
Dashboard surfaces problems; owning modules resolve them. Use global placeholder routes until those modules are implemented. Preserve current filter/scope context in query or route state.

## Execution rules
- Build one cohesive dashboard hierarchy, not a wall of KPI cards.
- Use reusable widget shells and state variants.
- Do not build separate Campaign/Calling/Orders/Team dashboards.
- Do not implement complex setup/campaign/automation wizards inside Dashboard.
