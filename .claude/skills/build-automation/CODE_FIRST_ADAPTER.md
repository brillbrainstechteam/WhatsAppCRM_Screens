# Flow Builder / Automation — Code-First Adapter

## 1. Canonical routes

### AUT-S01 Automation Library

Base:
`/automation`

Views:
- `/automation?view=all`
- `/automation?view=draft`
- `/automation?view=testing`
- `/automation?view=live`
- `/automation?view=paused`
- `/automation?view=inactive`

States:
- `/automation?state=loading`
- `/automation?state=empty`
- `/automation?q=payment&state=no-results`
- `/automation?role=owner`
- `/automation?role=manager`
- `/automation?role=agent`
- `/automation?state=permission-denied`

### AUT-S02 Starter Gallery

Prefer:
`/automation/new`

Examples:
- `/automation/new?category=lead`
- `/automation/new?template=lead-qualification`
- `/automation/new?template=minimal`

Using a starter creates a deterministic Draft flow and routes to builder.

### AUT-S03 Builder

Base:
`/automation/:flowId`

Builder states:
- `?panel=node&node=start`
- `?panel=node&node=msg_01`
- `?panel=node&node=question_01`
- `?panel=node&node=branch_01`
- `?panel=node&node=wait_01`
- `?panel=node&node=handover_01`
- `?panel=node&node=ai_handoff_01`

Validation:
- `?panel=validation`
- `?panel=validation&state=errors`
- `?panel=validation&issue=session-risk&node=wait_01`
- `?panel=validation&issue=duplicate-trigger&node=start`
- `?panel=validation&issue=loop&node=branch_01`

Test:
- `?panel=test`
- `?panel=test&state=running`
- `?panel=test&state=complete`
- `?panel=test&state=failed`
- `?panel=test&path=lead-qualified`

Publish:
- `?modal=publish`
- `?modal=publish&state=untested-warning`
- `?modal=publish&state=blocked`
- `?modal=publish&state=success`
- `?modal=publish&approval=required`

Versions/activity:
- `?panel=versions`
- `?panel=versions&modal=rollback&version=v2`
- `?panel=activity`
- `?panel=activity&modal=export`

Lifecycle:
- `?state=live`
- `?state=paused`
- `?modal=pause`
- `?modal=resume`
- `?modal=archive`
- `?modal=delete`

Advanced/unavailable:
- `?panel=node&node=api_01&state=integration-unavailable`
- `?panel=node&node=commerce_01&state=phase-2`
- `?tab=analytics&state=phase-2`

Error deep link:
`/automation/:flowId?node=<nodeId>&panel=validation&issue=<issueId>`

## 2. Suggested module architecture

Follow current repository conventions. Likely reusable pieces:

- AutomationStatusBadge
- TestedBadge
- FlowCard/FlowTable
- StarterFlowCard
- FlowBuilderShell
- BasicPalette
- AdvancedPalette
- FlowCanvas
- FlowNode
- NodeConfigPanel
- SendMessageConfig
- QuestionConfig
- SimpleBranchConfig
- DelayWaitConfig
- UpdateContactConfig
- HandoverConfig
- AiAgentHandoffConfig
- ValidationPanel
- TestRunnerPanel
- PublishModal
- VersionsPanel
- ActivityPanel

Do not force this exact file tree if the repo has established conventions.

## 3. Domain

```ts
type FlowStatus =
  | 'draft'
  | 'testing'
  | 'live'
  | 'paused'
  | 'inactive';

type CoreNodeType =
  | 'start'
  | 'send_message'
  | 'question'
  | 'simple_branch'
  | 'delay_wait'
  | 'update_contact'
  | 'human_handover'
  | 'ai_agent_handoff'
  | 'end';

type AdvancedNodeType =
  | 'api_call'
  | 'webhook'
  | 'external_integration'
  | 'advanced_condition'
  | 'random_split'
  | 'commerce_action';
```

Track:
- testedAt
- changedSinceTest
- draft/published version IDs
- trigger
- nodes/edges
- validation issues

## 4. Canvas implementation

Use the canvas/diagram library already present in the repository if one exists.

If none exists, implement a simple deterministic visual node canvas sufficient for:
- select node
- move/rearrange
- connect nodes
- zoom/fit
- add/delete/copy
- state capture

Do not add a heavy dependency without checking bundle/repo compatibility.

## 5. Validation engine

Create deterministic frontend validation helpers.

Issue fields:
- id
- severity
- nodeId
- title
- plain-language reason
- suggested fix
- blocking

Core checks:
- disconnected
- incomplete
- no next step
- missing fallback
- duplicate trigger
- obvious loop
- session risk
- missing integration
- invalid configuration

## 6. Tested state

Successful full `FlowTestRun`:
- sets `testedAt`
- `changedSinceTest=false`

Any meaningful flow edit:
- `changedSinceTest=true`

Display:
- Tested
- Not tested
or optionally
- Changed since test

Do not allow manual toggling.

## 7. Trigger conflict fixture

Create at least:
- one live flow using keyword `price`
- one draft flow attempting `price`

Validation should name the live conflicting flow.

## 8. Session-risk fixture

Create:
- wait 2 days
- later interactive send
- no template fallback initially

Validation:
- warning/error state
- configure template fallback
- issue resolved

## 9. Cross-module selectors

Use existing shared components/routes where possible:
- Approved Template Picker
- Contacts field/tag selector
- Inbox/team handover target
- AI Agent selector placeholder
- Catalogue/Product selector
- Settings/Integrations

Preserve:
- flowId
- nodeId
- source
- returnTo
