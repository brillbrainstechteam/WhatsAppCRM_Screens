# Inbox Autonomous Build Batches

Execute sequentially. Do not ask for confirmation between batches. Update `docs/build-status/inbox.md` after every batch.

---

# Batch 0 — Inspect Existing App + Inbox Foundations

## Goal

Prepare Inbox-specific architecture without changing the global CRM design language or building unrelated modules.

## Required work

1. Inspect:
   - `CLAUDE.md`;
   - `package.json` scripts;
   - `src/routes/AppRoutes.tsx` and navigation;
   - existing `src/modules/inbox/InboxPage.tsx` placeholder;
   - global shell/scope hooks;
   - shared design-system components;
   - representative Contacts/Dashboard patterns for compatibility only.
2. Confirm actual existing route conventions and map `/inbox` + `/inbox/analytics` without breaking other routes.
3. Establish Inbox types, selectors/state helpers, deterministic mock data, and role/scope model.
4. Build/reuse foundational Inbox components needed by later batches:
   - workspace shell/layout;
   - quick-view control;
   - conversation row/list;
   - conversation header;
   - message bubble/history shell;
   - composer shell;
   - response-window badge/banner;
   - SLA/needs-reply signal;
   - assignee/availability display;
   - customer-context shell;
   - internal note/event visual treatment.
5. Implement stable mock scenarios for:
   - normal active conversation;
   - unknown customer;
   - expired response window;
   - expiring response window;
   - failed message;
   - bot-owned conversation;
   - spam conversation;
   - unassigned conversation;
   - overloaded/unavailable assignee;
   - AI suggested task.
6. Create/initialize `docs/build-status/inbox.md` if absent.
7. Run available build/typecheck checks.

## Do not yet

- build every overlay;
- build analytics;
- build Settings configuration;
- implement production messaging/real-time logic.

## Completion evidence

Record:

- reused vs added shared components;
- canonical Inbox route(s);
- mock scenario IDs;
- build/typecheck result.

---

# Batch 1 — Core Workspace, Search, Filters, Sorting

## Screen IDs

`INB-S01`, `INB-S02` baseline, `INB-S03`, `INB-S04`

## Flow IDs

`INB-F01`–`INB-F06`

## Required work

### S01 Unified Inbox Workspace

Build the full desktop operational shell:

- persistent global CRM nav;
- workspace/WhatsApp-number context;
- quick views;
- contact/message search switch;
- sort;
- filters and active filter chips;
- conversation list;
- selected conversation detail area;
- customer context area;
- SLA/response-window signals;
- New Chat entry.

Conversation rows must include source-required identity/status/assignee/unread/latest-message/time signals.

### S02 baseline Conversation Detail

Selecting a row renders:

- customer + active business number;
- assignee;
- status;
- labels;
- bot/human state;
- response window;
- chronological message history;
- composer shell;
- customer-context shell.

Mark-read prototype behavior follows source default after content renders.

### S03 Search Results

Implement:

- contact search;
- message search;
- message snippets with highlighted match;
- exact message focus on selection;
- no-results actions.

### S04 Advanced Filters

Implement all required filter dimensions, apply, individual clear, reset all, active chips, filter-empty state.

### Sort

Implement four canonical sort choices without resetting filters.

### Responsive baseline

- desktop 3-column;
- tablet 2-column + customer drawer;
- mobile list → detail structure.

## QA

Verify Owner/Admin, Manager, and Agent default quick-view behavior can be demonstrated without duplicating entire pages.

---

# Batch 2 — Messaging, Composer, Templates, Quick Replies, Attachments

## Screen IDs

`INB-S02` messaging completion, `INB-S11`, `INB-S12`, `INB-S13`, `INB-S17`, `INB-S22`, `INB-S23`

## Flow IDs

`INB-F11`–`INB-F18`

## Required work

### Active response window

- free-form composer enabled;
- text/emoji support at prototype level;
- sending → sent → delivered → read deterministic states;
- contextual reply to a specific message;
- message status action to S22.

### Expiring window

- visible countdown/urgency signal;
- free-form remains available.

### Expired window

- free-form disabled;
- source explanation shown;
- Choose Template becomes primary.

### S11 Template Picker

