# Team & Access — Code-First Adapter

## 1. Canonical routes

### Overview
`/team`

States:
- `/team?state=loading`
- `/team?state=first-use`
- `/team?role=owner`
- `/team?role=manager`
- `/team?role=member`
- `/team?role=restricted`

### People
`/team/people`

Examples:
- `?view=active`
- `?view=pending`
- `?view=inactive`
- `?branch=branch_gurgaon`
- `?team=sales`
- `?state=no-results`
- `?state=permission-denied`
- `?drawer=invite&step=identity`
- `?drawer=invite&step=scope`
- `?drawer=invite&step=numbers`
- `?drawer=invite&step=review`
- `?drawer=invite&state=seat-limit`
- `?drawer=invite&state=duplicate-active`
- `?drawer=invite&state=pending-existing`

### Member Profile
`/team/people/:memberId`

Tabs:
- `?tab=overview`
- `?tab=access`
- `?tab=workload`
- `?tab=activity`
- `?tab=security`

States:
- `?state=inactive`
- `?state=restricted`
- `?drawer=edit`
- `?wizard=exit&step=block`
- `?wizard=exit&step=dependencies`
- `?wizard=exit&step=transfer`
- `?wizard=exit&step=safeguards`
- `?wizard=exit&step=review`
- `?wizard=exit&step=result`
- `?wizard=exit&step=result&state=partial`

### Structure
`/team/structure`

Tabs:
- `?view=teams`
- `?view=branches`
- `?view=numbers`

Team detail:
`/team/teams/:teamId`
- `?tab=overview`
- `?tab=members`
- `?tab=numbers`
- `?tab=workload`
- `?tab=routing`
- `?tab=activity`

Branch detail:
`/team/branches/:branchId`
- `?tab=overview`
- `?tab=teams`
- `?tab=numbers`
- `?tab=access`
- `?tab=work-health`
- `?tab=activity`

Number access:
- `/team/structure?view=numbers&drawer=access&numberId=wa_001`
- `&state=disconnected`
- `&state=impact-required`

### Work Distribution
`/team/work`

Tabs:
- `?view=workload`
- `?view=routing`
- `?view=queues`
- `?view=escalations`

Workload states:
- `?view=workload&state=overload`
- `?view=workload&drawer=availability&memberId=u_001`
- `?view=workload&modal=redistribute`
- `?view=workload&modal=redistribute&state=partial`

Routing:
- `?view=routing&state=unmatched`
- `?view=routing&drawer=test`
- `?view=routing&state=no-eligible-assignee`

Queues:
- `?view=queues&queue=unassigned`

Escalations:
- `?view=escalations&issue=esc_001`
- `?view=escalations&modal=transfer&issue=esc_001`

### Performance
`/team/performance`

Examples:
- `?scope=team`
- `?state=data-unavailable`
- `?drawer=detail&subject=user_001`
- `?drawer=detail&subject=team_sales`

### Audit
`/team/audit`

Examples:
- `?event=access-change`
- `?drawer=event&eventId=audit_001`
- `?modal=export`
- `?state=permission-denied`

### Roles & Permissions — Settings-owned
`/settings/team/roles`

Examples:
- `?drawer=create&step=purpose`
- `?drawer=create&step=actions`
- `?drawer=create&step=scope`
- `?drawer=create&step=protection`
- `?drawer=create&step=review`

Role detail:
`/settings/team/roles/:roleId`
- `?tab=actions`
- `?tab=scope`
- `?tab=protection`
- `?tab=users`
- `?tab=impact`
- `?modal=change-preview`
- `?modal=change-preview&approval=required`

### Assignment Rules — Settings-owned
`/settings/routing`

Examples:
- `?view=rules`
- `?wizard=create&step=scope`
- `?wizard=create&step=conditions`
- `?wizard=create&step=strategy`
- `?wizard=create&step=capacity`
- `?wizard=create&step=fallback`
- `?wizard=create&step=test`
- `?wizard=create&step=review`
- `?drawer=test&ruleId=rule_001`
- `?state=conflict`
- `?state=no-fallback`

## 2. Core domain

```ts
type EmploymentStatus =
  | 'pending'
  | 'active'
  | 'inactive';

type AvailabilityStatus =
  | 'available'
  | 'busy'
  | 'away'
  | 'offline';

type WorkType =
  | 'conversation'
  | 'call'
  | 'lead'
  | 'task'
  | 'follow_up';
```

Keep distinct:
- ContactOwner
- WorkAssignee
- Role
- RecordScope
- NumberAccess
- FieldMasking

## 3. Effective-access resolver

Create one deterministic resolver from:
- base role
- tenant
- branch/team membership
- number access
- record scope
- explicit allowed exceptions
- field/data protections

Return:
- allowed modules/actions
- record scope
- number scope
- masked fields
- change impact

Do not duplicate permission logic across UI components.

## 4. Assignment eligibility resolver

Inputs:
- tenant
- branch
- team
- number access
- employment active
- manual availability
- capacity by work type
- role/action capability

Future optional:
- shift/on-duty

Output:
- eligible
- exclusion reasons

Use this in:
- manual assignment
- bulk redistribution
- routing simulation
- offboarding transfer

## 5. Owner vs Assignee

Model separately.

Never infer one from the other.

## 6. Fixtures

Create:
- active owner
- admin
- manager
- team lead
- agent
- restricted user
- pending invite
- inactive member
- overloaded member
- unavailable member with open work
- Gurgaon + Jaipur branches
- single-branch role fixture
- two WhatsApp numbers
- one disconnected number
- team with no coverage
- fallback queue with SLA risk
- unmatched routing record
- partial bulk transfer
- exiting member with dependencies
- last-owner blocker
- high-risk permission change
- audit events
- performance unavailable metric

## 7. Cross-module context

Preserve:
- memberId
- teamId
- branchId
- numberId
- contactId
- conversationId
- callId
- queueId
- transferBatchId
- source
- filters
- returnTo

Use existing routes where available:
- Inbox
- Contacts
- Calling
- Reports
- Dashboard
- Settings WhatsApp
- Billing/Plan
