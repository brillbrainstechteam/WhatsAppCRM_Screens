# Dashboard Build Status

## Overall
COMPLETE

## Working branch / worktree
- Branch: dashboard-build
- Worktree: F:\whatsapp-crm-dashboard (primary working copy)

## Batch status
- [x] Batch 0 — Dashboard-specific primitives + route manifest
- [x] Batch 1 — Main Dashboard
- [x] Batch 2 — Attention + WhatsApp health
- [x] Batch 3 — Controls + secondary overlays
- [x] Batch 4 — Roles + states
- [x] Batch 5 — Prototype destinations + wiring
- [x] Batch 6 — Final audit

## Last completed batch
Batch 6 — Final audit

## Next continuation point
None — module complete. Do not begin another CRM module automatically
(CLAUDE.md §8, build-dashboard skill scope boundary).

## Validation
- Typecheck: PASS (`npm run typecheck`), re-verified after every batch and after the final audit fixes.
- Build: PASS (`npm run build`), final bundle ~443KB JS / ~113KB CSS (gzip ~124KB / ~14KB).
- Lint: NOT CONFIGURED (no lint script in package.json — unchanged from repo baseline).
- Representative visual verification: PASS. Verified live in-browser (own dev server on port 5185,
  separate from other sessions' port 5174) via `get_page_text`, `read_console_messages` and direct
  DOM assertions for every item in `docs/figma/dashboard-capture-manifest.md`. Zero console errors
  on a clean server restart (one earlier "500" console entry during active editing was confirmed to
  be a stale HMR artifact from mid-edit, not a real defect — server logs showed no error and a
  restart plus reload cleared it).

## Completed screen IDs / routes
All DASH-S01–S16 exist in the surface type DASHBOARD_GENERATION_SPEC.md §5 requires:

| ID | Surface | Location |
|---|---|---|
| DASH-S01 | page | `/dashboard` |
| DASH-S02 | page | `/dashboard/alerts` |
| DASH-S03 | drawer | `?drawer=alert&alertId=...` |
| DASH-S04 | drawer | `?drawer=setup` |
| DASH-S05 | drawer | `?drawer=wa-health&whatsappNumberId=...` |
| DASH-S06 | wide drawer | `?drawer=number-comparison` |
| DASH-S07 | popover | `?popover=filters` |
| DASH-S08 | popover | `?popover=saved-views` |
| DASH-S09 | edit mode | `?mode=customise` |
| DASH-S10 | popover | `?popover=quick-actions` |
| DASH-S11 | drawer | `?drawer=recent-activity` |
| DASH-S12 | drawer | `?drawer=ai-summary` |
| DASH-S13 | drawer | `?drawer=ai-insight&insightId=...` |
| DASH-S14 | modal | `?modal=export` |
| DASH-S15 | modal | `?modal=reassign-work` |
| DASH-S16 | overlay | `?tour=1&step=1..4` |

Role variants: `?role=owner` (full), `?role=manager` (no payment amounts, no usage
warning, no cross-branch comparison), `?role=agent` (personal-only page).
State variants: default (setup-incomplete), `?state=healthy`, `?state=loading`,
`?state=partial-error`. Scope: `?scope=<branch>` / `?branchId=` / `?whatsappNumberId=`.

## Shared components added or changed
New (design-system, genuinely reusable beyond Dashboard, all named in CLAUDE.md §4
but not yet built by any prior module):
- `WidgetShell` — the one widget frame; built-in loading/empty/error/restricted/disconnected/partial-data pattern.
- `TrendMini` — compact current-vs-previous trend primitive.
- `Banner` — page-level persistent banner (partial errors, disconnected dependencies, plan warnings).
- `Popover` — lightweight anchored panel for filters/saved-views/quick-actions.

No existing shared component's public API changed. Contacts routes re-verified working
after every mock-data change (`/contacts/all?stage=qualified`, `/contacts/imports/jobs/...`).

Mock-data changes (all additive):
- `src/mock-data/dashboard.ts` (new) — alerts, setup checklist, team workload, campaign/automation
  samples, commerce/business/inbox snapshots, trends, AI insights, activity feed, continue-work,
  usage warnings.
- `src/mock-data/types.ts` — Dashboard domain types appended (DashboardAlert, SetupStep,
  TeamWorkloadRow, AutomationHealthRow, AiInsightItem, ActivityFeedItem, ContinueWorkItem,
  UsageWarning, CommerceSnapshot, InboxSnapshot, BusinessSnapshot, TrendSeries).
- `src/mock-data/workspace.ts` — 3 additional agent users appended (Rohan Iyer, Farida Khan, Karan
  Mehta) so Team Workload has overloaded/inactive variety. `findUserByRole` still resolves
  Anita/Vikram/Meera first — no existing behaviour changed.
- `src/routes/navigation.ts` — `dashboard.implemented` flipped `false → true` now that the module
  is complete (sidebar "Not built yet" indicator removed for Dashboard only).

## Bugs found and fixed during the build
1. **Permission leak (real, pre-existing pattern risk):** the Dashboard's own WhatsApp Health
   widget, comparison drawer and number-health drawer originally derived their number list from
   branch/number *scope* only, ignoring `WhatsAppNumber.permittedRoles` and the acting user's
   `permittedWhatsAppNumberIds`. A Manager could see the Owner-only Bengaluru number. Fixed by
   reading `availableWhatsAppNumbers` from `useWorkspace()` (already permission-correct) instead of
   a scope-only selector; the now-misleading selector was deleted rather than left as dead code.
   Added a Restricted-state guard in the health drawer for the stale-deep-link case (role changed
   after a link was shared/bookmarked).
2. **Copy bug:** the WhatsApp Health widget's `partial` state showed the empty-state title
   ("No WhatsApp numbers in scope") instead of a partial-data-appropriate title. Fixed.
3. **Filter cascading gap:** the Filters popover's team dropdown listed every team regardless of
   branch scope, and the Sales/Support saved views set a team without its branch, both capable of
   producing an "impossible combination" the spec explicitly warns against (§10). Fixed: team
   options now cascade from `branchId`, and the saved views set branch + team together.
4. **Widget state fidelity:** partial-error originally faked Campaigns/Trends as merely *empty*
   rather than *errored*. Replaced with a real `forceState="error"` path so Partial Dashboard Error
   now demonstrates three distinct widget failure modes at once (Campaigns/Trends = error,
   WhatsApp Health = partial/stale, Automation = disconnected) alongside normally-rendering widgets
   — directly proving "partial widget failure never blanks the whole Dashboard."

## Known blockers / assumptions
- Role→policy mapping (`role-widget-policy.ts`) is a documented prototype judgement call: Owner
  full; Manager same hierarchy minus payment amounts/usage warning/cross-branch; Agent a reduced
  personal-only page. See file comments for the exact rule per section.
- DASH-S09 Customise implements Hide/show + Reset + Save (persisted to localStorage per role) but
  not drag-to-reorder — reordering was judged disproportionate engineering for a prototype-level
  in-page edit mode; noted here rather than silently dropped.
- Guided Tour (DASH-S16) uses a fixed-position coach-mark card cycling through 4 steps rather than
  DOM-anchored spotlight highlighting of the literal Attention/Filters/Quick-Actions elements —
  true anchored highlighting would need per-element ref plumbing across many components for a
  first-login walkthrough of secondary value; the four steps still cover the required topics
  (Attention, filters/views, drill-down behaviour, quick actions).
- Calling and Inbox modules aren't built yet, so a few small Dashboard-local numeric fixtures
  (`callsDueToday`, `inboxSnapshot`) stand in for what those modules will eventually own natively.
  Campaign/Automation sample records in `dashboard.ts` are explicitly Dashboard-scoped, not the
  canonical fixture sets those modules will introduce in their own batches.

## Notes for the next Claude session
Dashboard is complete and should not be rebuilt. If asked to extend it, read this file and
`docs/figma/dashboard-capture-manifest.md` first, then treat any further work as a new,
explicitly-scoped change rather than a continuation of this batch sequence.
