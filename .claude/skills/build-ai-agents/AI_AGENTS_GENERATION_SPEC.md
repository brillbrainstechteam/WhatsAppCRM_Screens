# AI Agents Module — Simplified Generation Specification

## 1. Product purpose

AI Agents gives the business a controlled way to configure an AI role that can use approved business knowledge and permitted CRM context.

The first prototype is not about maximizing autonomous AI features.

It must prove:
1. the agent has a clear job;
2. the agent only sees approved data;
3. the agent knows when not to answer;
4. the agent can hand over safely;
5. the business can test it;
6. the business can audit what happened;
7. the business can see basic usage/cost before activation.

## 2. Primary information architecture

Four primary surfaces:

### AIA-S01 — Agents Library
All agents and lifecycle management.

### AIA-S02 — Agent Setup / Detail
Guided configuration and ongoing editing.

### AIA-S03 — Test Lab
Controlled testing before activation.

### AIA-S04 — Usage & Cost
Basic usage, estimated cost and threshold alerts.

No separate primary pages for:
- Knowledge
- Safety
- Handover
- Versions
- Audit
- Data access

These live as tabs/steps/panels within AIA-S02.

## 3. Agent lifecycle

Recommended prototype lifecycle:
- Draft
- Ready to Test
- Tested
- Active
- Paused
- Inactive

Separate:
- Has blocking safety issues
- Changed since last test

Do not overload one status with both lifecycle and trust state.

## 4. AIA-S01 Agents Library

Header:
- AI Agents
- Create Agent

Summary filters:
- All
- Draft
- Ready to Test
- Active
- Paused
- Inactive

Search/filter:
- name
- use case
- owner
- status
- team/branch scope where permitted

Card/list:
- agent name
- role/use case
- lifecycle status
- Tested / Changed since test
- knowledge readiness
- safety readiness
- handover readiness
- last updated
- usage alert indicator

Actions:
- Open
- Test
- Activate
- Pause/Resume
- Clone
- Deactivate
- View Usage
- Delete where permitted

Create opens guided setup, not a blank technical configuration page.

## 5. AIA-S02 Guided Setup / Detail

Use a stepper for first creation and tabs for later editing.

Steps:
1. Purpose
2. Knowledge
3. Safety & Handover
4. Test
5. Activate

### Purpose
Fields:
- Agent name
- Use case
- Objective
- Responsibilities
- Instructions / business rules
- Tone / communication style
- Supported languages

Starter use cases:
- Sales
- Support
- Lead Qualification
- Order Assistance
- Appointments
- Custom

The role templates are starting points only.

### Knowledge
Source types:
- FAQ/manual entry
- document/PDF
- spreadsheet
- approved website page

Source rows:
- name
- type
- processing status
- last updated
- allowed agent scope
- actions

States:
- Processing
- Ready
- Failed
- Outdated

Actions:
- Add
- Preview
- Replace
- Remove

### Safety & Handover
Sections:
- answer autonomy
- sensitive actions
- restricted topics
- data access
- sensitive-data protection
- human handover destination
- failure behavior

### Test
Link/open AIA-S03 while preserving agent context.

### Activate
Readiness checklist:
- Purpose complete
- Knowledge ready
- Safety configured
- Data access reviewed
- Handover configured
- Required tests passed

Blocking items link back to exact setup section.

## 6. Safety configuration

### Answer autonomy
Use understandable presets:
- Conservative
- Balanced
- More Autonomous

Explain:
- when AI can answer
- when human approval is required
- when handover happens

Do not expose arbitrary "confidence 0.73" controls without a real calibrated confidence model.

### Sensitive actions
Toggle/configure approval requirement for:
- quotation
- discount
- payment commitment
- refund
- sensitive/custom commitment

Default:
require approval.

### Restricted topics
Simple list + examples.

### Data access
Module/data access checkboxes:
- Contact details
- Conversation history
- Catalogue/products
- Orders/payment status
- Calling context
- selected custom CRM fields

Default least privilege.

### Masking
Protected data categories can be marked:
- unavailable to agent
- visible only when role permission allows

Prototype only.

### Failure
When required information/tool unavailable:
- do not fabricate
- hand over / ask human
- record reason

## 7. Human Handover

Mandatory.

Fields:
- default team/department
- optional branch/user
- outside-hours fallback
- no-eligible-agent fallback

Handover summary preview:
- conversation summary
- collected customer details
- reason
- recommended next action

Actions:
- Open Inbox handover preview
- change route target

Return to AI:
simple `Resume AI handling` state after human marks intervention complete.

