---
name: build-dashboard
description: Autonomously build or resume the complete Dashboard module of the WhatsApp CRM React prototype from the normalized Dashboard spec. Use only when explicitly invoked to build Dashboard.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build Dashboard Module

Build or resume the Dashboard module autonomously inside the existing WhatsApp CRM React + TypeScript application.

## Read first

Before editing code, read:

1. `${CLAUDE_PROJECT_DIR}/CLAUDE.md`
2. `${CLAUDE_SKILL_DIR}/DASHBOARD_GENERATION_SPEC.md`
3. `${CLAUDE_SKILL_DIR}/CODE_FIRST_ADAPTER.md`
4. `${CLAUDE_SKILL_DIR}/BATCHES.md`
5. `${CLAUDE_PROJECT_DIR}/docs/build-status/dashboard.md` if it exists

The code-first adapter overrides old direct-Figma execution instructions. The generation spec remains authoritative for Dashboard functionality, content, roles, states, and flows.

## Scope boundary

- Build Dashboard only.
- Reuse the existing global CRM shell and shared design system.
- Do not redesign Contacts or any other completed module.
- Do not implement specialist module workflows inside Dashboard.
- Use existing placeholder routes for unbuilt destination modules, or add minimal placeholders only when necessary for a Dashboard handoff.
- Use deterministic mock data. Do not add production backend, Meta API, auth, or billing logic.
- Do not use Figma MCP while building. React is the production surface for this skill. Produce a Figma capture manifest only after Dashboard QA passes.

## Resume behavior

If `${CLAUDE_PROJECT_DIR}/docs/build-status/dashboard.md` exists:

1. Read it first.
2. Inspect the repository and verify the last completed batch still compiles.
3. Skip completed batches unless verification shows a regression.
4. Resume from the first incomplete batch.

If the status file does not exist, create it from `${CLAUDE_SKILL_DIR}/BUILD_STATUS_TEMPLATE.md` and begin at Batch 0.

Never restart the module from Batch 0 merely because this is a new Claude session/account.

## Autonomous execution loop

Execute every incomplete batch in `${CLAUDE_SKILL_DIR}/BATCHES.md` sequentially.

For each batch:

1. Read the exact batch scope.
2. Inspect existing components/routes before creating anything new.
3. Reuse shared components first.
4. Implement the required routes, query-state surfaces, role variants, and interactions.
5. Preserve deterministic URLs from `CODE_FIRST_ADAPTER.md`.
6. Use realistic, stable sample data; no lorem ipsum.
7. Run the repository's existing typecheck/build/lint commands when they exist. Do not invent npm scripts that are not in `package.json`.
8. If `/verify` is available, use it for representative routes; otherwise use the existing dev/start workflow and inspect obvious runtime errors with the available browser/preview tooling.
9. Fix errors and requirement omissions before marking the batch complete.
10. Update `docs/build-status/dashboard.md` with completed IDs/routes, validation results, and the next batch.
11. Continue immediately to the next incomplete batch.

Do not stop between batches to ask whether to continue. Stop only for a genuine blocker that cannot be resolved from the repository or supplied specification. When blocked, write the blocker and exact continuation point to the status file before returning.

## Shared-component safety

Dashboard may add new shared primitives when genuinely reusable, but changes to existing global components must be minimal and backward-compatible.

Before changing an existing shared component used by Contacts:

- inspect its current usages;
- avoid prop/API breaking changes;
- prefer additive variants/props;
- re-run checks for representative existing routes after the change.

Do not edit `src/modules/contacts/**` unless a compile error is directly caused by a shared-component compatibility issue, and then make only the smallest necessary fix and record it in the status file.

## Required completion checks

The module is complete only when all are true:

- `DASH-S01` through `DASH-S16` are represented in the correct page/drawer/popover/modal/edit-mode/overlay form;
- owner/admin, manager/team-lead, and agent views are represented as required;
- loading, healthy, setup-incomplete, partial-error, restricted, disconnected, empty, and other required states are reproducible without unnecessary full-page duplication;
- cross-module actions preserve date/branch/WhatsApp-number/team/user/source-widget context where relevant;
- no specialist module workflow has been duplicated inside Dashboard;
- current Dashboard routes compile and render;
- shared components still work on previously built routes;
- the final Dashboard audit has no unresolved FAIL that can be fixed from the supplied specification.

## Final output artifacts

When Dashboard passes final QA:

1. Mark `docs/build-status/dashboard.md` as `COMPLETE`.
2. Create/update `docs/figma/dashboard-capture-manifest.md` listing each Figma-worthy route/state in recommended capture order.
3. Give a concise completion report containing:
   - completed screen IDs;
   - route/state inventory;
   - commands/checks run and results;
   - shared components added/changed;
   - genuine product assumptions or blockers, if any.

Do not begin another CRM module automatically.
