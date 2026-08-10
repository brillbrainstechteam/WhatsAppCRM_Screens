# INBOX MODULE — Normalized React Generation Specification

## Authority and use

This file normalizes the 65-page **Inbox Module — UX Navigation, Screen Architecture & Workflow Specification** for autonomous React-prototype generation.

It preserves the source module boundaries, screen IDs, flows, role behavior, multi-tenant rules, responsive behavior, edge states, product decisions, and prototype chain. It does not add backend requirements.

When a source item is explicitly a **recommended default** rather than a confirmed requirement, this file labels it as such. When the source leaves a decision unresolved, this file keeps it unresolved.

---

# 1. Product purpose

Inbox is the CRM's shared customer-conversation workspace. It brings permitted WhatsApp conversations across connected business numbers into one operational interface where teams can:

- identify conversations requiring attention;
- read complete customer history;
- reply with appropriate WhatsApp message types;
- assign/reassign ownership;
- manage conversation status;
- collaborate internally;
- update relevant customer information;
- create follow-ups/tasks;
- handle unknown numbers;
- manage spam;
- monitor response deadlines;
- coordinate bot-to-human handoff;
- inspect message delivery states;
- measure conversation and agent performance.

The source explicitly requires shared Inbox operation, chronological history, real-time incoming/status updates, unread indicators, and multiple connected WhatsApp accounts.

## What Inbox is not

Do not turn Inbox into:

- full Contacts management;
- WhatsApp account configuration;
- Campaign builder;
- Automation builder;
- Catalogue management;
- Team/permission administration;
- a full reporting warehouse;
- message-template configuration.

Inbox may surface relevant context/actions, then transition to the owning CRM module for deeper configuration.

---

# 2. Users and role intent

## Owner / Super Admin

Needs to oversee communication, missed/unassigned work, team performance, SLA risks, spam/escalations, multiple business numbers, reassignment, analytics, and operational failures.

## Admin / Operations Manager

Needs work distribution, unassigned-queue resolution, workload monitoring, operational labels, team activity, handovers, queue movement, SLA/response-window issues.

## Sales / Support Manager

Needs team monitoring, leads requiring response, overdue conversations, redistribution, first-response/resolution metrics, follow-ups.

## Team Lead

Needs own conversations plus team queue, scoped reassignment, escalations, mentions/tasks.

## Agent / Team Member

Needs assigned conversations, reply priority, quick replies/templates, notes, customer updates, pending/follow-up states, suggested-task approval where permitted, and resolution.

---

# 3. Position in the global CRM

Persistent global navigation includes:

- Dashboard
- Contacts
- Inbox
- Calling
- Templates
- Campaigns
- Journeys / Automation
- Catalogue & Orders
- Team & Access
- AI Assistance / Agents
- Reports
- Settings / Administration

Inbox retains the global shell. The operational Inbox behaves as a **workspace**, not many independent pages.

---

# 4. Module boundary

## Inbox owns operational actions

- reading conversations and queues;
- search, filters, sort;
- replying and selecting approved templates;
- attachments/catalogue sharing;
- assignment/reassignment;
- status changes and follow-up scheduling;
- conversation labels;
- notes and mentions;
- customer-information view and permitted edits;
- saving unknown numbers;
- starting new chats;
- bulk actions;
- spam actions;
- bot/human state visibility and manual handoff where supported;
- response-window guidance;
- AI-suggested task review/approval;
- notification-driven actions;
- Inbox-operational analytics.

## Configuration outside main Inbox

### Settings → Inbox Configuration

Owns:

- auto-assignment rules;
- routing precedence;
- conversation-label administration;
- smart-label thresholds/rules;
- SLA targets;
- business hours;
- follow-up defaults;
- notification/escalation rules;
- quick-reply administration;
- simple automated-reply configuration;
- bot/human handoff rules;
- spam policies;
- Inbox permission defaults.

### Templates

Owns template creation, editing, approval, categories, variables, languages. Inbox only uses approved templates.

