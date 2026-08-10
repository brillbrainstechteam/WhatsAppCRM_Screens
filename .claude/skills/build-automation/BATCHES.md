# Flow Builder / Automation — Autonomous Build Batches

Execute every incomplete batch sequentially.

## Batch 0 — Foundation + domain + deterministic route manifest

Inspect:
- root CLAUDE.md
- routing
- shared CRM shell
- existing Templates picker
- Contacts fields/tags
- Inbox assignment/handover concepts
- existing canvas/diagram dependency

Create:
- AutomationFlow
- FlowNode
- FlowVersion
- FlowTestRun
- FlowAuditEvent
- validation issue types
- fixtures
- route manifest

Fixtures:
- Draft untested
- Draft tested
- Changed since test
- Live
- Paused
- Inactive
- duplicate-keyword conflict
- session-risk flow
- invalid disconnected flow
- approval-required tenant state

Build/typecheck/update status.

## Batch 1 — Automation Library + Starter Gallery

Build:
- AUT-S01
- lifecycle views
- search/filter
- Tested badge
- status/warning indicators
- actions
- loading/empty/no-result/permission states

Build AUT-S02:
- six starter flows
- Minimal Flow
- category/filter where useful
- small flow preview
- capability requirements
- Use This Flow → Draft Builder

No blank-canvas default.

Build/typecheck/update status.

## Batch 2 — Builder shell + Basic palette

Build AUT-S03:
- top bar
- Basic palette
- Advanced collapsed palette
- canvas
- node selection
- contextual panel
- add/move/connect/copy/delete
- zoom/fit where feasible

Core node config:
- Send Message
- Ask Question
- Simple Branch
- Delay/Wait
- Update Contact
- Human Handover
- AI Agent Handoff
- End

Build/typecheck/update status.

## Batch 3 — Triggers + data capture + simple routing + wait behavior

Build:
- Start/Trigger config
- core trigger types
- duplicate-trigger live-flow conflict
- Question validation/data save
- simple branch
- required fallback
- reply/no-reply
- delay/wait
- business hours
- response deadline
- no-response path
- session-risk state
- template fallback configuration

Build/typecheck/update status.

## Batch 4 — Validation + Test Mode

Build:
- Validation panel
- Errors vs Warnings
- node deep-link selection
- disconnected/incomplete
- missing next/fallback
- duplicate trigger
- loop
- integration unavailable
- session risk

Build Test Runner:
- simulated test contact
- path trace
- message previews
- simulated answers
- current node
- CRM updates
- complete/failure
- Tested state
- Changed since test after edit

Build/typecheck/update status.

## Batch 5 — Publish + lifecycle + versions + audit + permissions

Build:
- Go Live validation
- critical error block
- untested soft interruption
- optional approval-required state
- immediate/scheduled publish
- Live
- Pause/Resume
- Archive/Delete confirmation
- Versions panel
- Rollback
- Activity/Audit
- Export Audit state
- role/capability variants

Build/typecheck/update status.

## Batch 6 — Advanced palette states + cross-module wiring + final audit

Advanced collapsed:
- API/Webhook/External Integration
- configuration handoff
- advanced conditions Phase-2 state
- random split Phase-2 state
- commerce Phase-2 state

Cross-module:
- Templates
- Contacts
- Inbox
- Campaigns
- Catalogue & Orders
- AI Agents
- Settings/Integrations
- Team & Access

Verify draft/context survives handoff.

Audit source coverage.
Run build/typecheck/lint.
Visual verification.
Fix reasonable core FAIL.

Create:
`docs/figma/automation-capture-manifest.md`

Mark COMPLETE only after audit passes.
