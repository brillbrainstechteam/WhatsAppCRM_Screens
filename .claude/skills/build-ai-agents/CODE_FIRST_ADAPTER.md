# AI Agents Module — Code-First Adapter

## 1. Canonical routes

### AIA-S01 Agents Library

Base:
`/ai-agents`

Views:
- `/ai-agents?view=all`
- `/ai-agents?view=draft`
- `/ai-agents?view=ready-to-test`
- `/ai-agents?view=active`
- `/ai-agents?view=paused`
- `/ai-agents?view=inactive`

States:
- `/ai-agents?state=loading`
- `/ai-agents?state=empty`
- `/ai-agents?q=support&state=no-results`
- `/ai-agents?role=owner`
- `/ai-agents?role=manager`
- `/ai-agents?role=viewer`
- `/ai-agents?state=permission-denied`

Create:
`/ai-agents/new?step=purpose`

### AIA-S02 Agent Setup / Detail

Base:
`/ai-agents/:agentId`

Setup steps/tabs:
- `?tab=purpose`
- `?tab=knowledge`
- `?tab=safety`
- `?tab=versions`
- `?tab=activity`

Creation:
- `/ai-agents/new?step=purpose`
- `/ai-agents/new?step=knowledge`
- `/ai-agents/new?step=safety`
- `/ai-agents/new?step=test`
- `/ai-agents/new?step=activate`

Knowledge states:
- `?tab=knowledge&state=processing`
- `?tab=knowledge&state=failed`
- `?tab=knowledge&drawer=source&sourceId=kb_001`

Safety states:
- `?tab=safety&state=missing-handover`
- `?tab=safety&state=restricted-topic`
- `?tab=safety&state=sensitive-approval`
- `?tab=safety&state=integration-unavailable`

Activation:
- `?modal=activate`
- `?modal=activate&state=blocked`
- `?modal=activate&state=success`
- `?modal=pause`
- `?modal=deactivate`
- `?modal=delete`

Versions:
- `?tab=versions`
- `?tab=versions&modal=rollback&version=v2`

Activity:
- `?tab=activity`
- `?tab=activity&event=approval`
- `?tab=activity&event=handover`

### AIA-S03 Test Lab

Base:
`/ai-agents/:agentId/test`

States:
- `?view=cases`
- `?view=simulator`
- `?view=simulator&state=running`
- `?view=simulator&state=passed`
- `?view=simulator&state=failed`
- `?view=simulator&case=restricted-topic`
- `?view=simulator&case=sensitive-action`
- `?view=simulator&case=handover`
- `?drawer=sources&runId=run_001`
- `?modal=correction&feedback=incorrect`

### AIA-S04 Usage & Cost

`/ai-agents/usage`

States:
- `?period=this-month`
- `?agent=agent_support`
- `?state=threshold-warning`
- `?state=cost-unavailable`

### Shared Agent Picker

Prototype host:
- `/ai-agents/picker?source=automation&flowId=flow_001&nodeId=ai_handoff_01`

Only show eligible/active agents.

## 2. Domain

```ts
type AgentLifecycleStatus =
  | 'draft'
  | 'ready_to_test'
  | 'tested'
  | 'active'
  | 'paused'
  | 'inactive';

type AutonomyPreset =
  | 'conservative'
  | 'balanced'
  | 'more_autonomous';
```

Track separately:
- lifecycleStatus
- testedAt
- changedSinceTest
- hasBlockingSafetyIssues

## 3. Readiness resolver

Create one deterministic readiness helper.

Inputs:
- purpose complete
- knowledge ready
- safety configured
- handover configured
- data access reviewed
- required tests passed
- changed since test
- critical issues

Outputs:
- readyToTest
- readyToActivate
- blocking reasons
- fix destinations

Do not scatter activation rules across screens.

## 4. Knowledge fixtures

Create:
- FAQ ready
- PDF processing
- spreadsheet ready
- website ready
- failed source
- outdated source

No real ingestion.

## 5. Test fixtures

Required standard tests:
- approved FAQ
- unknown → handover
- restricted topic
- sensitive action approval
- missing integration
- explicit human request
- source reference

Track:
- expected behavior
- result
- sources
- actions
- approval/handover
- reviewer feedback

## 6. Safety fixtures

Create:
- balanced normal agent
- missing handover
- restricted topic trigger
- sensitive quotation approval
- integration unavailable
- masked-data state

## 7. Usage fixtures

Use deterministic metrics:
- usage units
- estimated cost
- period
- threshold
- warning state

Do not pretend estimated cost is provider-authoritative.

## 8. Cross-module

Use existing routes/components where possible:
- Inbox handover
- Contacts data access
- Catalogue/Orders
- Calling context
- Automation Agent Picker
- Team & Access
- Settings/Integrations

Preserve:
- agentId
- flowId
- nodeId
- contactId
- conversationId
- source
- returnTo