### Contacts / Contact Configuration

Owns permanent fields, custom fields, permanent customer-tag taxonomy, lifecycle/stage configuration, deduplication rules.

**Conversation Label = temporary workflow/context. Contact Tag = permanent customer classification.**

### Team & Access

Owns users, roles, teams, branch access, assignment permissions, availability configuration.

### Automation / Journeys

Owns complex bot logic, keyword workflows, journey design, advanced handoff/routing rules.

### Reports

Owns advanced historical/cross-module analysis.

---

# 5. Operational sitemap

## Quick views

- All
- Open
- Assigned to Me
- Unassigned
- Unread
- Needs Reply
- Pending
- Overdue
- Resolved
- Spam — permission dependent

## Search

- Contact Search
- Message Search

## Workspace

- Conversation List
- Conversation Detail
- Message History
- Composer
- Assignment
- Status / Follow-up
- Labels
- Notes / Mentions
- Customer Panel
- Activity / Handover History
- Suggested Tasks
- Bulk Actions

## Inbox Analytics

- Conversation Volume
- First Response
- Response Time
- Resolution Time
- Unresolved Work
- Agent Performance
- Automation Usage

## Filter dimensions

- conversation status;
- assignee;
- reply status;
- read status;
- response window;
- message time;
- conversation labels;
- contact tags;
- WhatsApp number;
- branch/team where permitted;
- spam.

---

# 6. Canonical screen inventory

| ID | Surface type | Purpose |
|---|---|---|
| INB-S01 | Page / workspace | Unified Inbox Workspace |
| INB-S02 | Central pane / mobile page | Complete Conversation Detail |
| INB-S03 | In-page state | Contact/message Search Results |
| INB-S04 | Drawer / popover | Advanced Filters |
| INB-S05 | Popover / modal | Assign / Reassign |
| INB-S06 | Popover / modal | Status & Follow-up |
| INB-S07 | Popover | Conversation Label Picker |
| INB-S08 | Right panel / drawer | Customer Information |
| INB-S09 | Drawer | Save / Update Customer |
| INB-S10 | Modal / mobile page | Start New Chat |
| INB-S11 | Drawer / modal | Template Picker |
| INB-S12 | Popover | Quick Reply Picker |
| INB-S13 | Popover / drawer | Attachment / Catalogue Picker |
| INB-S14 | Drawer / timeline | Conversation Activity |
| INB-S15 | Page state / toolbar | Bulk Selection Mode |
| INB-S16 | Confirmation modal | Mark / Remove Spam |
| INB-S17 | Modal | Forward Message |
| INB-S18 | Modal | Bot / Human Handoff |
| INB-S19 | Drawer | AI Suggested Tasks |
| INB-S20 | Page | Inbox Analytics |
| INB-S21 | Modal | Analytics Export |
| INB-S22 | Popover | Message Status Detail |
| INB-S23 | Popover / inline state | Message Failure Detail |
| INB-S24 | System state | Permission / Restricted State |

**Important audit note:** the source inventory defines 24 IDs. Its later prototype entry-point checklist explicitly enumerates S01–S21 but not S22–S24. S22, S23, and S24 remain required and must not be dropped.

---

# 7. INB-S01 — Unified Inbox Workspace

## Entry points

- global Inbox nav;
- Dashboard conversation metrics;
- notifications;
- Contact → Send/View WhatsApp;
- deep links;
- tasks/escalations.

## Main areas

1. workspace / connected-number context;
2. quick views;
3. search;
4. sort;
5. filters;
6. conversation list;
7. conversation-detail pane;
8. customer-information panel;
9. quick actions;
10. notification/SLA signals.

## Conversation row minimum content

- customer name;
- phone number when useful;
- latest-message preview;
- time;
- unread count;
- status;
- owner/assignee;
- useful conversation labels;
- number/account identity when necessary;
- needs-reply/SLA signal;
- response-window warning where appropriate.

## Primary action

