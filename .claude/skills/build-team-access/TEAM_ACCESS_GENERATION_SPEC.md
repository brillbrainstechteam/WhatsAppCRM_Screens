# Team & Access — Simplified Generation Specification

## 1. Product purpose

Team & Access is the CRM's operational governance layer.

It answers:
- Who is on the team?
- What can they access?
- Which team/branch/number do they belong to?
- Who owns the customer?
- Who is currently assigned the work?
- Where is workload becoming unsafe or unbalanced?
- How is work transferred without losing accountability?
- How is an employee safely onboarded or exited?

It should not become a general HR suite or a second analytics product.

## 2. Primary operational navigation

### TEAM-S01 — Overview
### TEAM-S02/S03 — People
### TEAM-S05–S10 normalized under Structure
### TEAM-S11–S15 normalized under Work Distribution
### TEAM-S16/S17 normalized under Performance
### TEAM-S21 — Audit

Low-frequency settings:
### TSET-S01–S04 normalized under Roles & Permissions
### TSET-S05 Assignment Rules

Phase 2:
- targets
- shifts
- escalation-rule automation
- AI recommendations
- HR sync
- manager intelligence

## 3. Overview — TEAM-S01

Purpose:
surface actionable staffing/access/work risks.

Keep summary focused:
- Active team members
- Pending invites
- Unassigned work
- Overloaded/unavailable people
- Number/access issue
- Exit/security attention

Secondary:
small performance snapshot.

Primary:
Review Workload.

Do not duplicate Dashboard or Reports.

## 4. People Directory — TEAM-S02

Search + filters:
- Active
- Pending
- Inactive
- branch
- team
- role
- number

Compact columns:
- Member
- Status
- Role
- Team
- Branch if relevant
- Availability
- Workload cue
- Access/number cue

Actions:
- Open
- Edit
- Reactivate
- Start Exit
- Resend/Cancel invite

Bulk:
- transfer selected work where appropriate
- export only if permission

## 5. Member Profile — TEAM-S03

Header:
- identity
- employment status
- primary role
- team/branch
- availability

Tabs:

### Overview
memberships, role, numbers, workload summary.

### Access
effective role/scope, number access, data masking summary.

### Workload
conversations, calls, tasks/follow-ups, owned customer count.

### Activity
assignment/access/member events.

### Security
session summary, 2FA policy read-only, revoke session if permitted.

Primary:
Edit Member.

High-risk:
Start Exit.

## 6. Invite/Edit/Onboard — TEAM-S04 + S19

Use one drawer/wizard:

### Step 1 Identity
- name
- email/mobile
- invitation channel

### Step 2 Role & Scope
- base role
- branch
- department optional
- team
- copy-from member

### Step 3 Number Access
- allowed numbers
- default user/team number
- effective access preview

### Step 4 Review
- access gained
- seat/license impact fixture
- 2FA requirement
- invite guidance

Outcomes:
- pending invitation
- duplicate active
- reactivate inactive
- resend/cancel pending
- seat-limit handoff

## 7. Structure

Route has tabs.

### Teams — source S05/S06
List:
- team
- lead
- branch
- members
- workload
- number coverage
- queue health

Team Workspace:
- Overview
- Members
- Numbers
- Workload
- Routing summary
- Activity

Targets tab is Phase 2.

### Branches — source S07/S08
Conditional for multi-branch.

List:
- branch
- manager
- teams
- users
- numbers
- workload attention

Branch Detail:
- Overview
- Managers
- Teams
- Numbers
- Access boundary
- Work health
- Activity

### Numbers — source S09/S10
Cards:
- number
- business label
- branch/purpose
- connection/quality/messaging state
- assigned teams/users
- effective default

Manage access drawer:
- branches
- teams
- users
- user/team default
- effective resolution
- impact when removing access

Connection/health remediation → Settings.

## 8. Work Distribution

One page.

### Workload — source S11
People/team table or board:
- availability
- conversations open/overdue
- calls
- leads/tasks
- follow-ups
- capacity by type
- attention reason

Actions:
- change availability/capacity
- redistribute
- open Inbox/Calling

### Routing — source S12
Show:
- scope
- rule name/status
- owner-first
- strategy
- eligible pool
- fallback
- unmatched work

Actions:
- Review unmatched
- Test rule
- Edit rule in Settings

