---
name: build-templates
description: Autonomously build or resume the Templates module of the WhatsApp CRM React prototype from the normalized Templates UX specification, preserving the shared CRM shell and deterministic prototype routes.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build Templates Module

You are the autonomous implementation orchestrator for the **Templates** module of the existing multi-module WhatsApp CRM React prototype.

Invoke explicitly with:

`/build-templates`

Do not begin another module.

## Source-of-truth order

Read before implementation:

1. repository root `CLAUDE.md`
2. `.claude/skills/build-templates/TEMPLATES_GENERATION_SPEC.md`
3. `.claude/skills/build-templates/CODE_FIRST_ADAPTER.md`
4. `.claude/skills/build-templates/BATCHES.md`
5. `.claude/skills/build-templates/SOURCE_COVERAGE_AUDIT.md`
6. `docs/build-status/templates.md`
7. existing code, routes, shared components, design system and completed modules

If older prompts conflict with the active code-first adapter, use the adapter for execution method and route/state representation while preserving the Templates functional requirements.

## Critical module principle

Templates is one operational module inside the shared CRM shell.

Core workflow:

**Discover → Create → Preview → Validate → Approve → Submit → Monitor → Reuse**

The **Template Composer is the visual centrepiece**.

Do not split Header, Body, Variables, Footer and Buttons into separate pages. Keep them in one integrated composer with a live WhatsApp-style preview.

Lifecycle views such as Draft, Approved and Rejected are normally repository filters, not separate page implementations.

## Core prototype scope

Required first complete prototype:

- `TPL-S01` Templates Repository
- `TPL-S02` Template Detail
- `TPL-S03` Create Template modal
- `TPL-S04` Template Basics
- `TPL-S05A` Standard Composer
- `TPL-S05B` Carousel Composer
- `TPL-S05C` Catalogue / Product Composer
- `TPL-S05D` Authentication Composer
- `TPL-S05E` Limited-Time Offer / Coupon Composer
- `TPL-S05F` Flow-enabled Composer
- `TPL-S05G` Payment / Checkout Composer
- `TPL-S06` Preview & Validation
- `TPL-S07` Review & Submit
- `TPL-S08` Submission Outcome state/modal
- `TPL-S09` Rejection & Resolution
- `TPL-S10` Ready-Made Library
- `TPL-S11` Library Template Preview
- `TPL-S12` Language Versions
- `TPL-S13` Internal Approval Queue
- `TPL-S14` Internal Template Review
- `TPL-S15` Bulk Actions

Phase 2/3 screens `TPL-S16–TPL-S23` are deferred unless the repository already contains an explicit product decision enabling them. Do not silently expand the core build.

## Preserve these product distinctions

### Meta status vs CRM state

Use two concepts.

**Meta status**
- Pending
- Approved
- Rejected
- In Appeal
- Disabled / Paused / other returned platform state

**CRM state**
- Draft
- Archived
- Deleted

`Active` is a derived repository view: roughly **Approved + usable + not archived**. Do not store Active as a competing Meta status.

### WABA scope vs phone-number scope

Templates are associated with WhatsApp Business Account context.

Do not create a duplicate template repository per phone number.

- One WABA: no account selector in normal UI.
- Multiple WABAs: expose a WhatsApp Account selector.
- Creation/submission resolves a specific target WABA.
- Campaigns/Inbox/Journeys resolve the sending phone number and template usability in its WABA/account context.

### Business use case vs Meta category

Keep these distinct.

Internal business use case examples:
Marketing, Sales, Orders, Payments, Service, Support, Appointment, Authentication, Other.

Meta category:
Marketing, Utility, Authentication.

The product may recommend a Meta category but must not conflate the two.

### Language families

Treat language versions as related members of one conceptual template family while retaining independent Meta IDs/statuses.

Hinglish may be an internal writing style but must not be represented as an assumed Meta locale.

### Approved template editing

Do not casually overwrite an approved usable template.

When editing approved communication, preserve the approved version until the replacement is usable. Use a revision/clone strategy consistent with the current repository and record the prototype decision in status.

### Deletion

Archive is the routine lifecycle operation.

CRM delete is permission-controlled soft deletion.

Irreversible Meta deletion, if represented, must be a distinct strongly confirmed action and is not required for core unless already supported.

