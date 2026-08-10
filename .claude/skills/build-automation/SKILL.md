---
name: build-automation
description: Autonomously build or resume the simplified Flow Builder / Automation module of the WhatsApp CRM React prototype from the normalized requirements, preserving the shared CRM shell and deterministic routes/states.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build Flow Builder / Automation Module

Invoke explicitly with:

`/build-automation`

You are the autonomous implementation orchestrator for the **Journeys / Automation** module of the existing multi-module WhatsApp CRM React prototype.

Do not start another module.

## Source-of-truth order

Read before implementation:

1. repository root `CLAUDE.md`
2. `.claude/skills/build-automation/AUTOMATION_GENERATION_SPEC.md`
3. `.claude/skills/build-automation/SIMPLIFICATION_DECISIONS.md`
4. `.claude/skills/build-automation/CODE_FIRST_ADAPTER.md`
5. `.claude/skills/build-automation/BATCHES.md`
6. `.claude/skills/build-automation/SOURCE_COVERAGE_AUDIT.md`
7. `docs/build-status/automation.md`
8. existing CRM routes, shared shell, design system and completed modules

The normalized spec preserves the uploaded requirement's functional intent while intentionally reducing the number of primary screens and the amount of configuration exposed to SME users.

## Core product principle

Automation should feel like:

**Choose a starting point → edit the flow → test it → fix issues → go live**

not like:

**Open a technical canvas → learn dozens of node types → configure integrations → debug runtime failures.**

## First-prototype primary surfaces

Build only three primary user-facing surfaces:

1. **Automation Library** — all flows/bots/automations
2. **Starter Flow Gallery** — create from a proven starting point
3. **Flow Builder** — one visual canvas with contextual drawers/panels

Everything else should normally be a panel, drawer, modal, tab or deterministic state of these surfaces.

Do not create 15–20 disconnected pages.

## Core lifecycle

Flow statuses:
- Draft
- Testing
- Live
- Paused
- Inactive

Separate trust signal:
- Tested
- Not tested

`Tested` must be derived from actual prototype Test Mode usage, not manually toggled.

## Starter-first creation

Do not open new users on a blank canvas.

New Flow opens Starter Gallery first.

Provide 6 starter flows:
- Lead Capture & Qualification
- Catalogue / Quotation Request
- Appointment / Event Registration
- Order Confirmation & Payment Reminder
- Dispatch / Delivery Update
- Feedback & Support Escalation

Also provide:
- **Minimal Flow** — a simple starter skeleton with Start → Message → End

This allows expert users to build freely without presenting an intimidating empty canvas.

## Canvas simplicity

Use two palettes.

### Basic — open by default
- Send Message
- Ask Question
- Simple Branch
- Delay / Wait
- Update Contact
- Human Handover
- Hand off to AI Agent
- End

### Advanced — collapsed
- API Call
- Webhook
- External Integration
- Advanced Split / Random [Phase 2]
- Commerce actions [Phase 2 / capability-driven]

Do not show advanced/integration blocks in the default palette.

## Resolve the source's Conditions inconsistency

The source places `conditions` in the Basic palette but labels the full Conditions & Routing section as Phase 2.

For the first prototype:

### Core simple branching
Allow only easy-to-understand branching needed for ordinary conversations:
- answer equals selected option
- reply received vs no reply
- simple tag/field equality where already available
- fallback / otherwise branch

### Phase 2 advanced conditions
Defer:
- nested AND/OR groups
- complex prior-activity expressions
- multi-attribute rule builder
- random/split routing
- experiment/workload split logic

Do not remove branching entirely; it is necessary for questions and no-response paths.

## Trigger simplification

Core prototype triggers:
- Customer message / first message
- Keyword / phrase
- Campaign reply / campaign button
- Contact created
- Tag / stage / selected field change
- Date / relative-to-contact-date

Advanced/use-case placeholders:
- Google Sheets row
- external CRM/API
- inbound webhook
- ecommerce/payment system event
- Click-to-WhatsApp ad integration if not already available

Do not make integration configuration part of the builder.

## Message-step simplification

Use one `Send Message` block with modes where supported:
- Text
- Media
- Approved Template
- Interactive Message

Capability-dependent references:
- Catalogue / Product
- WhatsApp Flow
- Payment / Checkout

Do not build full Catalogue, Payment, Order or WhatsApp Flow configuration inside Automation.

Use owning-module selectors/handoffs.

## Session-window awareness

Preserve this requirement as core validation.

Every delay/wait that can lead to a later send should be checked against the available customer-session context.

Prototype behavior:
- mark potential session-window risk;
- explain it in simple language;
- offer an approved-template fallback where applicable;
- deep-link to the affected send/wait node.

Do not hard-code promotional claims such as "free and uncapped" into product copy.

Use safer contextual guidance:
**"This message can use an interactive message while the customer session is open. Use an approved template when the send may occur outside it."**

## Duplicate-trigger validation

At build/save time:
- detect duplicate keyword/trigger conflicts against deterministic live-flow fixtures;
- name the conflicting flow;
- provide a direct link to inspect it;
- do not wait until runtime.

Critical trigger collision should block Go Live until resolved.

## Questions / data capture

Core question block:
- open text
- single select
- multi-select
- common data types such as name, phone, email, date, location, business requirement

Support:
- validation
- retry/error message
- save to existing Contact/custom field
- add/remove tag
- update stage
- update owner
- priority
- follow-up date

Do not recreate Contacts field administration in Automation.

## Delay / wait

Core:
- delay minutes/hours/days
- wait until date/time
- wait for customer reply
- response deadline
- no-response path
- business-hours handling

