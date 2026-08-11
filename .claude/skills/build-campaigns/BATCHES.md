# Campaigns Module — Autonomous Build Batches

Execute every incomplete batch sequentially.

## Batch 0 — Inspect foundation + domain + route manifest

- Read CLAUDE.md and existing modules.
- Inspect Campaign placeholder/routes.
- Inspect shared Template Picker, Contacts selectors and Inbox routes.
- Create Campaign domain types and deterministic fixtures.
- Create status model + `isArchived`.
- Create audience calculation helper.
- Create capability resolver.
- Create route/state manifest.
- Create representative campaign fixtures:
  - draft
  - scheduled
  - live
  - paused
  - completed
  - cancelled
  - archived-completed
  - interrupted
  - partial-processing
  - multi-number
  - campaign with measurable clicks
  - campaign with unavailable clicks/conversions
  - failed-recipient campaign
- Build/typecheck.
- Update status.

## Batch 1 — CAM-S01 + CAM-S02 shell

Build:
- Campaign list/overview
- counters
- search
- status views
- filters/sort
- WhatsApp-number filter
- list actions
- Campaign Detail shared architecture
- Overview / Recipients / Analytics / Spend / Activity tabs
- contextual action sets by lifecycle
- loading/empty/error/permission states

Wire:
- Create
- Open
- Duplicate
- Archive
- Compare
- Resume Draft

Build/typecheck and update status.

## Batch 2 — Builder Setup + Template + Draft behavior

Build:
- CAM-S03 Setup
- CAM-S04 Template
- one-time/follow-up type
- Phase-2 type placeholders
- sender selection and permissions
- approved templates only
- Template preview
- no-template state
- Create/View Template cross-module handoff
- Save Draft
- resume last step
- unsaved-exit modal
- invalidated-template resume state
- disconnected-sender resume state

Build/typecheck and update status.

## Batch 3 — Audience + Upload Wizard

Build:
- CAM-S05
- Includes
- Exclusions
- multiple source combinations
- authoritative audience breakdown
- all authorised database semantics
- selected Contacts / segments / filters / result audience
- Add Contact handoff
- Save Audience → Contacts Segment
- CAM-W01–W04
- Excel/CSV guidance
- field mapping
- validation
- partial success
- temporary vs Save to Contacts behavior
- zero eligible / partial excluded states

Build/typecheck and update status.

## Batch 4 — Personalisation + Review + Send/Schedule

Build:
- CAM-S06
- variable mappings
- fallbacks
- sample-recipient navigation
- DR04 preview
- missing/invalid data
- recalculate audience

Build:
- CAM-S07
- message/sender/audience/timing/cost/checklist/warnings
- hard blockers vs warnings
- deep-link fixes
- cost unavailable state
- M01 Send confirmation
- M02 Schedule confirmation
- final validation rerun
- success/failure deterministic states

Build/typecheck and update status.

## Batch 5 — Scheduled + Live + recipient results

Build Campaign Detail lifecycle:
- scheduled
- edit/reschedule
- DR03
- cancel M03
- execution-started restriction
- live progress
- paused
- M04 pause/resume if capability supports
- interrupted
- partial-processing

Recipients:
- result table
- filters/search
- failure reasons
- DR02
- Open Chat → Inbox
- M06 Export states

Build/typecheck and update status.

## Batch 6 — Analytics + Spend + retarget + retry + compare

Build:
- Analytics
- measured zero vs Not available
- Spend
- M07 result segment → Contacts
- Follow-up Campaign → new draft
- M08 Retry Failed
- Duplicate semantics
- M05 Archive
- CAM-S08 comparison
- comparison insufficient-data state

Build/typecheck and update status.

## Batch 7 — Roles, multi-tenant, cross-module wiring, Phase-2 placeholders

Build/verify:
- permission capability states
- branch/team scoped campaign visibility
- sender-number filtering
- cross-module return context
- Contacts handoffs
- Templates handoffs
- Inbox Open Chat
- Settings/WhatsApp handoff
- Settings/Integrations
- Catalogue/Orders conversion drilldown placeholder
- Journey campaign action/selector placeholder
- CAM-S09 recurrence placeholder
- CAM-S10 trigger placeholder
- CAM-S11 API placeholder
- conversion tracking not-configured state
- notification/deep-link context where represented

Build/typecheck and update status.

## Batch 8 — Final source audit + Figma capture manifest

Audit:
- CAM-S01–S08
- W01–W04
- DR01–DR04
- M01–M08
- Campaign Detail tabs/states
- builder Back/Save/Exit
- audience math
- scheduled snapshot / eligibility recheck
- duplicate prevention
- live interruption
- recipient outcomes
- analytics unavailable semantics
- retarget/result/retry
- compare/export
- permissions
- multi-tenant/number scope
- cross-module transitions
- Phase-2 deliberate deferrals
- unresolved product decisions not invented
- no orphan CTAs

Run configured build/typecheck/lint.
Perform representative visual verification.
Fix all reasonable core FAIL.

Create:
`docs/figma/campaigns-capture-manifest.md`

Mark status COMPLETE only after audit passes.
