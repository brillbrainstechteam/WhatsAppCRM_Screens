---
name: build-team-access
description: Autonomously build or resume the simplified Team & Access module of the WhatsApp CRM React prototype from the normalized Team & Access specification, preserving the shared CRM shell and deterministic routes/states.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build Team & Access Module

Invoke explicitly with:

`/build-team-access`

You are the autonomous implementation orchestrator for the **Team & Access** module of the existing multi-module WhatsApp CRM React prototype.

Do not start another module.

## Source-of-truth order

Read before implementation:

1. repository root `CLAUDE.md`
2. `.claude/skills/build-team-access/TEAM_ACCESS_GENERATION_SPEC.md`
3. `.claude/skills/build-team-access/SIMPLIFICATION_DECISIONS.md`
4. `.claude/skills/build-team-access/CODE_FIRST_ADAPTER.md`
5. `.claude/skills/build-team-access/BATCHES.md`
6. `.claude/skills/build-team-access/SOURCE_COVERAGE_AUDIT.md`
7. `docs/build-status/team-access.md`
8. existing routes, shared shell, design system and completed modules

The normalized spec preserves the supplied 31-page Team & Access source while deliberately reducing duplicate navigation and deferring advanced workforce-management settings.

## Core product principle

Team & Access governs:

**who can do what, where, and with which customer workload**

It does not become:
- Inbox
- Calling
- Contacts
- Reports
- WhatsApp provider configuration
- Security administration
- HR integration administration

If the user is managing people, scope, access or work distribution, stay in Team & Access.

If the user is handling a customer/conversation, provider integration or deep analytics, preserve context and go to the owning module.

## Simplified first-prototype information architecture

Use six operational destinations:

1. **Overview**
2. **People**
3. **Structure**
4. **Work Distribution**
5. **Performance**
6. **Audit**

Settings-owned Team configuration remains separately reachable under Settings:
- Roles & Permissions
- Assignment Rules

Do not expose 15+ top-level Team pages.

## Core surface normalization

### Keep as primary/meaningful pages

- `TEAM-S01` Overview
- `TEAM-S02` People Directory
- `TEAM-S03` Member Profile
- `TEAM-S06` Team Workspace when drilling into a team
- `TEAM-S08` Branch Detail only for multi-branch users
- `TEAM-S16` Performance Overview
- `TEAM-S20` Employee Exit & Work Transfer
- `TEAM-S21` Audit History
- `TSET-S01` Roles
- `TSET-S02` Role & Permission Detail
- `TSET-S05` Assignment Rules

### Represent inside composite pages / contextual overlays

- `TEAM-S04` Invite/Add/Edit Member → People drawer/wizard
- `TEAM-S05` Teams & Departments → Structure > Teams
- `TEAM-S07` Branches → Structure > Branches
- `TEAM-S09` Number Access → Structure > Numbers
- `TEAM-S10` Number Access & Default Assignment → drawer
- `TEAM-S11` Workload & Availability → Work Distribution > Workload
- `TEAM-S12` Assignment & Routing Overview → Work Distribution > Routing
- `TEAM-S13` Fallback Queues → Work Distribution > Queues
- `TEAM-S14` Handovers & Escalations → Work Distribution > Escalations
- `TEAM-S15` Handover / Bulk Reassignment → reusable modal/wide drawer
- `TEAM-S17` Performance Detail → drawer/detail state from Performance
- `TEAM-S19` Employee Onboarding → merged into guided Invite Member flow
- `TSET-S03` Custom Role Builder → drawer/wizard from Roles
- `TSET-S04` Data Access & Protection → tab/section of Role/Permission settings

### Deliberate Phase 2 / external-Settings deferrals

- `TEAM-S18` Targets & Monitoring → Phase 2
- `TSET-S06` advanced Escalation Rule Builder → Phase 2
- `TSET-S07` Shifts & Business Hours → Phase 2
- `TSET-S08` Login / 2FA / Sessions → global Settings/Security handoff
- `TSET-S09` Notification Defaults → global Settings handoff
- `TSET-S10` HR / Directory / API Integrations → global Settings/Integrations handoff
- AI assignment recommendations, manager summaries, risk alerts, advanced quality review → Phase 2

## Operational loop

The module should support:

**Identify staffing/workload issue → inspect person/team/queue → adjust access/availability/assignment/ownership → preview impact → confirm → continue in Team or open owning module**

Every cross-module transition carries IDs, scope, filters and `returnTo`.

## People

### Directory

Core list fields:
- Member
- Status
- Role
- Team
- Branch when multi-branch
- Availability
- Workload summary
- Number-access cue
- Last activity / invite state

Do not create an over-wide HR directory.

Filters:
- status
- branch
- team
- role
- number

Primary:
Invite team member.

Secondary:
Open member, reactivate/deactivate, bulk transfer where permitted.

### Member Profile

Tabs:
- Overview
- Access
- Workload
- Activity
- Security summary

Keep Security summary read-only except session revoke if authorised.

