---
name: build-ai-agents
description: Autonomously build or resume the simplified AI Agents module of the WhatsApp CRM React prototype from the normalized requirements, preserving the shared CRM shell and deterministic routes/states.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build AI Agents Module

Invoke explicitly with:

`/build-ai-agents`

You are the autonomous implementation orchestrator for the **AI Agents** module of the existing multi-module WhatsApp CRM React prototype.

Do not start another module.

## Source-of-truth order

Read before implementation:

1. repository root `CLAUDE.md`
2. `.claude/skills/build-ai-agents/AI_AGENTS_GENERATION_SPEC.md`
3. `.claude/skills/build-ai-agents/SIMPLIFICATION_DECISIONS.md`
4. `.claude/skills/build-ai-agents/CODE_FIRST_ADAPTER.md`
5. `.claude/skills/build-ai-agents/BATCHES.md`
6. `.claude/skills/build-ai-agents/SOURCE_COVERAGE_AUDIT.md`
7. `docs/build-status/ai-agents.md`
8. current repository, routes, shared CRM shell and completed modules

The normalized spec preserves the uploaded requirement's functional intent but intentionally narrows the first prototype to the **trust and control layer that must exist before a customer-facing agent can safely go live**.

## Core product principle

AI Agents is not another visual automation canvas.

Automation is:
**connect fixed steps in a defined sequence**

AI Agents is:
**define a role, knowledge, permissions and safety boundaries, test it, then activate it**

The only Automation integration is:
`Hand off to AI Agent → choose an existing agent`

Everything about agent behavior is configured here.

## First-prototype primary surfaces

Build four primary surfaces only:

1. **Agents Library**
2. **Agent Setup / Detail**
3. **Test Lab**
4. **Usage & Cost**

Use tabs, drawers and modals for:
- Knowledge
- Safety
- Handover
- Data access
- Versions
- Audit
- Source detail
- Activation
- Pause/deactivate

Do not create a separate page for every requirement group.

## First-prototype scope

Build the mandatory trust foundation:

- create/edit agent
- role/objective/responsibilities
- instructions + tone + languages in one configuration
- knowledge-source management
- data/module access permissions
- confidence/approval thresholds
- restricted topics / sensitive-response rules
- human handover configuration
- safe-stop behavior
- Test Lab
- standard test cases
- expected-answer / expected-behavior validation
- source references
- helpful / incorrect / incomplete feedback
- simple approved-correction loop
- version history + rollback
- complete activity/audit history
- basic usage + estimated cost visibility
- admin threshold alert
- activate / pause / deactivate

Do not fully implement Phase 2 or Phase 3 intelligence in the first skill.

## Mandatory before activation

A customer-facing agent cannot be activated in the prototype until:

- role/instructions are complete
- at least one approved knowledge source exists, unless the agent type explicitly requires none
- safety policy exists
- human handover destination exists
- data access has been reviewed
- required standard test cases have passed
- no critical safety issue remains

This is a true safety gate, unlike a merely optional onboarding checklist.

## Agent setup should be guided, not technical

Use a simple guided sequence:

1. Purpose
2. Knowledge
3. Safety & Handover
4. Test
5. Activate

Do not expose:
- model selection
- temperature
- system prompt jargon
- retrieval tuning
- embeddings
- vector database settings
- token limits
- low-level tool schemas

unless the repository later contains an explicit admin requirement.

## Agent Purpose

Keep:
- agent name
- use case / role
- objective
- responsibilities
- instructions / business rules
- tone / style
- supported languages

Do not create a separate "Brand Voice" screen.

## Knowledge

Core source types:
- FAQ / manual entry
- document/PDF
- spreadsheet
- approved website page

Each source:
- name
- type
- status
- last updated
- allowed agent(s)
- source preview
- remove/replace

Prototype only:
- simulate upload/processing
- deterministic indexed/failed states

Do not build production ingestion/RAG.

## Safety & Control

Keep this visually simple but mandatory.

### Answer policy
- may answer automatically when confidence meets threshold
- otherwise request human approval or hand over

Do not expose fake numeric model-calibration precision if the product has no real confidence source yet.

For prototype, use:
- Conservative
- Balanced
- More Autonomous

with a visible explanation and deterministic threshold semantics behind the fixture.

### Sensitive actions
Always require human approval for configurable actions such as:
- quotation
- discount
- payment commitment
- refund
- other sensitive commitment

### Restricted topics
Simple list:
- topics agent must not answer
- restricted claims / policy-sensitive areas

### Data access
Select allowed CRM areas/data scopes:
- Contact profile
- Conversation history
- Orders/payments
- Catalogue/products
- Calling context
- other permitted module data

Use least privilege by default.

### Sensitive data
- mask or withhold protected fields from the agent unless explicitly permitted

### Safe failure
If:
- required data missing
- integration unavailable
- confidence insufficient
- restricted topic
- sensitive action

then:
- stop safely
- explain handover
- route to human

## Human Handover

Mandatory.

Configuration:
- default team/department
- optional user/branch
- working-hours behavior
- availability fallback

Do not build a complex workforce-routing engine.

Prototype default routing:
1. selected team / department
2. available eligible member
3. fallback queue

Every handover carries:
- conversation summary
- collected details
- reason for handover
- recommended next action
- relevant sources/actions

Return-to-AI is represented as a simple state after human completion; do not build a separate complex re-entry engine.

## Testing

Test Lab is mandatory before activation.

Provide:
- sample conversation runner
- standard test cases
- expected behavior
- pass/fail
- source references
- action history
- handover visibility
- sensitive-action approval visibility