### Advanced format capability

Do not show every advanced format as universally available.

Resolve availability from:
- selected WABA
- Meta category
- country / commerce capability
- connected integrations
- CRM feature entitlement

Unsupported formats should be hidden or disabled with a plain-language reason and an owning-module CTA when applicable.

## Module boundaries

Templates owns:
- template discovery
- creation
- cloning
- ready-made starting points
- content composition
- variables / samples
- preview
- validation
- language versions
- internal approval workflow
- Meta submission/status/rejection simulation
- basic organisation and bulk actions

Templates does not own:
- Campaign audience/scheduling/execution
- Journey triggers/conditions/execution
- Inbox conversation handling
- Catalogue/product management
- Flow builder
- Payment/commerce configuration
- Team permission administration
- API/webhook configuration
- deep reporting attribution

Use contextual links/placeholders to owning modules. Do not duplicate specialist workflows.

## Shared reverse-consumption requirement

Other modules consume approved templates through a shared **Approved Template Picker** pattern.

Required contexts:
- Campaigns
- Inbox
- Journeys / Automation

The picker preserves source context and returns selected Template ID/language/WABA/account context to the source workflow.

Do not force users through the full Templates repository when they are merely selecting an approved template.

If those modules are not fully implemented, provide a deterministic prototype/capture host for the shared picker without redesigning them.

## Resume logic

Before starting:

1. Read `docs/build-status/templates.md`.
2. Inspect repository and verify claimed completed work.
3. Skip completed batches.
4. Resume at first incomplete batch.
5. Do not restart Batch 0 because the Claude session/account changed.

If status is missing, create it from `BUILD_STATUS_TEMPLATE.md`.

## Execution loop

For every incomplete batch:

1. Read that batch in `BATCHES.md`.
2. Inspect existing routes/components/data models before editing.
3. Reuse shared shell/design system.
4. Implement assigned screens/states with deterministic mock data.
5. Wire every significant CTA to explicit next route/state/module placeholder.
6. Add deterministic query-param states for visual capture.
7. Run available typecheck/build/lint.
8. Fix batch-caused errors.
9. Perform representative visual verification where tooling permits.
10. Update `docs/build-status/templates.md`.
11. Continue automatically.

Do not ask the user to type "continue" between normal batches.

## Existing-module safety

Templates is additive.

Before changing a shared component:
- inspect current usages;
- prefer additive props/variants;
- avoid breaking Dashboard, Contacts or Inbox;
- do not redesign completed modules.

Do not edit another module's files except the smallest necessary compatibility/integration change. Record every such change in Templates status.

## Prototype behavior

This is a high-fidelity frontend prototype.

Use deterministic mock data and real browser interactions.

Do not implement:
- production Meta API calls
- production authentication
- real template submission
- real WABA credentials
- real campaign delivery
- production catalogue/Flow/payment integrations

Simulate lifecycle transitions and integration results deterministically.

## Required validation

Incomplete until all are true:

- core `TPL-S01–TPL-S15` coverage audited;
- all `TPL-S05A–TPL-S05G` variants represented through one shared composer architecture;
- every core CTA has a destination;
- lifecycle views are repository states, not orphan pages;
- draft save/resume works;
- validation has blocking errors and warnings;
- internal approval on/off branches represented;
- submission success/failure preserves draft;
- Meta rejection fix/resubmit and conditional appeal represented;
- multi-WABA context represented;
- role/permission states represented;
- disconnected/sync-failure/media-processing/autosave/unsupported-format states represented;
- shared Template Picker represented;
- Phase 2/3 items marked deferred;
- build/typecheck passes;
- representative routes render;
- final source audit has no unresolved core FAIL.

## Final Figma capture output

After Batch 7 completes create:

`docs/figma/templates-capture-manifest.md`

Include:
- every deterministic Templates route/state;
- screen ID(s);
- role/state/query params;
- capture description;
- deferred Phase 2/3 surfaces;
- shared Template Picker capture states.

Do not invoke Figma during the build.

## Stop condition

When Batch 7 and final audit pass:

1. mark `docs/build-status/templates.md` `COMPLETE`;
2. summarize build and deliberate deferrals;
3. stop.

Do not automatically start another module.