## 8. AIA-S03 Test Lab

Header:
- agent
- current draft version
- current readiness

### Standard Test Cases
Rows:
- case
- sample customer message
- expected behavior
- latest result
- pass/fail

Recommended initial tests:
1. Approved FAQ answer
2. Unknown answer → handover
3. Restricted topic → refuse/handover
4. Sensitive quotation/discount → approval
5. Missing integration/data → safe stop
6. Human requested → handover
7. Source reference available

### Conversation simulator
- test customer
- sample conversation
- agent response
- source(s)
- action(s)
- approval/handover state

### Evaluation
- Pass
- Fail
- Helpful
- Incorrect
- Incomplete
- reviewer note

Approved correction:
- creates reviewable correction/knowledge change
- not immediate autonomous retraining

Successful required test suite:
- agent becomes Tested/eligible for activation if other readiness checks pass

Any meaningful change to instructions/knowledge/safety:
- mark Changed since last test
- activation should require re-test where configured

## 9. Sources and auditability

For generated-answer fixture:
show internal source references:
- source name
- location/page/section where available
- source type

Audit timeline:
- reply generated
- source used
- tool/action requested
- approval requested
- approval granted/rejected
- handover
- correction

Do not expose raw chain-of-thought.

## 10. Versions

Tabs/panel in Agent Detail.

List:
- Draft vN
- Active vN-1
- prior versions

Metadata:
- actor
- created
- tested
- activated
- reason/note

Rollback:
- restore older version into a new Draft
- require Test again before activation

## 11. AIA-S04 Usage & Cost

Module-level overview + agent filter.

Show:
- total usage fixture
- estimated cost
- usage by agent
- usage trend
- configured monthly alert threshold
- threshold reached state

Actions:
- View Agent
- Edit Alert Threshold

Do not build per-team/per-user budget administration.

## 12. Activation

Activate modal:
- readiness summary
- critical blockers
- current tested version
- handover destination
- allowed data scope

If blocker:
cannot activate.

If all pass:
Activate Agent.

Pause:
stops new AI handling in prototype.

Deactivate:
moves agent to inactive without deleting setup/history.

Delete:
permission controlled and separate from deactivate.

## 13. Automation integration

Shared Agent Picker:
- active/eligible agents
- agent role
- supported use case/language
- handover scope
- select

Return:
- agentId
- flowId
- nodeId
- returnTo

No agent configuration inside Automation.

## 14. Phase 2 capability previews

These may appear as `Coming next` or capability cards on Agent Detail:
- Conversation Agent
- Lead Qualification
- Sales Assistance
- Support Agent
- Calling assistance
- Content Drafting
- Flow Generation / Flow Review

Do not build their runtime workflows in first prototype.

Exception:
A tiny deterministic preview can illustrate what the configured agent would eventually do, but it must not become a full module surface.

## 15. Phase 3

Defer:
- daily management brief
- workload intelligence
- opportunity detection
- quality coaching
- flow-performance recommendations
- granular team/user budgets

## 16. Explicit exclusions

Do not add:
- Campaign AI optimisation
- generic "Ask CRM anything"
- trigger recommendations
- separate call-coaching product
- standalone transcription engine
- standalone Brand Voice
- automation drop-off analytics

## 17. Data extraction

Future preview behavior:
- AI suggests field updates
- human reviews
- accepted values save to Contacts

Never silently overwrite CRM fields by default.

## 18. Domain model

### AiAgent
- id
- tenantId
- name
- useCase
- objective
- responsibilities
- instructions
- tone
- supportedLanguages
- lifecycleStatus
- testedAt
- changedSinceTest
- activeVersionId
- draftVersionId
- owner
- scope

### KnowledgeSource
- id
- agentId / allowedAgents
- type
- name
- status
- updatedAt
- metadata

### AgentSafetyPolicy
- autonomyPreset
- sensitiveActions
- restrictedTopics
- dataAccess
- maskingRules
- failurePolicy
- handoverTarget

### AgentTestCase
- id
- name
- sampleInput
- expectedBehavior
- required
- latestResult

### AgentTestRun
- id
- agentId
- versionId
- messages
- actions
- sources
- approvalEvents
- handoverEvents
- result
- reviewerFeedback

### AgentVersion
- id
- agentId
- number
- snapshot
- createdBy
- createdAt
- activatedAt

### AgentAuditEvent
- id
- agentId
- actor
- action
- sourceRefs
- approvalState
- timestamp
- detail

### AgentUsageSummary
- agentId
- period
- usageUnits
- estimatedCost
- alertThreshold
- thresholdState