Open conversation.

## Secondary row/list actions

- assign;
- mark unread/read;
- status;
- label;
- follow-up;
- spam;
- bulk select.

---

# 8. INB-S02 — Conversation Detail

Desktop: central workspace pane. Mobile: page.

## Header

- customer identity;
- conversation assignee;
- conversation status;
- active WhatsApp number;
- response-window status;
- labels;
- bot/human state;
- quick actions.

## Message history

- chronological messages;
- incoming/outgoing distinction;
- timestamps;
- media;
- documents;
- templates;
- reply context;
- delivery state;
- configured conversation events.

## Composer

Supports:

- text;
- emoji;
- quick reply;
- approved WhatsApp template;
- image/video;
- document/PDF;
- catalogue item;
- contextual reply.

**Response-window rule:** free-form replies are available while the customer-service window permits them. When inactive, free-form compose is disabled and an approved template is required.

## Collaboration

- Internal Note mode;
- @mentions;
- task suggestions;
- handover context.

## Customer context

- profile;
- contact tags;
- relevant standard/custom fields;
- contact owner;
- lead stage;
- earlier conversations;
- order/product/payment context.

High-use permitted edits may save back to Contacts. Full contact management stays in Contacts.

---

# 9. Other operational surfaces

## INB-S03 Search Results

Two modes:

- Contacts: name/full phone/partial phone;
- Messages: word/phrase/order number/message content.

Message results show conversation/customer, snippet, date, and highlighted match. Selecting a message result opens the conversation at that exact message with temporary highlight.

No-results actions: clear search, start new chat, search Contacts.

## INB-S04 Advanced Filters

Required filter families are listed in Section 5. Apply closes the overlay and refreshes the list. Active filters remain visible as chips. Individual clear and Reset All are required. Empty result is informative, not an error.

Desktop: right drawer or compact panel. Mobile: bottom sheet/page.

## INB-S05 Assign / Reassign

Show current owner/assignee, eligible users/team, availability/busy state, workload signal where available. Assignment creates activity and notification. Reassignment may capture handover reason, internal note, next action.

Permission: hide or disable according to role/scope. Never show unreachable agents outside tenant/branch/team eligibility.

## INB-S06 Status & Follow-up

Operational transitions include Open, Pending, Resolve, Reopen, and Follow-up. Pending may capture reason, waiting-on party, follow-up date/time, and responsible person. Follow-up captures date/time/owner/note.

## INB-S07 Conversation Label Picker

Apply/remove one or multiple temporary conversation labels. Labels appear in the conversation, relevant rows, and filters. Smart-label suggestions may show reason/confidence and Accept/Reject/Refresh behavior.

## INB-S08 Customer Information Panel

Show high-use customer data inside Inbox. Desktop may be persistent/right-side panel; tablet/mobile becomes drawer/page. Full Contact management routes to Contacts.

## INB-S09 Save / Update Customer

Used for unknown-number save or compact customer edit. Prefill WhatsApp number/country code. Duplicate check uses Contacts rules. If existing, link/update; otherwise create Contact and link conversation.

Drawer is preferred so conversation context remains visible.

## INB-S10 Start New Chat

Search Contacts. Existing contact:

- active customer-service window → open composer;
- inactive window → approved template picker.

No contact → create via S09, then continue chat flow.

## INB-S11 Template Picker

Show only templates usable for the active WhatsApp business account/number, language, and approval status. Search/filter, select, preview, populate variables, validate, send. Ineligible/unavailable/missing-variable states are explicit.

Inbox does not administer templates.

## INB-S12 Quick Reply Picker

Filter by category, language, scope. Default behavior: insert into composer, resolve variables, allow edit, then send. Direct-send is optional/permission dependent.

## INB-S13 Attachment / Catalogue Picker

Supports image, video, document/PDF, and catalogue/product/collection selection. Validate and preview before send. Catalogue data belongs to Catalogue & Orders.

## INB-S14 Conversation Activity

