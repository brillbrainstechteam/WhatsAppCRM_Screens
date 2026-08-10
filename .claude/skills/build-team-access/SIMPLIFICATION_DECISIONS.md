# Team & Access — Simplification Decisions

This file records deliberate simplifications made after reviewing the full 31-page Team & Access specification.

## 1. Reduced operational navigation from many pages to six destinations

Source sitemap contains separate pages for Teams, Branches, Numbers, Workload, Routing, Queues, Escalations, Performance, Targets and Audit.

V1:
- Overview
- People
- Structure
- Work Distribution
- Performance
- Audit

Reason:
Most of those are alternate views of the same management object, not separate mental models.

## 2. Merged TEAM-S04 Invite/Edit and TEAM-S19 Employee Onboarding

Both collect identity, role, scope, teams and number access.

V1:
one guided Invite/Edit Member flow.

Reason:
Avoid two overlapping employee-creation journeys.

Invite acceptance/login remains outside this skill.

## 3. Combined Teams, Branches and Number Access under Structure

Tabs:
- Teams
- Branches
- Numbers

Team and Branch may still have detail routes when substantive review is needed.

Reason:
They all answer "how is the organisation structured and what resources does it cover?"

## 4. Combined Workload, Routing, Queues and Escalations under Work Distribution

Tabs:
- Workload
- Routing
- Queues
- Escalations

Reason:
These are different views of the same operational distribution problem.

## 5. Performance Detail becomes a drawer/detail state

No separate primary performance-detail destination.

Deep analytics still goes to Reports.

## 6. Targets are deferred to Phase 2

The source itself flags Targets as Phase 2 and notes metric-source reliability is unresolved.

Do not build target administration in V1.

## 7. Advanced escalation-rule automation is deferred

Manual escalation/handover resolution stays Core.

Automatic SLA/urgency/value rule administration moves to Phase 2.

Reason:
Operational resolution is needed before a configurable escalation engine.

## 8. Shifts & Business Hours are deferred to Phase 2

The source explicitly phases shift routing/next-shift handover later.

V1 availability therefore uses:
- active employment
- number access
- manual availability
- capacity by work type

## 9. Role screens reduced

Source has:
- Role Directory
- Role Matrix
- Custom Role Builder
- separate Data Access page

V1:
- Role Directory
- Role Detail with grouped permissions/data protection
- Custom Role drawer/wizard

Reason:
One giant permission matrix plus separate security pages is unnecessarily intimidating.

## 10. Security, Notifications and HR/API Integration are not built inside Team skill

TSET-S08/S09/S10 deep-link to global Settings.

Reason:
The source explicitly identifies them as low-frequency global configuration.

## 11. WhatsApp number health is read-only in Team

Team can map number access.

Connection/provider/quality remediation stays Settings.

Reason:
Matches the source boundary and avoids duplicate WhatsApp administration.

## 12. Simplified default-number configuration

V1 Team can configure user/team default and show branch/tenant fallback.

Campaign/Automation explicit sender choices stay in their owning modules.

The resolved effective sender may show those external overrides read-only.

Reason:
Avoid Team becoming the configuration surface for other modules' sender decisions.

## 13. No blended workload score

Source says capacity for conversations, leads and calls may differ.

V1 displays work types separately.

Reason:
One number would create false comparability and hide actual overload source.

## 14. Departments are optional grouping, not a second routing hierarchy

Team is the routable working unit.

Reason:
This follows the source's recommended default and reduces hierarchy confusion.

## 15. Deactivate instead of hard delete

Once a member has activity:
Deactivate / Reactivate.

Do not hard-delete history.

Reason:
Preserves auditability and attribution.

## 16. Cross-branch teams off by default

Only explicit central-team fixture can cross branches.

Reason:
Prevents accidental scope leakage.

## 17. High-risk approval remains optional

Ordinary role/access changes:
impact preview + confirmation.

High-risk:
optional maker-checker state.

Reason:
Do not burden small teams with an approval workflow on every edit.

## 18. Quality review stays in Inbox

Team may show counts/eligibility and permissions.

Do not create a duplicate conversation-quality review product.

## 19. Quick-reply content stays in Inbox/Templates

Team controls permission to use/manage it.

Reason:
Avoid duplicate content administration.

## 20. AI workforce recommendations remain Phase 2 and recommendation-only

No automatic AI reassignment in V1.

## What remains fully protected

The simplification does NOT remove:
- people/invites
- teams/branches
- roles/access
- number access
- workload
- manual assignment
- automatic assignment
- fallback queues
- handover
- owner vs assignee
- offboarding
- audit
- performance snapshot
- multi-branch/multi-number scope
- masking/export controls
- partial-success handling
