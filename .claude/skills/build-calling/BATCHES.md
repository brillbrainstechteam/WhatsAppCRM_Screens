# Calling Module — Autonomous Build Batches

## Batch 0 — Foundation + domain + route manifest
- inspect app and existing shared components
- define CallTask / CallAttempt
- define capability resolver
- define priority helper
- create deterministic fixtures
- create route manifest
- baseline build/typecheck
- update status

## Batch 1 — Call Desk + simplified Queue
Build:
- CALL-S01
- CALL-S02
- saved queue views
- simplified row/card
- search/filter/sort
- priority reasons
- role states
- loading/empty/no-result
- CALL-S11 Quick Preview drawer
- provider-disconnected banner

Wire:
- Start Calling
- Call
- WhatsApp
- View Contact
- Reassign
- Reschedule
- Log Outcome
- Call Lists
- Analytics

Build/typecheck/update status.

## Batch 2 — Call Workspace + Outcome + Follow-Up
Build:
- CALL-S03
- manual call mode
- provider call states
- provider failure fallback
- CRM talking points
- AI unavailable fallback
- CALL-S04 progressive Outcome drawer
- CALL-S05 Follow-Up drawer
- duplicate follow-up state
- CALL-S13 inline next action

Wire:
- Contacts Customer 360
- Inbox handoff
- Next Call / Queue return

Build/typecheck/update status.

## Batch 3 — History + Call Record + cross-module context
Build:
- CALL-S06
- filters/search
- CALL-S07 drawer
- attempt/task metadata
- recording unavailable/deferred state
- CALL-S12 Inbox handoff behavior
- invalid number → Contacts handoff
- context-preserving return routes

Build/typecheck/update status.

## Batch 4 — Call Lists + Wizard + Bulk Assignment
Build:
- CALL-S08
- CALL-S09
- CALL-W01
- CALL-W02
- CALL-W03
- CALL-S10
- audience conflicts
- duplicate active-task warnings
- Contact Owner vs Call Assignee
- equal distribution preview
- pause/resume list
- close-list pending-work modal

Build/typecheck/update status.

## Batch 5 — Analytics + permissions + scope + provider capability states
Build:
- CALL-S14
- simple top metrics
- secondary dimensions
- role/scope variants
- permissions hide/disable behavior
- optional provider usage available/unavailable state
- no real cost calculation
- multi-tenant/branch/team states
- callback Phase-2 queue placeholder

Build/typecheck/update status.

## Batch 6 — Final source audit + Figma capture manifest
Audit:
- core screen coverage
- utilities
- manual/provider paths
- progressive outcome form
- follow-up duplicate behavior
- task vs attempt
- owner vs assignee
- queue simplification
- list workflow
- analytics
- cross-module transitions
- deferred Phase 2/advanced/settings
- no orphan CTAs
- no unnecessary standalone pages

Run typecheck/build/lint.
Representative visual verification.
Fix reasonable core FAIL.

Create:
`docs/figma/calling-capture-manifest.md`

Mark COMPLETE only after audit passes.