### Queues — source S13
Cards:
- queue
- scope
- waiting
- oldest
- SLA
- members
- fallback

Open queue → Inbox.

### Escalations — source S14
Rows:
- issue
- customer
- reason
- SLA/risk
- current owner/assignee
- receiver
- notes state

Actions:
- Open conversation
- Accept handover
- Reassign
- Mark reviewed

## 9. Transfer overlay — TEAM-S15

Reusable from:
- Workload
- Queue
- Escalation
- Member
- Exit

Show grouped selected records:
- Conversations
- Contacts/Companies
- Calls
- Tasks/Follow-ups

Recipient:
- user
- team
- fallback queue

Explicit mode:
- Current Work Only
- Current Work + Permanent Ownership

Preflight:
- eligible
- excluded
- capacity impact
- branch/number mismatch
- locked/VIP/escalated records

Partial result retained.

## 10. Performance — TEAM-S16/S17

Top:
- Assigned
- Replied
- Resolved
- Overdue
- First response
- Resolution time
- Follow-up completion
- Calls/lead activity where available

Filters:
- date
- branch
- team
- number
- employee

Detail drawer:
- underlying work
- workload
- trends
- unavailable-data state
- handoff to Inbox/Calling/Reports

Targets:
Phase 2.

## 11. Exit — TEAM-S20

Step 1:
Block access now or scheduled.

Step 2:
Dependency inventory.

Step 3:
Transfer mapping by entity type.

Step 4:
Sessions/tokens/data safeguards.

Step 5:
Review irreversible impact.

Step 6:
Execute/result.

Result:
- completed
- failed
- manually required

Access remains blocked on partial transfer.

Inactive profile stays searchable.

## 12. Audit — TEAM-S21

Filters:
- actor
- target
- type
- branch
- number
- date

Events:
- member
- role/access
- number access
- assignment/ownership
- export
- security/session
- offboarding

Detail drawer:
- actor
- timestamp
- target
- before/after
- reason
- source/session
- related events

Export permission controlled.

## 13. Roles & Permissions — TSET-S01–S04

### Roles
Standard/custom roles.

### Role Detail
Group permissions:
- Modules & actions
- Record scope
- Data protection
- Effective users
- Impact

Use expandable groups, not giant matrix by default.

### Create Custom Role
Guided drawer:
- purpose
- actions
- record scope
- protection
- review

### Data protection
- sensitive fields
- phone/email masking
- copy/download/export
- exceptions

## 14. Assignment Rules — TSET-S05

List + create/edit wizard.

Rule:
- name
- scope
- priority
- conditions
- strategy
- availability/capacity
- fallback
- active period
- test
- publish

Simulation trace:
sample record → matched rule → excluded users → selected destination → fallback.

## 15. Phase 2

Defer:
- TEAM-S18 targets
- TSET-S06 automatic escalation-rule builder
- TSET-S07 shifts/business hours
- AI assignment recommendations
- risk alerts/daily manager summary
- advanced quality review
- HR/directory sync

Settings Security / Notifications / Integrations remain separate global Settings capabilities.

## 16. Important domain model

### TeamMember
- id
- tenantId
- identity
- employmentStatus
- inviteStatus
- baseRoleId
- branchIds
- departmentIds
- teamIds
- numberAccess
- availability
- capacityByWorkType

### Team
- id
- tenantId
- branchId
- departmentId?
- name
- leadId
- memberIds
- numberIds

### Branch
- id
- tenantId
- name
- managerIds
- numberIds

### AccessGrant
- subjectType user/team/branch
- subjectId
- numberId
- permissions
- defaultScope

### AssignmentRule
- id
- scope
- priority
- conditions
- strategy
- ownerFirst
- eligibility
- capacity
- fallbackQueueId
- status
- version

### WorkloadSummary
- subject
- availability
- conversations
- calls
- tasks
- leads
- followUps
- capacityByType

### TransferBatch
- source
- entity groups
- recipients by type
- ownershipMode
- note
- result counts

### AuditEvent
- actor
- target
- type
- before
- after
- reason
- scope
- timestamp

## 17. Critical terminology

Owner ≠ Assignee.

Team ≠ Department.

Number access ≠ number connection.

Role permission ≠ record scope ≠ field masking.

Deactivated member ≠ deleted history.

Unavailable metric ≠ zero.
