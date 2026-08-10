# Calling Module — Source Coverage Audit

## A. Core pages
- [ ] CALL-S01 Call Desk
- [ ] CALL-S02 Call Queue
- [ ] CALL-S03 Call Workspace
- [ ] CALL-S06 History
- [ ] CALL-S08 Call Lists
- [ ] CALL-S09 Call List Detail
- [ ] CALL-S14 Analytics

## B. Core contextual surfaces
- [ ] CALL-S04 Outcome drawer
- [ ] CALL-S05 Follow-Up drawer
- [ ] CALL-S07 Record drawer
- [ ] CALL-S10 Bulk Assignment
- [ ] CALL-S11 Quick Preview drawer
- [ ] CALL-S12 Inbox handoff
- [ ] CALL-S13 inline next action

## C. Wizard
- [ ] CALL-W01 Audience
- [ ] CALL-W02 Assignment
- [ ] CALL-W03 Review

## D. Intentional simplifications
- [ ] Call Desk has reduced cards
- [ ] New Leads/High Value/Event are Queue views
- [ ] Queue does not expose all source fields as columns
- [ ] Outcome uses progressive disclosure
- [ ] Follow-Up uses minimal default fields
- [ ] Analytics prioritizes operational metrics
- [ ] No standalone utility pages for S11/S12/S13

## E. Deferred/provider-dependent
- [ ] CALL-S15 Cost & Usage — DEFERRED/OPTIONAL STATE
- [ ] CALL-S16 Incoming — DEFERRED
- [ ] CALL-S17 Unknown caller — DEFERRED
- [ ] CALL-S18 Callback automation — DEFERRED
- [ ] CALL-S19 Recording/Transcript — DEFERRED
- [ ] CALL-S20 AI Receptionist — DEFERRED
- [ ] CALL-CFG-S01 — DEFERRED to Settings
- [ ] CALL-CFG-W01 — DEFERRED to Settings
- [ ] CALL-CFG-S02 — DEFERRED to Settings
- [ ] CALL-CFG-S03 — DEFERRED to Settings
- [ ] CALL-CFG-S04 — DEFERRED to Settings
- [ ] CALL-CFG-S05 — DEFERRED to Settings

## F. Core workflow
- [ ] Calling → Desk → Queue → Workspace
- [ ] call/manual call
- [ ] outcome
- [ ] follow-up conditional
- [ ] WhatsApp conditional
- [ ] next call / queue

## G. Queue
- [ ] My Calls
- [ ] Today
- [ ] Follow-Ups
- [ ] Overdue
- [ ] New Leads
- [ ] High Value
- [ ] Event/Festival
- [ ] Unassigned
- [ ] priority reason visible
- [ ] search/filter/sort
- [ ] bulk assignment/list add

## H. Call Workspace
- [ ] customer context
- [ ] why calling
- [ ] recent interaction
- [ ] requirements/objections
- [ ] talking points
- [ ] manual call
- [ ] provider mode
- [ ] provider failure fallback
- [ ] AI fallback
- [ ] Contacts handoff
- [ ] Inbox handoff

## I. Outcome/follow-up
- [ ] connection status
- [ ] disposition
- [ ] next action
- [ ] optional notes/requirements/objections
- [ ] follow-up date/time conditional
- [ ] lifecycle update permission
- [ ] duplicate future-task detection
- [ ] reschedule existing
- [ ] privileged parallel task with reason
- [ ] outcome/history update

## J. Domain correctness
- [ ] Call Task separate from Call Attempt
- [ ] connection separate from disposition
- [ ] Contact Owner separate from Call Assignee
- [ ] list membership separate from active task duplicate rule
- [ ] list completion semantics
- [ ] provider cost source of truth

## K. Lists
- [ ] active/paused/completed/closed
- [ ] create list
- [ ] audience validation
- [ ] assignment strategy
- [ ] review
- [ ] list detail progress
- [ ] pause/resume
- [ ] close pending-work behavior

## L. Analytics
- [ ] attempted
- [ ] connected
- [ ] completed
- [ ] connection rate
- [ ] follow-ups
- [ ] interested
- [ ] converted where available
- [ ] secondary duration/breakdowns
- [ ] export permission
- [ ] Reports handoff

## M. Roles/scope
- [ ] owner
- [ ] admin
- [ ] manager
- [ ] lead
- [ ] agent
- [ ] restricted
- [ ] tenant isolation
- [ ] branch/team scope
- [ ] hide vs disable

## N. Cross-module
- [ ] Contacts → Schedule Call
- [ ] Contacts Segment → Create List
- [ ] Calling → Contacts
- [ ] Calling → Inbox
- [ ] Campaigns → Calling
- [ ] Calling → Team & Access
- [ ] Calling → Settings
- [ ] Calling → Reports

## O. Technical
- [ ] typecheck
- [ ] build
- [ ] lint or documented unavailable
- [ ] representative visual verification
- [ ] no shared regressions
- [ ] capture manifest

Final:
- [ ] PASS
