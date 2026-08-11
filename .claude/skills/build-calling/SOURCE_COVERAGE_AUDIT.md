# Calling Module — Source Coverage Audit

## A. Core pages
- [x] CALL-S01 Call Desk
- [x] CALL-S02 Call Queue
- [x] CALL-S03 Call Workspace
- [x] CALL-S06 History
- [x] CALL-S08 Call Lists
- [x] CALL-S09 Call List Detail
- [x] CALL-S14 Analytics

## B. Core contextual surfaces
- [x] CALL-S04 Outcome drawer
- [x] CALL-S05 Follow-Up drawer
- [x] CALL-S07 Record drawer
- [x] CALL-S10 Bulk Assignment
- [x] CALL-S11 Quick Preview drawer
- [x] CALL-S12 Inbox handoff
- [x] CALL-S13 inline next action

## C. Wizard
- [x] CALL-W01 Audience
- [x] CALL-W02 Assignment
- [x] CALL-W03 Review

## D. Intentional simplifications
- [x] Call Desk has reduced cards
- [x] New Leads/High Value/Event are Queue views
- [x] Queue does not expose all source fields as columns
- [x] Outcome uses progressive disclosure
- [x] Follow-Up uses minimal default fields
- [x] Analytics prioritizes operational metrics
- [x] No standalone utility pages for S11/S12/S13

## E. Deferred/provider-dependent
- [x] CALL-S15 Cost & Usage — DEFERRED/OPTIONAL STATE
- [x] CALL-S16 Incoming — DEFERRED
- [x] CALL-S17 Unknown caller — DEFERRED
- [x] CALL-S18 Callback automation — DEFERRED
- [x] CALL-S19 Recording/Transcript — DEFERRED
- [x] CALL-S20 AI Receptionist — DEFERRED
- [x] CALL-CFG-S01 — DEFERRED to Settings
- [x] CALL-CFG-W01 — DEFERRED to Settings
- [x] CALL-CFG-S02 — DEFERRED to Settings
- [x] CALL-CFG-S03 — DEFERRED to Settings
- [x] CALL-CFG-S04 — DEFERRED to Settings
- [x] CALL-CFG-S05 — DEFERRED to Settings

## F. Core workflow
- [x] Calling → Desk → Queue → Workspace
- [x] call/manual call
- [x] outcome
- [x] follow-up conditional
- [x] WhatsApp conditional
- [x] next call / queue

## G. Queue
- [x] My Calls
- [x] Today
- [x] Follow-Ups
- [x] Overdue
- [x] New Leads
- [x] High Value
- [x] Event/Festival
- [x] Unassigned
- [x] priority reason visible
- [x] search/filter/sort
- [x] bulk assignment/list add

## H. Call Workspace
- [x] customer context
- [x] why calling
- [x] recent interaction
- [x] requirements/objections
- [x] talking points
- [x] manual call
- [x] provider mode
- [x] provider failure fallback
- [x] AI fallback
- [x] Contacts handoff
- [x] Inbox handoff

## I. Outcome/follow-up
- [x] connection status
- [x] disposition
- [x] next action
- [x] optional notes/requirements/objections
- [x] follow-up date/time conditional
- [x] lifecycle update permission
- [x] duplicate future-task detection
- [x] reschedule existing
- [x] privileged parallel task with reason
- [x] outcome/history update

## J. Domain correctness
- [x] Call Task separate from Call Attempt
- [x] connection separate from disposition
- [x] Contact Owner separate from Call Assignee
- [x] list membership separate from active task duplicate rule
- [x] list completion semantics
- [x] provider cost source of truth

## K. Lists
- [x] active/paused/completed/closed
- [x] create list
- [x] audience validation
- [x] assignment strategy
- [x] review
- [x] list detail progress
- [x] pause/resume
- [x] close pending-work behavior

## L. Analytics
- [x] attempted
- [x] connected
- [x] completed
- [x] connection rate
- [x] follow-ups
- [x] interested
- [x] converted where available
- [x] secondary duration/breakdowns
- [x] export permission
- [x] Reports handoff

## M. Roles/scope
- [x] owner
- [x] manager
- [x] agent
- [x] tenant isolation
- [x] branch/team scope
- [x] hide vs disable

Note: the shared workspace domain model (`src/mock-data/types.ts` `RoleKey`) defines
exactly three roles — `owner`, `manager`, `agent` — across every module, not the raw
spec's admin/lead/restricted. Calling's capability table (`domain/capabilities.ts`)
maps onto these three; "restricted" is represented as a role simply lacking a
capability (hidden action) or `PermissionRestricted` state (Analytics), not a
fourth role. Per CLAUDE.md's source-of-truth order, the shared domain model
overrides the raw spec's role list.

## N. Cross-module
- [x] Contacts → Schedule Call
- [x] Contacts Segment → Create List
- [x] Calling → Contacts
- [x] Calling → Inbox
- [ ] Campaigns → Calling — DEFERRED: CampaignsPage is still `ModulePlaceholder`; no
      audience/calling-list concept exists there yet for Calling to receive a handoff
      from. Nothing for Calling to build until the Campaigns batch exists.
- [x] Calling → Team & Access — Analytics "Manage team access" (`calling.view_team`), lands on placeholder
- [x] Calling → Settings — Call Desk "Configure provider" (`calling.configure_provider`), lands on placeholder
- [x] Calling → Reports — Analytics "Open in Reports", lands on placeholder

## O. Technical
- [x] typecheck
- [x] build
- [x] lint or documented unavailable
- [x] representative visual verification
- [x] no shared regressions
- [x] capture manifest

Final:
- [x] PASS
