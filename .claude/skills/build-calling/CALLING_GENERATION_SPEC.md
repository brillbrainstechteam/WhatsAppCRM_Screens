# Calling Module — Simplified Generation Specification

## 1. Product objective

Calling is an operational CRM workflow, not an independent call-centre application.

Primary agent question:

**Who should I call next, why am I calling them, and how quickly can I record the result?**

Primary manager question:

**Are important calls being completed and followed up?**

The first prototype should optimize these questions before adding telephony, AI or deep reporting complexity.

## 2. Core workflow

Calling
→ Call Desk
→ Queue
→ Customer
→ Call Workspace
→ Call / manual call
→ Log Outcome
→ Follow-Up if required
→ optional WhatsApp handoff
→ Next Call / Queue

## 3. Simplified core screen inventory

### Primary pages
- CALL-S01 — Call Desk
- CALL-S02 — Call Queue
- CALL-S03 — Call Workspace
- CALL-S06 — Call History
- CALL-S08 — Call Lists
- CALL-S09 — Call List Detail
- CALL-S14 — Calling Analytics

### Drawers/modals
- CALL-S04 — Log Outcome drawer
- CALL-S05 — Follow-Up drawer
- CALL-S07 — Call Record drawer
- CALL-S10 — Bulk Assignment modal
- CALL-S11 — Quick Customer Preview drawer

### Wizard
- CALL-W01 — Select Audience
- CALL-W02 — Assign Work
- CALL-W03 — Review & Create

### Inline / cross-module
- CALL-S12 — WhatsApp handoff to Inbox
- CALL-S13 — Recommended Next Action inline card

### Deferred/provider-dependent
- CALL-S15 — Cost & Usage
- CALL-S16 — Incoming Call Pop
- CALL-S17 — Unknown Caller
- CALL-S18 — Callback queue automation
- CALL-S19 — Recording / Transcript
- CALL-S20 — AI Receptionist Activity
- CALL-CFG-S01–S05
- CALL-CFG-W01

## 4. CALL-S01 Call Desk

Purpose:
Simple daily entry, not another dashboard full of cards.

Recommended top summary:
- Due Today
- Follow-Ups Due
- Overdue
- Unassigned (manager only)
- Completed Today

Do not use seven/eight equal-weight summary cards.

Secondary:
- My next calls
- urgent attention
- small Today progress strip

Primary:
Start Calling

Secondary:
- View Queue
- Call Lists
- Analytics
- Create Call List (permission)
- Assign Calls (permission)

High Value, New Leads and Event/Festival should be saved queue views rather than top-level cards.

## 5. CALL-S02 Call Queue

One page with query/saved views:
- My Calls
- Today
- Follow-Ups
- Overdue
- New Leads
- High Value
- Event/Festival
- Unassigned
- Callback [Phase 2]

Visible row/card content:
1. Customer + Company
2. Due date/time
3. Queue reason / priority
4. Call assignee
5. lifecycle/value cue
6. last contact
7. task status
8. primary action

Secondary metadata goes into Quick Preview.

Actions:
- Call
- Preview
- WhatsApp
- View Contact
- Reassign
- Reschedule
- Log Outcome

Bulk:
- Assign/Reassign
- Add to Call List
- Reschedule where valid

Filters:
- assignee/team
- due date
- lifecycle
- source
- value/tier
- product interest
- list/source

Sort:
- priority reason
- due time
- recent activity

## 6. CALL-S03 Call Workspace

This is the centrepiece.

Use a calm two/three-zone layout:

### Customer snapshot
- customer/company
- phone
- city
- owner
- lifecycle
- value/tier
- product interests/tags
- last contact

### Why you are calling
- queue reason
- last WhatsApp summary
- last call outcome
- current requirement
- objection/commitment
- CRM-generated talking points

Optional AI enhancement:
- compact AI Suggestions card
- never required

### Sticky actions
- Call Customer
- Open WhatsApp
- Open Customer Profile
- Reassign
- Reschedule
- Add Note

Provider state:
- Calling
- Connected
- Duration
- End Call

Manual mode:
- Call Manually
- Copy Number
- Mark Call Attempted

On end/manual completion:
open S04 outcome drawer.

## 7. CALL-S04 Log Outcome — progressive drawer

Do not display all source fields with equal prominence.

### Step A — Required
Connection status:
- Connected
- No answer
- Busy
- Unreachable
- Invalid number

If Connected:
Business disposition:
- Interested
- Not interested
- Follow-up
- Completed

### Step B — Next action
- No further action
- Schedule follow-up
- Send WhatsApp
- Update customer
- Escalate

### Step C — Optional details
Collapsed section:
- Notes
- Requirement
- Objection
- Lifecycle update if permitted

If Follow-up selected:
date/time is required.

Primary:
Save Outcome

Secondary:
Save & Open WhatsApp when relevant.

After save:
show CALL-S13 Recommended Next Action inline.

## 8. CALL-S05 Follow-Up drawer

Default:
- Date
- Time
- Assignee
- Reason

Optional:
- Notes
- Reminder
- Add to Calendar

Duplicate future task:
Show existing date/assignee.

Agent:
- Keep Existing
- Reschedule Existing

Manager/Admin with permission:
- Create Another
- require reason

Cancel/reschedule retain activity history.

## 9. CALL-S06 History