- approved templates only for active number/account/language/status;
- search/filter;
- preview;
- variables/sample values;
- missing-variable/ineligible/unavailable states;
- send updates history/status mock state.

### S12 Quick Replies

- category/language/scope;
- slash/CTA entry;
- insert-and-edit default;
- variable resolution;
- optional direct-send represented only as configured/permission state.

### S13 Attachments / Catalogue

- image/video/document tabs/actions;
- validation + preview;
- catalogue/product/collection selection as external data source;
- no catalogue administration.

### S17 Forward Message

- destination conversation picker;
- permission/access/privacy validation states;
- confirmation.

### S22 Message Status Detail

Sent/delivered/read/failed timestamps.

### S23 Failure Detail

Simple failure reason + Retry/corrective action. Failed UI must be recoverable.

## QA

Check free-form/template behavior cannot contradict response-window state. No hard-coded Meta policy calculations.

---

# Batch 3 — Ownership, Status, Follow-up, Labels, Collaboration

## Screen IDs

`INB-S05`, `INB-S06`, `INB-S07`, `INB-S14`

## Flow IDs

`INB-F07`–`INB-F10`, `INB-F19`–`INB-F25`

## Required work

### S05 Assign/Reassign

- current assignee;
- eligible team/users;
- availability/busy status;
- workload indicator;
- branch/team scoping;
- assignment success state/event;
- reassignment handover reason/note/next action;
- permission hidden/disabled variants.

Do not show unreachable agents.

Agent-unavailable policy remains decision-dependent: show the warning state without claiming a final allow/block product decision.

### Auto-assignment representation

Prototype outcomes/illustration only; do not build production routing engine. If rule explanation is shown, label source's precedence as a prototype/recommended default.

### Active-handler state

Presence warning, not hard lock. Clearly simulated if real presence is not implemented.

### S06 Status & Follow-up

- Open/Pending/Resolved behavior;
- Reopen as transition/event;
- Pending reasons/waiting-on/follow-up/owner where useful;
- Follow-up date/time/owner/note;
- create mock shared Task/Follow-up reference rather than a separate Calling workflow.

### S07 Labels

- apply/remove multi-label;
- list/filter visibility;
- smart-label suggestion with confidence/reason;
- Accept/Reject/Refresh;
- keep contact tags visually/semantically distinct.

### Internal notes / mentions

- composer Reply ↔ Internal Note mode;
- unmistakable internal styling;
- never customer-facing;
- @mention notification mock;
- handover context preserved.

### S14 Activity

Timeline for assignment/status/labels/notes/handoff/task events.

## QA

Verify lifecycle defaults, label-vs-tag distinction, and role scope.

---

# Batch 4 — Customer Context, New Chat, Bulk, Spam, Handoff, AI Tasks

## Screen IDs

`INB-S08`, `INB-S09`, `INB-S10`, `INB-S15`, `INB-S16`, `INB-S18`, `INB-S19`

## Flow IDs

`INB-F26`–`INB-F36`

## Required work

### S08 Customer Information

- high-use profile/contact fields;
- contact tags;
- contact owner vs conversation assignee distinction;
- lead status;
- previous conversations;
- order/product/payment context;
- permitted compact edits;
- View Full Customer → existing Contacts Customer 360 route with return context.

### S09 Save / Update Customer

- unknown WhatsApp number prefilled;
- name + optional data;
- duplicate decision using Contacts behavior;
- link existing or mock create Contact;
- remain in conversation context.

### S10 Start New Chat

- search existing Contact;
- active window → conversation composer;
- inactive → S11 template picker;
- no Contact → S09 → continue.

### S15 Bulk Mode

- selection toolbar;
- Assign, Resolve, Follow-up, Labels, Save Unknown;
- optional Spam only for permitted role/policy;
- partial success counts and failed-item review.

### S16 Spam

- Mark Spam and Remove Spam confirmation;
- Spam quick view;
- restricted normal actions;
- conversation spam distinct from contact communication restriction.

### S18 Bot/Human Handoff

- Phase-2 feature-gated modal;
- agent/team, reason, note;
- context retained;
- event logged;
- no automation builder.

### Automated replies

Display/label mock automated welcome/out-of-office/delay/keyword/fallback messages in history. Configuration external.

