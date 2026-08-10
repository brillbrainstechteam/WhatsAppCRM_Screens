---
name: build-inbox
description: Autonomously build or resume the complete Inbox module of the WhatsApp CRM React prototype from the normalized Inbox specification. Use only when explicitly invoked to build Inbox.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build Inbox Module

Build or resume the Inbox module autonomously inside the existing WhatsApp CRM React + TypeScript application.

## Read first

Before editing code, read in this order:

1. `${CLAUDE_PROJECT_DIR}/CLAUDE.md`
2. `${CLAUDE_SKILL_DIR}/SOURCE_COVERAGE_AUDIT.md`
3. `${CLAUDE_SKILL_DIR}/INBOX_GENERATION_SPEC.md`
4. `${CLAUDE_SKILL_DIR}/CODE_FIRST_ADAPTER.md`
5. `${CLAUDE_SKILL_DIR}/BATCHES.md`
6. `${CLAUDE_PROJECT_DIR}/docs/build-status/inbox.md` if it exists

The normalized Inbox generation spec is authoritative for Inbox functionality, screen IDs, flows, roles, states, responsive behavior, boundaries, and prototype assumptions. `CODE_FIRST_ADAPTER.md` defines how those surfaces must be represented in the React prototype.

If the repository contains an original Inbox source document, use it only to resolve ambiguity; do not broaden scope beyond the normalized spec.

## Core product principle

Inbox is a shared customer-conversation **workspace**, not a collection of unrelated pages.

Optimize the implementation around:

`SEE WHAT NEEDS ATTENTION → OPEN THE CUSTOMER → UNDERSTAND CONTEXT → TAKE THE RIGHT ACTION → SET OWNERSHIP / NEXT ACTION → CLOSE OR FOLLOW UP`

Keep ordinary conversation work inside the Inbox workspace. Do not duplicate specialist configuration that belongs to Contacts, Templates, Team & Access, Automation, Catalogue & Orders, Reports, or Settings.

## Scope boundary

Build Inbox only.

Inside Inbox, implement the operational surfaces required by `INB-S01` through `INB-S24`, including search, filters, conversation handling, message composer states, assignment, status/follow-up, labels, notes, customer context, new chat, bulk actions, spam, handoff UI, AI-suggested tasks, message status/failure detail, permissions/system states, and Inbox-specific analytics.

Do **not** build:

- permanent contact-field configuration;
- customer-tag taxonomy administration;
- WhatsApp template creation/editing/approval;
- team/user/role administration;
- complex automation/journey builders;
- catalogue administration;
- WhatsApp number connection/setup;
- advanced cross-module reporting;
- production messaging/backend logic.

For these, wire contextual transitions to the owning module or the existing placeholder route.

## Existing-project safety

- Reuse the existing global CRM shell and shared design system.
- Inspect existing routes and shared primitives before creating new ones.
- Reuse the existing workspace/scope routing conventions such as project-provided scope hooks rather than introducing a second routing model.
- Do not redesign Contacts, Dashboard, or any other completed module.
- Do not edit `src/modules/contacts/**` or `src/modules/dashboard/**` unless a compile regression is directly caused by a shared-component compatibility change; then make only the smallest necessary compatibility fix and record it.
- Prefer additive shared-component variants/props over breaking changes.

## Prototype-only behavior

Use deterministic mock data and deterministic URL/query states. Simulate operational behavior where necessary, but do not pretend the prototype has production capabilities it does not have.

Specifically:

- no Meta/WhatsApp API calls;
- no real message sending;
- no real websockets/presence;
- no backend persistence;
- no real AI generation;
- no real notification delivery;
- no production auth/permissions;
- no real exports beyond prototype UI/download stubs if already supported by the project.

Real-time, presence, AI, message-status, and webhook-driven behavior may be represented as deterministic mock states only.

## Source-supported prototype defaults

Unless the existing project already records an explicit product decision, follow the source document's recommended defaults captured in `INBOX_GENERATION_SPEC.md`.

Important examples:

- lifecycle: `Open → Pending → Resolved`; Reopened is a transition/event rather than a permanent fourth queue;
- Contact Owner and Conversation Assignee are distinct;
- separate conversations by WhatsApp number while showing unified customer history in customer context;
- mark read after conversation content is successfully rendered;
- distinguish Needs Human Reply / Bot Responded / Human Responded;
- use both first-human-response SLA and customer-message reply SLA concepts;
- response-window eligibility is treated as precomputed domain state, not hard-coded policy logic in the UI;
- conversation labels are temporary workflow classifications; contact tags are permanent customer classifications;
- quick replies default to insert-and-edit; direct-send is optional/permission dependent;
- AI-suggested tasks require human approval for MVP and always expose source evidence;
- Phase-2 bot/human handoff is prototyped as a feature-gated UI state;
- advanced analytics/configuration remains in owning modules.

Do not silently resolve the explicitly unresolved assignment-to-unavailable-agent policy or branch/number configuration hierarchy. Represent those as decision-dependent behavior if needed.

## Resume behavior

If `${CLAUDE_PROJECT_DIR}/docs/build-status/inbox.md` exists:

1. Read it first.
2. Inspect the repository and verify the last completed batch still compiles.
3. Skip completed batches unless verification reveals a regression.
4. Resume from the first incomplete batch.

If the status file does not exist, create it from `${CLAUDE_SKILL_DIR}/BUILD_STATUS_TEMPLATE.md` and begin at Batch 0.

Never restart Inbox from Batch 0 merely because this is a new Claude session/account.

## Autonomous execution loop

