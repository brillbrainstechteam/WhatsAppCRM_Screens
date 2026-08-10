# Flow Builder / Automation — Simplified Generation Specification

## 1. Product purpose

Automation lets SME teams create repeatable customer workflows without technical help.

The first prototype should prove four things:

1. A user can start quickly.
2. A user can understand the canvas.
3. A user can test safely.
4. A user can publish without obvious workflow mistakes.

## 2. Primary information architecture

Only three primary surfaces:

### AUT-S01 — Automation Library
All flows and operational lifecycle management.

### AUT-S02 — Starter Flow Gallery
Starting point for new automation.

### AUT-S03 — Flow Builder
The visual canvas and all contextual editing/testing/publishing.

Everything else is an overlay, drawer, panel, tab or state.

## 3. AUT-S01 Automation Library

Header:
- Journeys / Automation
- New Flow

Summary/filter:
- All
- Draft
- Testing
- Live
- Paused
- Inactive

Search/filter:
- name
- status
- type/use case
- owner
- WhatsApp account/number where relevant

Flow card/list:
- name
- short purpose
- status
- Tested / Not tested badge
- trigger summary
- owner
- last updated
- published version / draft indicator
- warning/error indicator where relevant

Actions:
- Open/Edit
- Clone
- Test
- Go Live
- Pause/Resume
- Versions
- Archive
- Delete according to permission

Do not make separate pages per lifecycle status.

## 4. AUT-S02 Starter Gallery

New Flow opens here first.

Starter tiles:
1. Lead Capture & Qualification
2. Catalogue / Quotation Request
3. Appointment / Event Registration
4. Order Confirmation & Payment Reminder
5. Dispatch / Delivery Update
6. Feedback & Support Escalation
7. Minimal Flow

Each tile:
- business goal
- small flow preview
- channels/capabilities needed
- Use This Flow

Using a starter:
- clones it into tenant draft
- opens AUT-S03

Minimal Flow:
Start → Message → End

Do not present a totally empty canvas on first open.

## 5. AUT-S03 Builder layout

Recommended desktop layout:

### Top bar
- flow name
- Draft/Live status
- Tested badge
- Save state
- Undo/Redo if existing canvas library supports it
- Test
- Validate
- Go Live

### Left palette
Basic open by default.
Advanced collapsed.

### Center
Canvas.

### Right contextual panel
Node configuration OR validation/test/activity depending current action.

Avoid opening a new page whenever user selects a node.

## 6. Basic palette

### Send Message
Modes:
- Text
- Media
- Approved Template
- Interactive Message

Optional capability references:
- Product/Catalogue
- WhatsApp Flow
- Payment

### Ask Question
- open text
- single select
- multi-select
- data type
- validation
- invalid-response message
- save answer destination

### Simple Branch
Core:
- selected answer
- reply/no reply
- simple field/tag equality
- fallback

### Delay / Wait
- duration
- until date/time
- business hours
- wait for reply
- deadline
- no-response route

### Update Contact
- field
- tag
- stage
- owner
- priority
- follow-up date

### Human Handover
- team/user/branch
- reason
- preserve conversation

### AI Agent Handoff
- select existing agent
- no agent configuration

### End

## 7. Advanced palette

Collapsed by default.

Core/use-case conditional:
- API Call
- Webhook
- External Integration

Phase 2:
- Advanced Condition
- Random Split
- workload split
- Commerce workflow actions

Unavailable capability:
- show dependency
- Configure Integration / owning-module CTA

## 8. Trigger setup

Use a fixed Start node or entry configuration rather than many trigger nodes scattered on canvas.

Core choices:
- first/customer message
- keyword/phrase
- campaign reply/button
- contact created
- tag/stage/field change
- date
- relative date

Advanced placeholders:
- Sheets
- API/webhook
- ecommerce/payment event
- ad integration

At save:
check duplicate live trigger collision.

## 9. Simple branching

Core:
- branch by selected question answer
- reply vs no reply
- field/tag exact simple match
- fallback/otherwise

Require fallback.