### S19 AI Suggested Tasks

- suggestion fields + source-message evidence;
- Approve;
- Edit & Approve;
- Reject;
- agent/team approval permissions;
- human approval mandatory for MVP;
- task created/notification/activity mock states;
- AI generation failure never blocks Inbox.

### Notification deep links

Demonstrate notification → exact conversation for new message, assignment, reassignment, mention, SLA warning, task.

## QA

Verify no Contacts/Automation/Team configuration duplicated inside Inbox.

---

# Batch 5 — Analytics, Permissions, Roles, Edge States, Responsive Completion

## Screen IDs

`INB-S20`, `INB-S21`, `INB-S24` plus all system/edge states

## Flow IDs

`INB-F37`, `INB-F38`

## Required work

### S20 Inbox Analytics

Implement operational Inbox analytics with realistic deterministic data:

- total;
- responded;
- resolved;
- resolution without human response;
- first response;
- first automated response where shown;
- first human response;
- agent response;
- resolution time;
- unresolved;
- agent performance;
- automation usage.

Filters: date, event, contact tag, conversation label, team member.

Do not create a full Reports warehouse.

### S21 Export

CSV/Excel options + permission check + audit confirmation state. Keep conversation-content export separate conceptually.

### S24 restricted system state

Implement hide vs disable behavior and stale/deep-link permission-denied state.

### Role presets

Validate at least:

- Owner/Super Admin;
- Admin;
- Manager;
- Team Lead;
- Agent;
- Restricted.

Sensitive cross-team/full analytics/export capabilities must not leak through counts/content.

### Required edge states

Implement/verify:

- Inbox loading;
- history loading;
- empty Inbox;
- empty quick view;
- no search result;
- simulated real-time update;
- send lifecycle/failure;
- disconnected WhatsApp number;
- expiring response window;
- expired response window;
- unavailable assignee;
- simultaneous handler;
- partial bulk success;
- permission denied;
- spam;
- bot-owned/waiting handoff;
- AI task processing/failure.

### Multi-number / multi-tenant

- active number identity explicit;
- same customer on multiple numbers remains separate conversation threads;
- combined permitted-number view exists;
- branch/team/number filters respect scope;
- template eligibility follows active sending context.

### Responsive completion

Verify desktop/tablet/mobile source behavior, not just CSS shrinkage.

---

# Batch 6 — Cross-Module Wiring + Full Source Audit + Auto-Fix

## Goal

Make the module fully connected, auditable, and ready for Figma capture.

## Required work

### Cross-module destinations

Wire contextual links to actual existing routes/placeholders for:

- Contacts / Customer 360;
- Calling / follow-up;
- Templates;
- Catalogue & Orders;
- Payments destination if present;
- Team & Access;
- Automation;
- Reports;
- Settings / Inbox configuration.

Preserve Inbox context and return path where possible.

### Full screen audit

Produce/update an internal table:

`ID | EXISTS | CORRECT SURFACE TYPE | REQUIRED CONTENT | PRIMARY ACTION | CLOSE/BACK | STATES | DESTINATION | RESULT`

for **INB-S01 through INB-S24**.

Pay special attention to S22, S23, S24.

### Flow audit

Audit **INB-F01 through INB-F38**.

### E2E audit

Audit **INB-E2E-01 through INB-E2E-10**.

### Cross-cutting audit

Verify:

- module boundaries;
- role/permissions;
- hide vs disable;
- tenant/branch/number context;
- response-window behavior;
- contact-owner vs conversation-assignee distinction;
- labels vs tags;
- shared task/follow-up concept;
- phase-2 feature gating;
- source evidence on AI tasks;
- message states/failure recovery;
- responsive behavior;
- no backend/API scope creep;
- shared-component compatibility.

### Auto-fix rule

Do not merely report source-supported FAILs. Automatically fix every FAIL that can be resolved from the specification and repository, rerun checks, and stop only when remaining items are genuinely decision-dependent or externally blocked.

### Final checks

Run repository-equivalent build/typecheck/lint/verification commands that exist.

### Figma manifest

Create `docs/figma/inbox-capture-manifest.md` using the strategy in `CODE_FIRST_ADAPTER.md`.

### Final status

Mark Inbox COMPLETE only after QA passes.