Timeline drawer for assignment, reassignment, status, labels, notes, mentions, handovers, task events, and other relevant operational events.

## INB-S15 Bulk Selection Mode

Bulk-select visible conversations and expose permitted actions:

- Assign;
- Resolve;
- Follow-up;
- Apply/remove labels;
- Save unknown numbers;
- Spam only if policy/permission allows.

Partial success must report succeeded/failed/skipped and allow failed-item review.

## INB-S16 Spam Confirmation

Confirm Mark Spam or Remove Spam. Spam conversations leave normal queues, appear in Spam, and have restricted normal actions. Conversation spam and contact communication restrictions remain distinct concepts.

## INB-S17 Forward Message

Select permitted destination conversation. Validate forwardable type, destination access, privacy, and platform restrictions. Permission gated and audited.

## INB-S18 Bot / Human Handoff

Phase 2 UI. For a bot-owned conversation, select team/agent, handoff reason, optional note. Preserve complete context and log event. Automatic handoff rules live in Automation/Settings.

## INB-S19 AI Suggested Tasks

A task suggestion may include:

- title;
- customer;
- conversation;
- recommended owner;
- due date/time;
- reason/evidence;
- source messages;
- confidence where useful.

Actions:

- Approve;
- Edit & Approve;
- Reject.

For MVP, suggestion is **not final** until a permitted human approves. Source message evidence is always exposed. Approved task should conceptually become a shared CRM Task, not an Inbox-only object.

## INB-S20 Inbox Analytics

Operational analytics only:

- total conversations;
- responded;
- resolved;
- resolution without human reply / closed without response outcome;
- first response;
- first automated response where relevant;
- first human response;
- agent response time;
- resolution time;
- unresolved;
- agent performance;
- automated-response usage.

Filters: date, event, contact tag, conversation label, team member. Advanced historical/cross-module analysis links to Reports.

## INB-S21 Analytics Export

CSV/Excel. Permission check first. Record/export audit behavior in prototype state. Analytics export permission is conceptually separate from conversation-content export permission.

## INB-S22 Message Status Detail

Popover showing sent/delivered/read/failed states and timestamps for outgoing message.

## INB-S23 Message Failure Detail

Popover/inline failed state with simple-language reason and Retry/corrective action where meaningful.

## INB-S24 Permission / Restricted State

Hide sensitive capability where possible. If stale/deep-link access is reached, show a clear permission-denied state with Back to Inbox.

---

# 10. Flow matrix — INB-F01 to INB-F38

The implementation must preserve all flows below.

## Entry / discovery

### INB-F01 Open Inbox

Resolve active tenant, role, permitted branches, numbers, teams/conversations, default quick view, permissions.

Recommended default views from source:

- Agent → Assigned to Me / Needs Reply;
- Manager → Open / Unassigned / Needs Reply;
- Owner/Admin → All permitted conversations.

Load failure: clear error with Retry and Check Connection actions.

### INB-F02 Open Conversation

Selecting a conversation loads history, ownership, status, labels, response-window state, customer context, activity, unread count. Mark read according to read-state default after content renders. Mock real-time state may append incoming message and update unread/reply/timers.

### INB-F03 Find Customer

Contact search → S03 → select result → S02. No result: Clear, Start New Chat, Search Contacts.

### INB-F04 Search Message History

Message search → S03; result includes highlighted matching text; selection opens exact message in S02.

### INB-F05 Filter Inbox

S01 → S04 → apply/clear/reset. Chips persist. Empty result gets Reset Filters.

### INB-F06 Sort Conversations

- newest customer message;
- oldest customer message;
- response-window expiring soonest;
- response-window most time remaining.

Sorting does not change filters.

## Ownership / assignment

### INB-F07 Assign Conversation

S02 → S05 → eligible agent → confirm → activity + notification + UI updates.

### INB-F08 Reassign Conversation

S02 → S05 → new owner, optionally reason/note/next action → notification + handover event.