Phase 2:
- AND/OR groups
- nested logic
- complex activity/history criteria
- random/split

## 10. Session-aware send validation

For send after delay/wait:
- detect potential session-window risk;
- attach issue to relevant nodes;
- suggest/use approved-template fallback where configured.

Nudge copy should remain policy-safe and simple.

## 11. Test Mode

Open right-side Test panel.

Functions:
- test contact/number fixture
- Start Test
- simulated inbound reply
- step-by-step path trace
- current node highlight
- message preview
- CRM field/tag updates preview
- validation/failure display

Successful complete run:
- set lastTestedAt
- show Tested badge

Changing flow after last test:
- return to Not tested or "Changed since last test" state.

## 12. Validation panel

Groups:

### Errors
- disconnected
- incomplete
- missing content
- no next node
- missing branch fallback
- trigger conflict
- obvious loop
- required integration missing
- invalid required configuration

### Warnings
- session-window risk where fallback exists
- flow not tested
- optional field fallback
- capability caveat

Click issue:
- select node
- center it in canvas
- open its config
- show issue inline

## 13. Publish

Go Live:
1. run validation
2. block critical errors
3. if untested, show confirmation interrupt
4. if approval required, Send for Approval
5. otherwise publish

Publish modal:
- Live now
- optional scheduled start
- optional stop

On publish:
- create version snapshot
- status Live

## 14. Versions

Builder tab/drawer:
- version
- actor
- timestamp
- status
- note

Current:
- Draft version
- Published version

Rollback:
- confirmation
- restore older version as a new draft/publish candidate

Do not build code-diff style UI.

## 15. Pause / resume / inactive

Live → Pause.
Paused → Resume.
Inactive is non-running/archived operational state as defined by product fixture.

Delete:
permission controlled + confirmation.

Do not erase audit/version history in prototype.

## 16. Activity / audit

Builder tab/panel:
- created
- edited
- tested
- published
- paused/resumed
- rollback
- actor
- timestamp

Export action if permitted.

No separate audit-management application.

## 17. Error deep-link state

System/admin alert should land on:

`/automation/:flowId?node=<nodeId>&panel=validation&issue=<issueId>`

Builder:
- centers node
- selects node
- opens validation/config
- displays plain-language issue

## 18. Cross-module ownership

### Templates
Approved template picker.

### Contacts
Existing fields/tags/stage/owner.
No field administration.

### Inbox
Human handover target/context.
No Inbox recreation.

### Campaigns
Campaign reply/button triggers.

### Catalogue & Orders
Product/order references.

### AI Agents
Agent selector only.

### Settings / Integrations
credentials/connections.

### Team & Access
permission administration.

## 19. Phase 2

Defer full:
- advanced conditional builder
- random/split routing
- step-level analytics
- drop-off analytics
- runtime active-customer inspector
- conversion analytics
- full commerce journey logic

May show labelled placeholder tabs/nodes only.

## 20. Data model

### AutomationFlow
- id
- tenantId
- name
- purpose/useCase
- owner
- status
- testedAt
- changedSinceTest
- currentDraftVersionId
- publishedVersionId
- trigger
- nodes
- edges
- createdAt
- updatedAt

### FlowNode
- id
- type
- position
- config
- validation issues
- notes

### FlowVersion
- id
- flowId
- number
- snapshot
- createdBy
- createdAt
- publishedAt

### FlowTestRun
- id
- flowId
- versionId
- startedAt
- completedAt
- path
- simulated contact
- resulting field/tag changes
- errors

### FlowAuditEvent
- flowId
- actor
- action
- timestamp
- concise detail

## 21. Important defaults

- Starter-first, never intimidating blank canvas.
- Basic palette open, Advanced collapsed.
- Simple branching in Core; advanced routing Phase 2.
- AI Agent is one handoff block only.
- Integration credentials stay outside builder.
- Tested state is automatic.
- Changed-after-test invalidates trust signal.
- Critical errors block publish.
- Untested flow gets soft publish interruption.
- Version rollback stays simple.
- Analytics remains Phase 2.