Execute every incomplete batch in `${CLAUDE_SKILL_DIR}/BATCHES.md` sequentially.

For each batch:

1. Read the exact batch scope and affected screen/flow IDs.
2. Inspect existing shared components/routes before creating new ones.
3. Reuse shared components first.
4. Implement the required workspace states, overlays, page states, role variants, responsive behavior, and interactions.
5. Preserve deterministic routes/query states from `CODE_FIRST_ADAPTER.md`.
6. Use realistic, stable CRM sample data; no lorem ipsum.
7. Run the repository's existing typecheck/build/lint commands when they exist. Do not invent npm scripts that are absent from `package.json`.
8. If `/verify` or equivalent browser/preview tooling is available, verify representative routes and interactions; otherwise run the existing dev/build workflow and fix obvious runtime errors.
9. Check the assigned source requirements for omissions.
10. Fix source-supported omissions before marking the batch complete.
11. Update `docs/build-status/inbox.md` with completed IDs/routes, validation results, shared-component changes, assumptions, and the next batch.
12. Continue immediately to the next incomplete batch.

Do not stop between batches to ask whether to continue. Stop only for a genuine blocker that cannot be resolved from the repository or supplied specification. Before returning on a blocker, write the blocker and exact continuation point to the status file.

## Required screen coverage

The final module must represent all 24 screen/state IDs in the correct form:

- `INB-S01` Unified Inbox Workspace — page/workspace
- `INB-S02` Conversation Detail — central pane / mobile page
- `INB-S03` Search Results — in-page state
- `INB-S04` Advanced Filters — drawer/popover
- `INB-S05` Assign/Reassign — popover/modal
- `INB-S06` Status & Follow-up — popover/modal
- `INB-S07` Conversation Label Picker — popover
- `INB-S08` Customer Information — right panel/drawer
- `INB-S09` Save/Update Customer — drawer
- `INB-S10` Start New Chat — modal/mobile page
- `INB-S11` Template Picker — drawer/modal
- `INB-S12` Quick Reply Picker — popover
- `INB-S13` Attachment/Catalogue Picker — popover/drawer
- `INB-S14` Conversation Activity — drawer/timeline
- `INB-S15` Bulk Selection — page state/toolbar
- `INB-S16` Spam Confirmation — confirmation modal
- `INB-S17` Forward Message — modal
- `INB-S18` Bot/Human Handoff — modal, feature gated
- `INB-S19` AI Suggested Tasks — drawer
- `INB-S20` Inbox Analytics — page
- `INB-S21` Analytics Export — modal
- `INB-S22` Message Status Detail — popover
- `INB-S23` Message Failure Detail — popover/inline state
- `INB-S24` Permission/Restricted — system state

`INB-S22` through `INB-S24` are easy to miss because the source's prototype entry-point checklist explicitly enumerates only through `INB-S21`; this skill must still implement and audit all 24 inventory IDs.

## Flow coverage

Final QA must audit:

- `INB-F01` through `INB-F38`;
- `INB-E2E-01` through `INB-E2E-10`;
- all mapped cross-module destinations;
- role and permission behavior;
- multi-tenant / branch / WhatsApp-number scope;
- all required system/edge states;
- desktop, tablet, and mobile behavior.

## Shared-component safety

Before changing an existing shared component used by Contacts or Dashboard:

- inspect all current usages;
- avoid prop/API breaking changes;
- prefer additive variants/props;
- preserve existing CSS behavior unless a change is explicitly backward-compatible;
- re-run representative existing routes after the change.

Inbox may add genuinely reusable primitives such as conversation rows, message bubbles, presence/SLA indicators, or composer controls, but module-specific behavior should stay in `src/modules/inbox/**` unless reuse is clearly justified.

## Completion gate

Inbox is complete only when all are true:

- all `INB-S01`–`INB-S24` surfaces are represented;
- all `INB-F01`–`INB-F38` flows are represented or explicitly marked decision-dependent/feature-gated where the source says so;
- all 10 E2E workflows can be demonstrated through deterministic prototype states;
- the desktop three-column workspace works;
- tablet two-column behavior works with customer context as drawer;
- mobile sequential list → conversation → customer/actions behavior works;
- active WhatsApp number/business context is explicit;
- response-window active/expiring/expired states are clear and composer behavior changes appropriately;
- assignment respects visible tenant/branch/team scope and does not expose unreachable users;
- conversation labels and contact tags remain distinct;
- internal notes are visually unmistakable and never presented as customer messages;
- AI task suggestions expose evidence and require approval in the MVP prototype;
- Phase-2 handoff UI is clearly feature gated;
- analytics are Inbox-operational, not a duplicate Reports module;
- configuration links leave Inbox rather than duplicating Settings/other modules;
- permission hiding vs disabling follows the source rules;
- message sending/status/failure states have actionable recovery;
- no source-supported FAIL remains unresolved;
- current Inbox routes compile/render and shared routes still work.

## Final output artifacts

When Inbox passes final QA:

1. Mark `docs/build-status/inbox.md` as `COMPLETE`.
2. Create/update `docs/figma/inbox-capture-manifest.md` with Figma-worthy routes/states in recommended capture order.
3. Include representative desktop captures and a small set of required responsive/mobile captures rather than duplicating every state at every breakpoint.
4. Give a concise completion report containing:
   - completed screen IDs;
   - route/state inventory;
   - commands/checks run and results;
   - shared components added/changed;
   - source-recommended assumptions used;
   - genuine unresolved product decisions or blockers.

Do not begin another CRM module automatically.