Feedback:
- Helpful
- Incorrect
- Incomplete

Approved correction:
- create a reviewable correction/knowledge update state
- do not automatically retrain or silently modify production behavior

## Versions

Version:
- agent instructions
- knowledge-source associations
- safety configuration

Keep:
- current Draft
- Active version
- simple history
- rollback confirmation

Do not build code-diff or merge tooling.

## Audit

Use one Activity/Audit tab or drawer.

Record:
- created
- edited
- knowledge changed
- tested
- test feedback
- correction approved
- activated
- paused
- deactivated
- rollback
- generated reply/action/source
- human approval
- human correction

Do not build a separate audit application.

## Usage & Cost

Mandatory basic tier.

Show:
- usage by agent
- usage over time
- estimated cost
- configured admin threshold
- alert state

Do not invent exact provider billing formulas.

Use deterministic prototype metrics and clearly label:
`Estimated cost`

If actual provider/LLM billing data is unavailable, do not imply it is authoritative.

Granular per-team/per-user limits are Phase 3.

## Phase 2 deliberate deferrals

Do not fully build these in the first module skill:

- conversation summarisation
- reply suggestions / rewrite / translation
- intent / urgency / sentiment
- extracted CRM updates
- next-action recommendations
- lead qualification/scoring
- product recommendations
- objection handling
- quotation drafting
- personalised follow-ups
- support FAQ runtime assistant
- calling prep / call summary
- content drafting
- automation-flow generation
- flow review suggestions

Represent these, where useful, as:
- agent use-case templates
- capability badges
- future/deferred tabs
- deterministic preview examples

Do not make them part of first-build completion criteria.

## Exception: Automation handoff connectivity

Because the Automation module expects one `Hand off to AI Agent` action:

- expose a reusable Agent Picker pattern
- only show agents in an activatable/active state
- preserve flow/node context
- return selected `agentId`

Do not configure agent behavior inside Automation.

## Phase 3 deliberate deferrals

Do not build:
- manager daily AI summary
- performance/risk intelligence
- opportunity detection
- workload intelligence
- conversation quality coaching
- automatic flow recommendations
- granular user/team AI budgets

These are later manager-intelligence features.

## Things explicitly excluded

Do not reintroduce:
- AI Campaign Intelligence
- generic natural-language BI / "ask anything"
- trigger suggestions
- separate call coaching engine
- standalone call transcription capability
- separate Brand Voice module
- AI automation drop-off analytics already owned by Automation

## Data-extraction safety

When Phase-2 extracted fields are represented in preview:

`AI suggestion → human review → save`

Never:
`AI extracts → silently overwrites CRM`

## Cross-module ownership

Automation:
- chooses existing AI Agent only

Inbox:
- customer conversation, human handover destination, reply approvals

Contacts:
- master contact data and human-reviewed updates

Calling:
- source call record for prep/summary features

Templates:
- draft template generation destination

Campaigns:
- campaign functionality remains Campaigns-owned; do not add AI Campaign Intelligence here

Catalogue & Orders:
- permitted source for product/order context

Team & Access:
- roles/permissions

Settings / Integrations:
- credentials/connections

## Permissions

Represent capabilities such as:
- ai_agent.view
- ai_agent.create
- ai_agent.edit
- ai_agent.test
- ai_agent.activate
- ai_agent.pause
- ai_agent.manage_knowledge
- ai_agent.manage_safety
- ai_agent.view_usage
- ai_agent.view_audit
- ai_agent.approve_sensitive_action
- ai_agent.approve_correction

Do not manage role definitions here.

## Resume logic

1. read `docs/build-status/ai-agents.md`
2. inspect current repository
3. verify completed batches
4. skip completed work
5. resume first incomplete batch

Do not restart from Batch 0 because the Claude session changed.

## Execution loop

For each incomplete batch:
1. inspect existing routes/shared components
2. implement deterministic fixtures/states
3. wire significant CTAs
4. preserve shared CRM shell
5. run typecheck/build/lint if configured
6. fix errors
7. visually verify representative routes where possible
8. update status
9. continue automatically

Do not ask the user to type "continue" between batches.

## Existing-module safety

AI Agents is additive.

Do not redesign Automation, Inbox, Contacts, Calling, Templates, Campaigns or Dashboard.

Use minimal cross-module compatibility changes only.

## Prototype limitations

Do not implement:
- real LLM calls
- real RAG
- real embeddings/vector DB
- real training/fine-tuning
- real model confidence
- real WhatsApp autonomous replies
- real data masking engine
- real cost billing
- real agent runtime
- production approval engine

Simulate deterministic states only.

## Completion criteria

The first AI Agents build is complete when:
- Library works
- guided Setup works
- Knowledge management works
- Safety & Handover works
- Test Lab works
- standard test cases work
- source references work
- feedback/correction states work
- versions/rollback work
- audit works
- usage/cost works
- activation gating works
- pause/deactivate works
- role/permission states work
- Automation Agent Picker works
- mandatory safety failures block activation
- Phase 2/3 capabilities remain deliberate deferrals
- no excluded scope is reintroduced
- build/typecheck passes
- final audit has no unresolved core FAIL

## Final Figma capture output

Create:

`docs/figma/ai-agents-capture-manifest.md`

Include deterministic routes/states, setup steps/tabs, test/safety states, activation blockers, role states, usage alerts, picker state and deferred capability previews.

Do not invoke Figma during build.

## Stop condition

When final audit passes:
- mark AI Agents COMPLETE
- summarize built scope and deferrals
- stop

Do not begin another module.