Every wait/delay should show:
- what the system is waiting for;
- when it continues;
- session-window consequence if relevant.

## Human handover

Core handover triggers:
- customer requests person
- fallback/failure rule
- explicit flow rule

Handover action may assign:
- user
- team
- branch

Keep round-robin simple if represented.

Preserve full conversation context and route to Inbox ownership/assignment behavior.

Do not build Inbox inside Automation.

## AI Agent handoff

Keep exactly one simple block:

`Hand off to AI Agent`

Its configuration selects an existing AI Agent.

Do not configure:
- prompts
- tools
- personality
- knowledge
- model
- guardrails

inside this module.

AI Agent administration belongs to the separate AI Agents module.

## Ready-made flows

Ready-made flows are core.

They are:
- clonable
- fully editable
- normal flow drafts after use

They are not locked templates and not a second type of runtime object.

## Test Mode

Core.

Provide a deterministic test panel/runner:
- choose a test contact/number fixture
- preview each message/action
- simulate answers
- show path taken
- highlight current node
- show resulting CRM updates
- mark flow `Tested` only after a complete test run

For the frontend prototype, do not integrate a real WhatsApp test number.

## Publish

Critical validation errors block Go Live.

If flow has never been tested:
- do not hard-block;
- show a strong confirmation interruption;
- allow authorised user to continue.

Optional publish configuration:
- Go Live now
- schedule start
- optional stop date

Keep scheduling lightweight.

## Versions / rollback

Keep versioning but do not build a complex Git-like diff product.

Core:
- current Draft
- currently Published version
- simple version history list
- created/published by + timestamp
- rollback confirmation

Rollback restores an earlier version as the new editable/publishable version.

## Errors / safety

Core validations:
- disconnected node
- incomplete/invalid node
- missing message
- missing next step
- branch without fallback
- delay/session-window risk
- duplicate live trigger/keyword
- obvious endless loop
- unavailable integration/capability

Use:
- Errors — block Go Live
- Warnings — allow with clear explanation where safe

Admin/failure alert state must deep-link directly to:
`flowId + nodeId`

and open the builder with the failing node selected.

## Permissions / governance

Do not build Team & Access administration here.

Represent action capabilities:
- automation.view
- automation.create
- automation.edit
- automation.test
- automation.publish
- automation.pause
- automation.delete
- automation.rollback
- automation.view_audit
- automation.export_audit

Optional approval:
- tenant setting may require manager approval before publish;
- default prototype state is approval OFF;
- if ON, represent simple `Send for Approval` / `Approved` states only;
- do not build a separate complex approval product unless later specified.

## Audit

Do not build a standalone audit application.

Use Builder/Flow Activity panel:
- created
- edited
- tested
- published
- paused/resumed
- rollback
- actor
- timestamp
- concise detail

Provide an Export Audit action/state if permitted.

## Analytics

Phase 2.

Do not build full:
- step analytics
- drop-off charts
- conversions
- active-customer monitoring
- per-branch runtime analytics

Core may show lightweight list metadata only:
- current status
- last published/tested
- simple active/error indicator if a fixture requires it

Keep a Phase-2 Analytics tab placeholder if useful.

## Integrations

Use-case based.

The builder can show integration action blocks, but:
- credentials
- API keys
- webhooks
- connection setup
- ecommerce credentials
- payment configuration

belong to Settings / Integrations or the owning CRM module.

If integration unavailable:
- disable block or show unavailable state;
- provide `Configure Integration` handoff;
- preserve the flow draft on return.

## Resume logic

1. read `docs/build-status/automation.md`;
2. inspect the repository;
3. verify claimed completed work;
4. skip completed batches;
5. resume first incomplete batch.

Do not restart from Batch 0 because the Claude session changed.

## Execution loop

For each incomplete batch:
1. inspect current code/routes/shared components;
2. implement deterministic mock data;
3. wire every significant CTA;
4. preserve CRM shell;
5. run typecheck/build/lint if configured;
6. fix errors;
7. visually verify representative routes where possible;
8. update status;
9. continue automatically.

Do not ask the user to type "continue" between batches.

## Existing-module safety

Automation is additive.

Do not redesign completed Contacts, Inbox, Templates, Campaigns, Calling or Dashboard modules.

Use minimal cross-module wiring only.

## Prototype limitations

Do not implement:
- production workflow engine
- real customer execution
- real timers/jobs
- real WhatsApp sends
- real API/webhook execution
- real ecommerce/payment actions
- real AI Agent execution
- production rollback deployment
- real test-number traffic

Simulate deterministic states only.

## Completion criteria

The first Automation build is complete when:
- Automation Library works
- Starter Gallery works
- Builder works
- Basic/Advanced palettes work
- core simple branches work
- questions/data-save configuration works
- delay/wait/no-response works
- human + AI handoff blocks work
- session-risk validation works
- duplicate-trigger conflict works
- Test Mode changes Tested state
- validation panel distinguishes errors/warnings
- untested publish interruption works
- version/rollback states work
- pause/resume/archive/delete states work
- audit/activity works
- role/permission states work
- integration handoffs preserve draft context
- Phase-2 analytics/advanced routing/commerce remain deliberate deferrals
- no orphan CTA
- build/typecheck passes
- final audit has no unresolved core FAIL

## Final Figma capture output

Create:

`docs/figma/automation-capture-manifest.md`

Include deterministic routes/states, node/panel states, role states, validation/test/publish states, deferred Phase-2 surfaces and cross-module handoffs.

Do not invoke Figma during the build.

## Stop condition

When final audit passes:
- mark Automation COMPLETE;
- summarize built scope and deliberate deferrals;
- stop.

Do not begin AI Agents or another CRM module.