### INB-F09 Auto-Assignment

Incoming conversation evaluates configured routing criteria. Source-recommended precedence is recorded in Section 15, but is explicitly a recommendation rather than confirmed requirement.

### INB-F10 Prevent Duplicate Handling

Show active-handler/viewing/typing/drafting warning when technically reliable. Do not hard-lock by default. Do not imply real-time presence beyond simulated prototype state.

## Messaging

### INB-F11 Reply Within Active Window

Free-form enabled → validate permission/active number/content/attachment/platform availability → optimistic Sending → Sent → Delivered → Read, or Failed → S23.

### INB-F12 Expired Response Window

Free-form disabled. Explain expiry. Primary CTA Choose Template → S11.

### INB-F13 Send Template

Search/filter approved templates, preview, variables, validate, send. Explicit states for unavailable template, missing variables, wrong number/language/approval.

### INB-F14 Use Quick Reply

Slash shortcut or picker → filter → insert → resolve variables → edit → send. Direct-send optional.

### INB-F15 Send Media / Document

Attach → S13 → image/video/document → preview/validate → send or error.

### INB-F16 Share Catalogue Item

Catalogue → S13 → product/collection → preview → send. Catalogue ownership remains external.

### INB-F17 Reply to Specific Message

Message Reply → quoted context in composer → send retains reference.

### INB-F18 Forward Message

Message action → S17 → permitted destination → validate → confirm.

## Collaboration / lifecycle

### INB-F19 Add Internal Note

Switch Reply → Internal Note → optional @mention → Add Note. Visibly internal, never customer-facing, creates event and mention notification.

### INB-F20 Mark Pending

Status → Pending → S06 → optional policy fields → save → Pending view.

### INB-F21 Resolve Conversation

Resolve → optional confirmation → Resolved, resolution timestamp/duration.

### INB-F22 Reopen Conversation

New incoming message or manual action reopens a resolved conversation → Open + event.

### INB-F23 Follow-Up Later

Follow Up → S06 → date/time/owner/note → create shared follow-up/task reference + reminder state. Do not build Calling workflow inside Inbox.

### INB-F24 Apply Conversation Label

Labels → S07 → select one/multiple → apply.

### INB-F25 Smart Label

Mock classification → suggestion + confidence + reason. Threshold-met auto-apply where configured; otherwise Accept/Reject. Refresh reruns mock classification.

## Customer / new chat

### INB-F26 View/Edit Customer Information

S02 → S08. Show/edit permitted high-use fields and related context; full edits route to Contacts.

### INB-F27 Save Unknown Number

Unknown conversation → S09 → prefill number/country → duplicate decision → link existing or create Contact.

### INB-F28 Start New Chat

S01 → S10 → existing Contact/new Contact. Active service window opens composer; inactive opens S11.

## Bulk / spam / automation / AI

### INB-F29 Bulk Select Conversations

S01 → selection → S15 → permitted bulk actions.

### INB-F30 Bulk Partial Success

Never report total success if any item fails. Show succeeded/failed/skipped and failed-item review.

### INB-F31 Mark Spam

Conversation → Spam → S16 → confirm → remove from normal views, restrict normal actions.

### INB-F32 Remove Spam

Spam view → Remove Spam → confirm → return to normal workflow.

### INB-F33 Bot-to-Human Handoff — Phase 2

Bot-owned → Handoff → S18 → team/agent/reason/note → human ownership + context + event.

### INB-F34 Automated Reply Trigger

Operational Inbox displays and identifies welcome/out-of-office/delay/keyword/fallback automated replies. Configuration stays outside Inbox.

### INB-F35 AI Suggested Task

Conversation activity → mock LLM suggestion → S19 → Approve/Edit & Approve/Reject. Human approval mandatory for MVP. Approved task becomes shared task concept and creates event/notification.

### INB-F36 Notification → Conversation

New message/assignment/reassignment/mention/SLA/task notification opens exact affected conversation in S02 with context.

## Analytics