Searchable call-attempt history.

Visible:
- customer
- agent
- date/time
- duration if known
- connection
- disposition
- follow-up
- source/list

Filters:
- agent/team
- date
- connection/disposition
- customer
- list/source

Recording/transcript indicators are optional/deferred metadata only.

Open row:
CALL-S07.

## 10. CALL-S07 Call Record drawer

Core:
- metadata
- customer
- agent
- duration
- connection
- disposition
- notes
- requirement
- objection
- next action
- follow-up
- lifecycle change
- WhatsApp handoff

Deferred:
- recording
- transcript
- AI summary
- commitments/action extraction

Do not show broken/empty players.

## 11. CALL-S08 Call Lists

Managed batches of calling work.

Tabs:
- Active
- Paused
- Completed
- Closed

Visible columns:
- list name
- source
- team
- total
- completed
- remaining
- progress
- status
- created

Keep Connected/Conversion as secondary metrics or detail, not mandatory table columns.

Primary:
Create Call List.

## 12. CALL-S09 Call List Detail

Header:
- name
- status
- source
- owner/team
- created

KPI:
- Total
- Attempted
- Connected
- Follow-Ups
- Completed
- Remaining

Converted may be shown if available.

Table:
customer-level calling progress.

Primary:
Start Calling

Secondary:
- Assign
- Redistribute
- Pause/Resume
- Close List
- Export
- View Analytics

Close with pending work:
- Move remaining to queue
- Cancel remaining tasks
- Keep list open

Do not silently discard remaining tasks.

## 13. CALL-W01–W03 Create Call List

### W01 Audience
Sources:
- saved segment
- tags
- lifecycle
- attributes
- manually selected contacts
- Campaign audience context

Show:
- eligible
- missing phone
- duplicate active tasks
- duplicate contacts

### W02 Assignment
Options:
- one agent
- manual
- equal distribution
- keep existing assignment where relevant

Always display:
Contact Owner
vs
Call Assignee

### W03 Review
- list name
- audience
- eligible
- exclusions/conflicts
- assignment summary

Create → S09.

## 14. CALL-S10 Bulk Assignment

From queue/list.

Options:
- assign selected calls to agent
- distribute equally
- reassign

Show:
- selected count
- current assignee
- contact owner
- allocation preview

Confirm.

## 15. CALL-S11 Quick Preview

Utility drawer from queue, not a navigation page.

Show concise:
- contact/company
- recent messages
- last calls
- current requirement
- notes
- product interest
- existing follow-up

Actions:
Call / WhatsApp / Full Customer Profile.

## 16. CALL-S12 WhatsApp Handoff

No Calling message composer.

Pass to Inbox:
- Contact ID
- Call Task/Attempt ID
- outcome
- suggested context
- returnTo

Inbox owns:
- manual message
- quick reply
- approved template
- any message scheduling available there

## 17. CALL-S13 Recommended Next Action

Inline after outcome.

Examples:
- Follow-up scheduled
- Open WhatsApp to send catalogue
- Customer requested price update
- No further action
- Escalate

Use one clear recommended CTA rather than a new page.

## 18. CALL-S14 Calling Analytics

Keep first view simple.

Primary metrics:
- attempted
- connected
- completed
- connection rate
- follow-ups created
- follow-ups completed
- interested
- converted / conversion rate when available

Secondary:
- unanswered
- total/average duration
- source/campaign/segment breakdown

Compare/filter:
- agent
- team
- date
- source
- campaign
- segment

Export if permitted.

Deep cross-channel reporting → Reports.

## 19. CALL-S15 Cost & Usage — deferred/provider-dependent

Do not make this part of the required first prototype.

If represented:
- Calls
- Minutes
- Provider Cost / Not provided by provider

AI credits/cost belong with the future Voice AI/billing capability, not core Calling.

## 20. Phase 2 / advanced

Defer full UI:
- inbound screen pop
- unknown caller quick create
- missed-call callback automation
- recordings/transcripts
- AI receptionist

The core route manifest may include placeholder states only.

## 21. Settings

Do not build Calling Settings inside this skill.

Use handoffs:
- Settings → Calling & Telephony
- Team & Access → Calling permissions
- Reports → cross-channel reporting

Provider connect wizard and Voice AI setup are separate future/settings work.

## 22. Data defaults

### Call Task
- id
- contactId
- contactOwnerId
- assigneeId
- tenant/branch/team
- numberId
- dueAt
- source
- queue/list
- priorityReason
- status
- latestDisposition

### Call Attempt
- id
- taskId
- contactId
- agentId
- startedAt
- endedAt/duration if available
- connectionStatus
- disposition
- notes
- requirement
- objection
- providerReference if available

### Follow-Up
Prefer a future Call Task rather than a second independent reminder system.

## 23. Key source defaults retained

- Call Task and Call Attempt are separate.
- Connection and business disposition are separate.
- Queue priority uses transparent reasons, not complex score.
- Manual calling works before provider integration.
- Duplicate follow-ups require conflict handling.
- Contact Owner and Call Assignee stay separate.
- List may contain a contact more than once across contexts, but duplicate active tasks are prevented for same purpose/date window.
- List complete means task disposition/future follow-up, not successful connection.
- Lifecycle updates obey Contacts permissions.
- Provider cost is authoritative.
- AI never blocks core calling.