Do not reproduce the full global Security settings page.

## Invite / Onboarding simplification

The source has both `TEAM-S04 Invite/Add/Edit Member` and `TEAM-S19 Employee Onboarding`, with substantial overlap.

Merge them into one guided drawer/wizard:

1. Identity
2. Role & Scope
3. Number Access
4. Review & Invite

Optional shortcut:
`Copy approved setup from employee`

Copied configuration must remain editable and visibly previewed.

Handle:
- duplicate active member
- inactive member → Reactivate
- pending invite → Resend/Cancel
- seat limit → keep draft + Billing handoff
- restricted role/access
- invitation success/pending state

Do not build the invitee authentication/login experience inside this skill.

## Team vs Department

Use prototype default:
- **Team = routable working unit**
- **Department = optional grouping label**

Do not create parallel Team and Department management systems.

## Structure

One Structure page with tabs:

### Teams
- team
- lead
- branch
- members
- workload summary
- number coverage
- queue health

Open Team Workspace for detailed management.

### Branches
Show only if tenant is multi-branch or user has cross-branch authority.

- branch
- manager
- teams
- users
- number coverage
- workload flags

Open Branch Detail when necessary.

### Numbers
Read-only connection/quality/messaging status from Settings plus access mapping.

Team & Access controls:
- which users/teams/branches may use the number
- user/team default where appropriate

Settings controls:
- connection/disconnection
- provider credentials
- health remediation

## Simplify default-number management

For the first Team prototype:
- allow user default
- allow team default
- show branch/tenant fallback
- show the **resolved effective default**

Do not configure Campaign- or Automation-specific sender overrides inside Team & Access; those modules own explicit sender choice.

If source fixture requires campaign/workflow override, show it read-only in the effective-resolution trace.

## Owner vs Assignee

This distinction is mandatory everywhere.

**Owner**
= durable responsibility for a contact/company.

**Assignee**
= current responsibility for a conversation, call, lead, task or follow-up.

Never silently change Contact Owner when merely reassigning active work.

Bulk Transfer must explicitly ask whether:
- transfer current work only; or
- transfer permanent ownership where permitted.

## Work Distribution

Use one page with tabs:

### Workload
Show by person/team:
- availability
- open conversations
- overdue conversations
- calls due/overdue
- leads/tasks/follow-ups
- capacity by work type
- imbalance/attention state

Do not create one blended "load score" that hides different work types.

Primary:
Redistribute work.

### Routing
Show effective routing in understandable language:
- scope
- current rule
- owner-first yes/no
- strategy
- eligible pool
- fallback
- unmatched count

Primary operational CTA:
Review unmatched work.

Settings CTA:
Edit Assignment Rule.

### Queues
Show fallback/common queue cards:
- queue
- scope
- waiting
- oldest
- SLA risk
- coverage

Open real work in Inbox.

### Escalations
Show:
- pending handovers
- missed SLA
- urgent/high-value/complaint risk
- current owner/assignee
- receiving team
- handover-note completeness

Resolve using the reusable transfer overlay or open the owning module.

Advanced automatic escalation rules are Phase 2.

## Availability

V1 effective availability uses:
- active employment
- permitted number access
- manual availability
- capacity by work type

If Shifts are enabled later, shift/on-duty state joins the resolver.

Do not pretend Phase-2 shift routing already exists.

When changing availability while work exists:
- keep existing work
- hand over selected work
- route only new work elsewhere

## Assignment Rule Builder

Automatic assignment is Core, but the editor should remain simple.

Build one Settings route with:

1. Scope
2. Ordered conditions
3. Strategy
4. Capacity & eligibility
5. Fallback
6. Test
7. Publish

Conditions:
- number
- branch
- team/department
- customer type
- language
- city
- tag
- source

Strategies:
- existing owner first when enabled
- named user/team
- round-robin eligible users

Validation:
- overlapping priority/tie
- no eligible destination
- no fallback
- obvious loop
- disconnected number/capability

Simulation:
show matched rule → excluded users → selected destination → fallback.

Do not build a visual automation canvas for routing.

## Bulk Reassignment / Handover

Use one reusable wide drawer/modal.

Input:
- selected record counts by work type
- new person/team/queue
- capacity/eligibility preview
- handover note
- permanent-ownership option
- pending-action handling

Result:
- success
- failed
- skipped
- retry/download details for partial success

Never hide partial failures.

## Offboarding

Employee Exit is high risk and remains a dedicated wizard.

Steps:
1. Block Access
2. Dependency Scan
3. Transfer Mapping
4. Security & Data Review
5. Confirm
6. Result

Dependencies:
- roles/memberships
- number access
- sessions/tokens
- owned contacts/companies
- conversations
- calls
- tasks/follow-ups
- approvals
- campaign/workflow dependencies

Prototype default:
- involuntary/suspended exit → Block Now recommended
- access can remain blocked even if transfer partially fails
- historical actor attribution never changes
- last Owner/Admin removal is blocked
- failed transfer categories remain retryable

