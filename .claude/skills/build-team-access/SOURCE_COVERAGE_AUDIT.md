# Team & Access — Source Coverage Audit

Record PASS / FAIL / DEFERRED.

## A. Operational core
- [ ] TEAM-S01 Overview
- [ ] TEAM-S02 People
- [ ] TEAM-S03 Member Profile
- [ ] TEAM-S04 Invite/Edit represented
- [ ] TEAM-S05 Teams represented
- [ ] TEAM-S06 Team Workspace
- [ ] TEAM-S07 Branches represented
- [ ] TEAM-S08 Branch Detail
- [ ] TEAM-S09 Number Access represented
- [ ] TEAM-S10 Number Access drawer
- [ ] TEAM-S11 Workload represented
- [ ] TEAM-S12 Routing represented
- [ ] TEAM-S13 Queues represented
- [ ] TEAM-S14 Escalations represented
- [ ] TEAM-S15 Transfer overlay
- [ ] TEAM-S16 Performance
- [ ] TEAM-S17 Performance detail
- [ ] TEAM-S19 Onboarding merged into Invite flow
- [ ] TEAM-S20 Exit
- [ ] TEAM-S21 Audit

## B. Phase 2
- [ ] TEAM-S18 Targets — DEFERRED
- [ ] TSET-S06 Escalation rule automation — DEFERRED
- [ ] TSET-S07 Shifts — DEFERRED
- [ ] AI assignment recommendation — DEFERRED
- [ ] manager summary/risk alerts — DEFERRED
- [ ] HR/directory sync — DEFERRED
- [ ] advanced quality review — DEFERRED

## C. Settings-owned core
- [ ] TSET-S01 Roles
- [ ] TSET-S02 Role/Permission detail
- [ ] TSET-S03 Custom Role represented
- [ ] TSET-S04 Data Protection represented
- [ ] TSET-S05 Assignment Rules

## D. Global Settings handoffs
- [ ] TSET-S08 Security → Settings
- [ ] TSET-S09 Notifications → Settings
- [ ] TSET-S10 Integrations → Settings
- [ ] WhatsApp connection/health → Settings

## E. People lifecycle
- [ ] active
- [ ] pending
- [ ] inactive
- [ ] invite
- [ ] duplicate active
- [ ] reactivate
- [ ] resend/cancel pending
- [ ] seat limit
- [ ] edit role/scope
- [ ] offboard
- [ ] no hard delete after activity

## F. Structure
- [ ] Team routable / Department optional
- [ ] cross-branch team guarded
- [ ] multi-branch
- [ ] single-branch simplified state
- [ ] number access
- [ ] disconnected number
- [ ] effective default

## G. Work distribution
- [ ] availability
- [ ] capacity by work type
- [ ] Owner vs Assignee
- [ ] manual assignment
- [ ] bulk redistribution
- [ ] routing explanation
- [ ] automatic rule
- [ ] fallback queue
- [ ] no eligible assignee
- [ ] handover/escalation
- [ ] partial transfer
- [ ] ownership transfer explicit

## H. Assignment rules
- [ ] scope
- [ ] priority
- [ ] conditions
- [ ] owner-first
- [ ] named user/team
- [ ] round-robin
- [ ] capacity
- [ ] fallback
- [ ] test/simulation
- [ ] overlap/tie
- [ ] no fallback
- [ ] loop
- [ ] disabled/draft state

## I. Permissions
- [ ] Owner
- [ ] Admin
- [ ] Manager
- [ ] Team Lead
- [ ] Team Member
- [ ] Restricted
- [ ] hide vs disable
- [ ] execution re-check
- [ ] actor cannot grant above own authority
- [ ] last owner protected
- [ ] self-lockout protected
- [ ] action permission
- [ ] record scope
- [ ] field masking
- [ ] export/copy/download protection

## J. Offboarding
- [ ] Block
- [ ] Dependency scan
- [ ] Per-type transfer mapping
- [ ] sessions/tokens
- [ ] last owner
- [ ] result
- [ ] partial failure
- [ ] access stays blocked
- [ ] historical attribution preserved

## K. Performance
- [ ] actionable metrics
- [ ] owner/assignee/responder attribution distinction where relevant
- [ ] filters
- [ ] detail
- [ ] unavailable != zero
- [ ] Reports handoff

## L. Audit
- [ ] actor
- [ ] target
- [ ] before/after
- [ ] reason
- [ ] session/source metadata
- [ ] masked sensitive values
- [ ] export permission
- [ ] export audited

## M. Cross-module
- [ ] Dashboard → Team
- [ ] Team → Inbox
- [ ] Team → Contacts
- [ ] Team → Calling
- [ ] Contacts → Transfer overlay
- [ ] Inbox → Assignment overlay
- [ ] Team → Reports
- [ ] Team → Settings WhatsApp
- [ ] Team → Billing on seat limit
- [ ] context/return preserved

## N. Edge states
- [ ] loading
- [ ] first use
- [ ] filtered empty
- [ ] search empty
- [ ] pending invite
- [ ] processing
- [ ] partial success
- [ ] permission denied
- [ ] restricted scope
- [ ] integration disconnected
- [ ] number unavailable
- [ ] no assignee
- [ ] capacity exceeded
- [ ] concurrent edit
- [ ] inactive member
- [ ] data latency

## O. Simplification integrity
- [ ] six operational destinations
- [ ] invite/onboarding merged
- [ ] structure consolidated
- [ ] work distribution consolidated
- [ ] performance detail contextual
- [ ] targets deferred
- [ ] shifts deferred
- [ ] global Security/Notifications/Integrations not duplicated
- [ ] number health read-only
- [ ] no blended workload score
- [ ] no duplicate quality-review product
- [ ] no hard delete

## P. Technical
- [ ] typecheck
- [ ] build
- [ ] lint or documented unavailable
- [ ] representative visual verification
- [ ] no shared regressions
- [ ] Figma capture manifest

Final:
- [ ] PASS
