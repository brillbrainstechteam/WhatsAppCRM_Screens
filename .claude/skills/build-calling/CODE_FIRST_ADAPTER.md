# Calling Module — Code-First Adapter

## 1. Routes

### Call Desk
`/calling`

States:
- `/calling?state=loading`
- `/calling?state=empty`
- `/calling?role=agent`
- `/calling?role=manager`
- `/calling?role=owner`
- `/calling?state=provider-disconnected`

### Call Queue
`/calling/queue`

Views:
- `?view=my-calls`
- `?view=today`
- `?view=follow-ups`
- `?view=overdue`
- `?view=new-leads`
- `?view=high-value`
- `?view=event`
- `?view=unassigned`
- `?view=callbacks&phase=2`

States:
- `?view=today&state=empty`
- `?view=today&state=no-results`
- `?view=today&drawer=preview&taskId=task_001`
- `?view=today&modal=bulk-assign`
- `?view=today&drawer=follow-up&taskId=task_001`
- `?view=today&state=provider-failure`

### Call Workspace
`/calling/task/:taskId`

Examples:
- `?mode=manual`
- `?mode=provider&callState=calling`
- `?mode=provider&callState=connected`
- `?state=provider-failure`
- `?state=ai-unavailable`
- `?drawer=outcome`
- `?drawer=outcome&connection=connected`
- `?drawer=outcome&disposition=follow-up`
- `?drawer=follow-up`
- `?drawer=follow-up&state=duplicate`
- `?state=next-action`

### History
`/calling/history`

States:
- `?state=loading`
- `?drawer=record&attemptId=attempt_001`
- `?drawer=record&attemptId=attempt_001&state=recording-unavailable`
- `?state=no-results`

### Call Lists
`/calling/lists`

Tabs:
- `?view=active`
- `?view=paused`
- `?view=completed`
- `?view=closed`

### Call List Detail
`/calling/lists/:listId`

States:
- `?state=active`
- `?state=paused`
- `?state=completed`
- `?modal=bulk-assign`
- `?modal=close-list`
- `?modal=close-list&pending=37`

### Create Call List
`/calling/lists/new`

Steps:
- `?step=audience`
- `?step=audience&state=conflicts`
- `?step=assignment`
- `?step=review`

### Analytics
`/calling/analytics`

Examples:
- `?role=manager`
- `?scope=team`
- `?state=loading`

Optional provider usage state:
- `/calling/analytics?tab=usage&state=unavailable`
- `/calling/analytics?tab=usage&state=available`

Do not create a mandatory standalone `/calling/cost` page in core.

## 2. Domain types

```ts
type CallTaskStatus =
  | 'scheduled'
  | 'due'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

type ConnectionStatus =
  | 'connected'
  | 'no_answer'
  | 'busy'
  | 'unreachable'
  | 'invalid';

type BusinessDisposition =
  | 'interested'
  | 'not_interested'
  | 'follow_up'
  | 'completed';
```

Model CallTask separately from CallAttempt.

## 3. Queue architecture

Do not create separate React pages for Today/Overdue/etc.
Use one Queue screen + route state.

Use compact rows/cards.

Quick Preview is a drawer state of Queue.

## 4. Outcome architecture

One reusable OutcomeDrawer.

Progressively show fields based on:
- connection status
- disposition
- next action

Do not render every optional input expanded by default.

## 5. Provider capability resolver

Model deterministic capability flags:
- providerConnected
- clickToCall
- callStatusEvents
- durationEvents
- costData
- inboundCalls
- recording
- transcript
- voiceAI

Core must work when all provider capabilities are false.

## 6. Priority helper

Return:
- group/order
- human-readable reason

No numeric score UI required.

## 7. Cross-module

Use existing app routes for:
- Contacts Customer 360
- Inbox conversation
- Team & Access
- Settings Calling/Telephony
- Reports
- Campaign source context

Pass:
- contactId
- callTaskId
- callAttemptId
- source
- returnTo
- queueView
- listId

## 8. Prototype fixtures

Create:
- overdue high-value task
- due-today follow-up
- new enquiry
- standard scheduled
- unassigned manager task
- manual-call task
- provider-connected task
- provider-failure task
- duplicate-follow-up task
- multi-attempt task
- completed list
- list with pending-close conflict
- agent/manager role fixtures

Phase 2 fixture metadata may exist but should not force full UI.
