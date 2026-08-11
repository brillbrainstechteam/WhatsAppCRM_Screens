# Team & Access — Autonomous Build Batches

Execute every incomplete batch sequentially.

## Batch 0 — Foundation + domain + resolvers + routes

Inspect:
- root CLAUDE.md
- AppShell/routing
- Contacts owner model
- Inbox assignee/queue model
- Calling assignee model
- existing permission patterns
- Settings routes

Create:
- TeamMember/Team/Branch
- AccessGrant
- WorkloadSummary
- AssignmentRule
- TransferBatch
- AuditEvent
- effective-access resolver
- assignment-eligibility resolver
- deterministic fixtures
- route manifest

Build/typecheck/update status.

## Batch 1 — Overview + People + Member + Invite

Build:
- TEAM-S01
- TEAM-S02
- TEAM-S03
- normalized TEAM-S04 + TEAM-S19 invite/onboard flow
- status/filter states
- pending invite
- duplicate active
- reactivate inactive
- seat-limit handoff
- role/scope/number preview
- self/restricted profile state

Build/typecheck/update status.

## Batch 2 — Structure: Teams + Branches + Numbers

Build:
- Structure tabs
- TEAM-S05/S06 Teams/Team Workspace
- TEAM-S07/S08 Branches/Branch Detail
- TEAM-S09/S10 Number Access
- multi-branch conditional navigation
- single-branch simplified state
- disconnected-number state
- access mapping
- effective default sender trace
- Settings WhatsApp handoff

Build/typecheck/update status.

## Batch 3 — Work Distribution + Transfer

Build:
- normalized TEAM-S11 Workload
- TEAM-S12 Routing overview
- TEAM-S13 Queues
- TEAM-S14 Escalations
- TEAM-S15 transfer overlay
- availability change
- owner vs assignee
- capacity by work type
- no-eligible-assignee
- partial success
- Inbox/Calling/Contacts handoffs

Build/typecheck/update status.

## Batch 4 — Roles/Permissions + Assignment Rules

Build:
- TSET-S01 Roles
- TSET-S02 grouped Role Detail
- normalized TSET-S03 Role create wizard
- normalized TSET-S04 Data Protection tab
- permission impact preview
- last-owner/self-lockout/privilege-escalation states
- optional high-risk approval state

Build:
- TSET-S05 Assignment Rules
- ordered rule list
- create/edit wizard
- owner-first
- round-robin/named team
- eligibility/capacity
- fallback
- simulation trace
- conflict/no-fallback validation

Build/typecheck/update status.

## Batch 5 — Offboarding + Performance + Audit

Build:
- TEAM-S20 Exit wizard
- dependency inventory
- transfer mapping
- security safeguards
- last-owner blocker
- partial transfer result
- inactive member state

Build:
- TEAM-S16 Performance
- TEAM-S17 detail drawer
- unavailable metric state
- Reports/Inbox/Calling handoff

Build:
- TEAM-S21 Audit
- event detail
- masking
- export permission state

Build/typecheck/update status.

## Batch 6 — Roles/scope/edge states + cross-module + final audit

Verify:
- Owner/Admin/Manager/Lead/Member/Restricted
- tenant isolation
- branch scope
- number scope
- role/action/record/field distinctions
- loading/empty/filter-empty
- permission denied
- integration disconnected
- partial success
- stale concurrent change
- capacity exceeded
- no eligible assignee
- inactive member
- data latency
- context-preserving Back/return

Phase 2 labelled:
- targets
- shifts
- escalation automation
- AI recommendations
- HR sync
- advanced quality review

Audit all source coverage.
Run build/typecheck/lint.
Visual verification.
Fix reasonable core FAIL.

Create:
`docs/figma/team-access-capture-manifest.md`

Mark COMPLETE only after audit passes.