### INB-F37 Review Inbox Analytics

Inbox → S20; metrics and filters as Section 9.

### INB-F38 Export Analytics

S20 → S21 → CSV/Excel → permission check → audit state.

---

# 11. E2E workflows — INB-E2E-01 to INB-E2E-10

1. **INB-E2E-01 — Agent Daily Inbox**: Assigned to Me/Needs Reply → response-window urgency → conversation → context → reply → next action → resolve/pending/follow-up → next conversation.
2. **INB-E2E-02 — Manager Unassigned Queue**: Unassigned → inspect urgency/context → Assign based on eligible availability/workload → notify → leaves Unassigned.
3. **INB-E2E-03 — Expired WhatsApp Window**: open conversation → expired → free-form disabled → template → variables → send → status tracking.
4. **INB-E2E-04 — Customer Handover**: Agent A note/mention → Reassign → Agent B notification → history/note/handover event → continue.
5. **INB-E2E-05 — Unknown Incoming Lead**: unknown number → reply → Add Customer → duplicate check → save/link Contact → stage/tag → continue.
6. **INB-E2E-06 — Follow-Up from Conversation**: customer asks for later action → optional AI suggestion → human approval → owner/due → reminder → Pending if appropriate.
7. **INB-E2E-07 — Search Old Discussion**: message search → reference → snippet → exact message → context → continue.
8. **INB-E2E-08 — Manager SLA Escalation**: warning → manager → conversation → unavailable owner branch → reassign if needed → handover → response.
9. **INB-E2E-09 — Spam Management**: mark spam → restricted normal workflow → authorized review → remove spam if false positive.
10. **INB-E2E-10 — Bot-to-Human Escalation**: bot → escalation → team/agent → full context → human notified → continue.

---

# 12. Cross-module navigation

Preserve context where technically possible.

## Recommended context object

`InboxContext`:

- tenantId
- branchId
- whatsappNumberId
- conversationId
- contactId
- assigneeId
- teamId
- conversationStatus
- responseWindowStatus
- activeView
- searchQuery
- activeFilters
- sourceModule

## Required destination families

| Inbox action | Owning destination | Context to preserve |
|---|---|---|
| View Full Customer | Contacts → Customer 360 | contactId + return conversation |
| Save Unknown Customer | Contacts data layer / compact create | number + available details |
| Change Lead Status | Contacts | contactId + new status |
| Call Customer | Calling | contactId + conversationId |
| Create Follow-up | Calling / shared Task | contact + conversation + owner + due |
| Manage Template | Templates | template/language/number context |
| Share/View Catalogue | Catalogue & Orders | customer + conversation/product |
| View Order | Catalogue & Orders | orderId + customer |
| View Payment | Orders/Payments destination | payment/orderId |
| Configure Routing | Settings / Team | number/team context |
| Manage Labels | Settings → Inbox | label context |
| Manage Quick Replies | Settings → Inbox | scope/team |
| Configure Automated Reply | Settings / Automation | number/branch |
| Open Bot Flow | Automation | automation/customer context |
| Advanced Analytics | Reports | Inbox filter context |
| User/Team Details | Team & Access | user/team ID |

Do not design the destination module while building Inbox.

---

# 13. Overlay map

## Drawers

- S04 Filters;
- S08 Customer Information;
- S09 Save Customer;
- S11 Template Picker;
- S14 Activity;
- S19 AI Suggested Tasks.

## Popovers

Use for simple:

- assignment when list is small;
- status selection;
- labels;
- quick replies;
- message status;
- sort.

Adapt to drawers/sheets on smaller screens.

## Modals

Use for:

- assignment with large selection;
- follow-up date/time;
- spam confirmation;
- forward message;
- bot-human handoff;
- analytics export;
- destructive/large bulk confirmation.

## Wizards

Do not put large wizards in operational Inbox. Account connection, routing setup, automation creation, template creation, advanced bot setup belong elsewhere.

---

# 14. System and edge states