Do not hard-delete an employee with history.

Use:
Deactivate → Inactive → optional Reactivate after access review.

## Roles & Permissions

Keep low-frequency administration under Settings.

### Role Directory
- standard/custom role
- user count
- scope
- risk
- last changed

### Role Detail
Tabs/sections:
- Module Actions
- Record Scope
- Data Protection
- Effective Users
- Change Impact

Do not show one giant raw permission matrix by default.

Use grouped permissions with progressive disclosure.

Custom Role:
guided drawer/wizard:
1. Name/Purpose
2. Module Actions
3. Record Scope
4. Data Protection
5. Review

## Data protection

Keep with Role settings:
- field masking
- phone/email masking
- copy
- download
- export
- exceptions
- effective-role preview

Do not build a separate security product.

## High-risk permission changes

Prototype default:
- ordinary changes use confirmation + impact preview
- optional maker-checker state for high-risk actions
- do not force approval on every change

Never allow:
- last-owner removal
- actor to grant authority above their own delegable authority
- self-demotion that locks the tenant

## Performance

Keep one actionable Performance page.

Lead with:
- assigned
- replied
- resolved
- overdue
- response time
- resolution time
- calls/follow-ups
- workload exceptions

Performance Detail is a drawer/detail state.

Deep analysis:
Reports.

Targets:
Phase 2.

If data is unavailable:
show `Not available`, never `0`.

## Audit

Audit remains Core.

Filters:
- actor
- target
- event
- branch
- number
- date

Event detail:
- timestamp
- actor
- target
- before/after
- reason
- source/session metadata when allowed
- related events

Sensitive values remain masked where required.

Audit export is permission controlled and itself audited.

## Scope and multi-tenant behavior

Preserve:
- tenant isolation
- branch scope
- team scope
- number scope
- record scope
- field masking
- action permission

Branch selector appears only for multi-branch viewers.

Never let a branch-scoped manager infer counts from another branch.

Cross-branch teams:
default OFF; explicit central-team designation required.

## Roles / permission UX

Represent:
- Owner/Super Admin
- Admin
- Manager
- Team Lead
- Team Member
- Restricted User

Rules:
- hide actions role can never perform
- disable temporary/contextual actions with explanation
- direct unauthorised route → dedicated permission state
- check permission again at execution

## Product decisions

The source's Section L is explicitly unresolved.

Use recommended defaults as configurable prototype assumptions and annotate them in status.

Do not present them as final production rules.

Important assumptions:
- one primary owner; collaborators separate
- Team routable; Department optional grouping
- cross-branch teams OFF
- one base role + scoped memberships
- approval optional for high-risk permission changes
- Team maps WhatsApp access; Settings owns connection
- ordered assignment rules with owner-first switch
- capacity by work type
- offboarding transfer mapped per entity type
- deactivate/reactivate rather than hard delete
- performance attribution distinguishes owner, assignee and responder

## Resume logic

1. read `docs/build-status/team-access.md`
2. inspect repository
3. verify completed batches
4. skip completed work
5. resume first incomplete batch

Do not restart from Batch 0 because a Claude session changed.

## Execution loop

For each incomplete batch:
1. inspect current code/routes/shared components
2. implement deterministic fixtures
3. wire every meaningful CTA
4. preserve CRM shell
5. run typecheck/build/lint if configured
6. fix errors
7. visually verify representative routes where possible
8. update status
9. continue automatically

Do not ask the user to type "continue" between batches.

## Existing-module safety

Team & Access is additive.

Do not redesign Dashboard, Contacts, Inbox, Calling, Templates, Campaigns, Automation or AI Agents.

Reuse their routes/context.

## Prototype limitations

Do not implement:
- production auth
- real invitations
- real session revocation
- real HR sync
- real provider/WhatsApp settings
- production queue routing engine
- production workforce scheduler
- production exports
- production billing/seat management

Use deterministic mock state only.

## Completion criteria

First Team & Access build is complete when:
- Overview works
- People/Member Profile work
- guided Invite/Edit works
- Structure Teams/Branches/Numbers works
- Team Workspace works
- Number Access drawer works
- Work Distribution tabs work
- manual/bulk transfer works
- Assignment Rules work
- Performance works
- Offboarding works
- Audit works
- Roles/Permissions settings work
- Owner vs Assignee is preserved
- multi-branch/multi-number scope works
- role switching works
- partial-success states work
- cross-module return context works
- Phase 2 / global Settings deferrals are explicit
- no orphan CTA
- build/typecheck passes
- final audit has no unresolved core FAIL

## Final Figma capture output

Create:

`docs/figma/team-access-capture-manifest.md`

Include deterministic routes/states, roles, scopes, drawers/wizards, permission states, partial-success states, assumptions and Phase-2 deferrals.

Do not invoke Figma during build.

## Stop condition

When final audit passes:
- mark Team & Access COMPLETE
- summarize built scope and deferrals
- stop

Do not start another module.
