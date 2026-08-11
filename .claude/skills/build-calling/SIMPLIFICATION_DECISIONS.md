# Calling Module — Simplification Decisions

This file documents what was intentionally simplified or deferred from the supplied Calling specification.

## Keep in core

These directly support the primary daily workflow:
- Call Desk
- one Call Queue with saved views
- Call Workspace
- Outcome drawer
- Follow-Up drawer
- assignment/reassignment
- History
- Call Lists
- list creation/distribution
- WhatsApp handoff
- basic Calling Analytics
- manual/native calling fallback
- provider click-to-call state when configured
- permission/scope states

## Simplify

### Call Desk
Source has many summary cards:
Today, Follow-ups, Overdue, New Leads, High Value, Event/Festival, Unassigned, Completed.

V1:
Keep 4–5 important cards.
Move New Leads / High Value / Event-Festival into queue saved views.

Reason:
Too many cards make the entry page look like another analytics dashboard.

### Call Queue columns
Source lists ~15 fields per row.

V1 visible:
Customer/company, due, queue reason, assignee, lifecycle/value, last contact, status/action.

Move city/zone/contact owner/product details/tags into preview/workspace.

Reason:
A queue should support scanning and calling, not act as Customer 360.

### Call Outcome
Source exposes connection, customer outcome, requirement, objection, notes, next action, follow-up, lifecycle in one drawer.

V1:
Connection + disposition + next action first.
Requirement/objection/notes/lifecycle collapsed as optional.

Reason:
Logging a result must take seconds.

### Follow-Up
Source includes reminder, notes, calendar and assignment.

V1:
date/time/assignee/reason first.
Reminder/notes/calendar optional.

Reason:
Reduce friction while preserving duplicate prevention.

### Analytics
Source has many metrics.

V1:
lead with attempted, connected, completed, follow-ups and conversion.
Duration/breakdowns secondary.

Reason:
Managers need operational intervention signals first.

## Represent as utility, not primary screen

- CALL-S11 Quick Customer Preview → Queue drawer
- CALL-S12 WhatsApp Follow-Up → Inbox handoff
- CALL-S13 Recommended Next Action → inline state/card
- Callback queue → future saved view, not new page

## Defer from first core prototype

### CALL-S15 Cost & Usage
Provider-dependent and not needed to prove the operational calling flow.

If provider exposes cost later, surface it.
Do not invent cost.

### CALL-S16 Incoming Call Pop
Phase 2 telephony event dependency.

### CALL-S17 Unknown Caller
Phase 2 inbound dependency.

### CALL-S18 Missed Call / Callback automation
Phase 2 inbound/provider dependency.

### CALL-S19 Recording / Transcript
Phase 2/3 and has unresolved consent/retention permissions.

### CALL-S20 AI Receptionist Activity
Advanced optional.

### CALL-CFG-S01–S05 and CALL-CFG-W01
Settings-owned administration.
Do not duplicate inside Calling operations.

### Voice AI setup / knowledge / test
Advanced and administratively heavy.
Not needed for the agent happy path.

## Remove from visible core UX, but preserve as future capability

- AI usage credits from Calling Cost page
- Recording player/transcript controls
- inbound answer controls
- provider credential/setup UI
- AI receptionist routing logic
- detailed Voice AI configuration
- complex queue scoring configuration
- redundant "Not picked" vs "Unanswered" labels

## Do not remove functional intent

The simplification does NOT remove:
- call-task scheduling
- multiple attempts
- follow-up duplicate prevention
- ownership vs assignee separation
- queue priority
- history/audit
- bulk assignment
- call-list progress
- manager analytics
- telephony integration readiness
- WhatsApp handoff
- cross-module context

These remain represented in the simplified architecture.