Implement deterministic prototype states for:

1. Inbox loading — list/chat/customer skeleton; shell remains usable.
2. Conversation history loading — recent messages first, older messages on upward scroll.
3. Empty Inbox — Start New Chat / Check Connection / Setup Guidance.
4. Empty quick view — specific positive/empty copy, not generic error.
5. No search results — clear/search Contacts/start chat.
6. Real-time update — mock new message, order/unread/reply/SLA updates without disruptive removal while handling.
7. Message Sending → Sent → Delivered → Read or Failed.
8. WhatsApp number disconnected — visible banner; history readable; View Status/Reconnect if permitted.
9. Response window expiring — countdown/escalation.
10. Response window expired — free-form disabled, template primary.
11. Agent unavailable — show unavailability; final allow-vs-block policy remains unresolved.
12. Simultaneous handling — Viewing/Typing/Drafting only when represented as simulated/available data.
13. Partial bulk success — succeeded/failed/skipped + failed review.
14. Permission denied — hide capability when possible; stale/deep link gets explicit state.
15. Spam state — visible spam badge + restricted actions.
16. Bot-owned conversation — Bot/Human/Waiting for handoff state.
17. AI task processing — Analysing/Suggested/Edited/Approved/Rejected/Task Created/Generation Failed; failure never blocks normal Inbox.

---

# 15. Product decisions and prototype defaults

The source records 30 decision areas. Use these exactly as prototype guidance.

1. **Lifecycle vocabulary — recommended default:** Open → Pending → Resolved. Reopened is a transition/event; avoid separate Closed unless later justified.
2. **Contact Owner vs Conversation Assignee — recommended default:** distinct fields.
3. **Auto-assignment precedence — recommended only, not confirmed requirement:** explicit routing rule → existing conversation owner → eligible contact owner → team/queue rule → round robin available agents → unassigned.
4. **Duplicate handling — recommended default:** presence warning, not hard lock.
5. **Availability source — recommended default:** explicit availability + system presence/workload indicators.
6. **Same customer across numbers — recommended default:** separate conversation threads per number + unified customer history in customer panel.
7. **Read-state — recommended default:** mark read after content successfully renders.
8. **Needs-reply — recommended default:** distinguish Needs Human Reply, Bot Responded, Human Responded.
9. **SLA definition — recommended default:** first-human-response SLA + customer-message reply SLA.
10. **SLA business hours — recommended default:** configurable per workspace/branch.
11. **Response-window rule source — recommended default:** central messaging-domain calculation; UI receives eligibility state.
12. **Follow-up entity — recommended default:** one shared task/follow-up entity referenced by Inbox and Calling.
13. **AI task ownership — recommended default:** common CRM Task entity.
14. **AI task approval permission — recommended default:** Agent can approve/edit tasks to self; Lead/Manager can approve team assignments.
15. **AI auto-approval — recommended default:** human approval mandatory for MVP.
16. **AI evidence — recommended default:** always link source messages.
17. **Conversation labels vs tags — recommended default:** labels temporary; tags permanent.
18. **Smart-label confidence — recommended default:** configurable threshold; lower-confidence remains suggestion.
19. **Quick Reply administration — recommended default:** Inbox Settings; approved WhatsApp templates stay Templates.
20. **Direct-send quick replies — recommended default:** insert-and-edit by default; direct-send optional.
21. **Forward policy — recommended default:** permission gated and audited.
22. **Spam consequences — recommended default:** conversation spam and contact communication restrictions related but stored separately.
23. **Bulk spam — recommended default:** Manager/Admin only with confirmation.
24. **Bot/human handoff phase — recommended default:** prototype state now, automation behind feature availability.
25. **Automated replies — recommended default:** simple replies in Inbox Settings; complex branching in Automation.
26. **Notification volume — recommended default:** immediate action alerts vs assignments/mentions vs SLA escalation vs low-priority digest.
27. **Analytics bot/human attribution — recommended default:** first response, first automated response, first human response.
28. **Resolution without human reply — recommended default:** separate resolution outcome.
29. **Customer editing scope — recommended default:** high-use fields in Inbox; full edit in Contacts.
30. **Export scope — recommended default:** analytics export permission separate from conversation-content export.

