# AI Agents Module — Autonomous Build Batches

Execute every incomplete batch sequentially.

## Batch 0 — Foundation + domain + readiness model

Inspect:
- root CLAUDE.md
- routing/shared shell
- Automation handoff contract
- Inbox assignment/handover patterns
- Contacts scopes
- existing design system

Create:
- AiAgent
- KnowledgeSource
- SafetyPolicy
- AgentTestCase/TestRun
- AgentVersion
- AgentAuditEvent
- UsageSummary
- readiness resolver
- deterministic fixtures
- route manifest

Build/typecheck/update status.

## Batch 1 — Agents Library + Purpose Setup

Build:
- AIA-S01
- lifecycle views
- search/filter
- readiness/trust badges
- role states
- loading/empty/no-result/permission

Build Purpose:
- create agent
- starter use-case
- name/objective/responsibilities
- instructions
- tone
- languages
- save draft
- continue to Knowledge

Build/typecheck/update status.

## Batch 2 — Knowledge + Safety & Handover

Build Knowledge tab/step:
- FAQ/manual
- PDF/document
- spreadsheet
- approved website
- processing/ready/failed/outdated
- add/preview/replace/remove
- allowed-agent scope

Build Safety:
- autonomy presets
- sensitive actions
- restricted topics
- data access
- masking
- safe failure
- mandatory human handover
- handover summary preview
- Inbox target/handoff

Build/typecheck/update status.

## Batch 3 — Test Lab + feedback/corrections

Build AIA-S03:
- standard test cases
- simulator
- expected behavior
- source references
- actions
- sensitive approval
- handover
- pass/fail
- Helpful/Incorrect/Incomplete
- reviewer note
- correction proposal
- approved correction state
- Tested
- Changed since test after edit

Build/typecheck/update status.

## Batch 4 — Activation + versions + activity/audit

Build:
- readiness checklist
- activation blockers deep-link to setup
- Activate
- Pause
- Resume
- Deactivate
- Delete
- versions
- rollback → new Draft
- retest requirement
- activity/audit
- generated reply/action/source fixture
- approval/correction/handover events

Build/typecheck/update status.

## Batch 5 — Usage & Cost + roles + Agent Picker

Build AIA-S04:
- usage summary
- usage by agent
- estimated cost
- threshold
- warning state
- cost unavailable state

Build:
- role/capability variants
- Automation shared Agent Picker
- active/eligible filter
- return flow/node context
- Settings/Team handoffs

Build/typecheck/update status.

## Batch 6 — Phase-2 previews + final audit

Represent as deferred capability previews only:
- Conversation Agent
- Lead Qualification
- Sales Assistance
- Support Agent
- Calling assistance
- Content Drafting
- Flow Generation / Review

Verify excluded scope is absent.

Audit:
- mandatory safety foundation
- handover
- test
- sources
- usage
- activation gating
- version/audit
- permissions
- picker
- no silent CRM auto-write
- no AI config leaked into Automation
- no orphan CTA
- no unnecessary screens

Run build/typecheck/lint.
Visual verification.
Fix reasonable core FAIL.

Create:
`docs/figma/ai-agents-capture-manifest.md`

Mark COMPLETE only after audit passes.