## Explicitly unresolved / decision-dependent

Do not silently finalize:

- whether assigning to an unavailable agent is allowed-with-warning or blocked;
- exact branch/number configuration hierarchy for SLA, hours, replies, routing, agents, escalation;
- any later product change that creates a true Closed state distinct from Resolved.

---

# 16. Permission behavior

Role behavior is scoped, not merely visual.

## General principles

- hide sensitive capabilities when user should not know/access them;
- disable understandable-but-contextually-unavailable actions with explanation;
- stale/deep-link access may show S24 permission state.

## Broad role pattern

### Owner / Super Admin

Full permitted Inbox, assignment/reassignment, labels, spam, analytics, export, AI task approvals.

### Admin

Usually broad operational access; export/edit/admin actions permission dependent.

### Manager

Scoped team/branch Inbox, assignment/reassignment, spam/analytics/AI approvals within scope.

### Team Lead

Own + team queue, scoped assignment/reassignment, notes/mentions/labels, team analytics where permitted.

### Agent

Primarily assigned/permitted conversations; reply, resolve, follow-up, notes, mentions, label apply, quick-reply use, compact customer edit if permitted, own-task approval if allowed; usually no full exports, cross-team Inbox, label administration.

### Restricted

Assigned-only or no-access behavior as configured.

---

# 17. Multi-tenant / branch / number rules

- never combine different business tenants;
- each conversation retains tenant → WABA → WhatsApp Number → Conversation;
- support combined permitted-number view, single-number view, multi-number filter;
- make the active receiving/sending business number explicit, especially when same customer contacts multiple numbers;
- branch scope follows role permissions;
- assignment list respects tenant → branch → department/team → eligible agent;
- do not show unreachable users;
- template picker only shows templates eligible for active number/account/language/status;
- branch/number-specific configuration may include business hours, SLA, auto replies, auto assignment, agents, escalation, but hierarchy is still a product decision.

---

# 18. Responsive architecture

## Desktop

Three-column workspace:

1. Conversation List
2. Conversation Detail
3. Customer Context

Customer panel may collapse on narrower desktop widths.

## Tablet

Two-column:

1. Conversation List
2. Conversation Detail

Customer context opens as drawer.

## Mobile

Sequential:

`Conversation List → Conversation Detail → Customer Drawer / Actions`

Global navigation adapts to mobile CRM navigation. Mobile versions of filters, customer context, new chat, assignment, templates, etc. become sheets/pages as appropriate.

---

# 19. Core UX principle

The Inbox must optimize for:

`SEE WHAT NEEDS ATTENTION`

→ `OPEN THE CUSTOMER`

→ `UNDERSTAND CONTEXT`

→ `TAKE THE RIGHT ACTION`

→ `SET OWNERSHIP / NEXT ACTION`

→ `CLOSE OR FOLLOW UP`

An agent should not need to navigate through multiple CRM modules for an ordinary conversation, but Inbox must not duplicate deeper configuration/administration.

---

# 20. Final QA contract

Before marking complete, audit:

- 24 screen/state IDs `INB-S01`–`INB-S24`;
- 38 flows `INB-F01`–`INB-F38`;
- 10 E2E workflows;
- all cross-module handoffs;
- role/permission behavior;
- tenant/branch/number scope;
- overlays and close/cancel/success/error behavior;
- loading/empty/error/disconnected/response-window/presence/spam/bot/AI/bulk states;
- responsive desktop/tablet/mobile behavior;
- message status detail S22, failure detail S23, restricted state S24;
- no configuration duplication;
- no production backend work;
- shared component compatibility.

Automatically fix every FAIL that can be resolved from this specification. Leave only genuinely decision-dependent items explicit.
