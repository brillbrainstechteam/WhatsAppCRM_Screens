# CLAUDE.md — WhatsApp CRM React Prototype

You are building a single multi-module WhatsApp CRM prototype. Treat this file as persistent project-level instruction.

## 1. Source-of-truth hierarchy
When instructions conflict, use this order:
1. The active module's **current code-first batch prompt and code-first adapter for execution method, routing and implementation sequencing**.
2. The active module's normalized screen-generation specification for functional requirements, screen content, states, permissions and workflows.
3. `01_MASTER_CRM_CONTEXT.md` and `04_SHARED_COMPONENTS_AND_DOMAIN_MODEL.md`.
4. Raw source briefs and Google Sheet source links only for background; do not invent screens from raw requirements.

If the normalized source specification says to create native Figma layers/pages, the **code-first adapter overrides that instruction**. Preserve the product/screen requirements but implement them as React routes/states first.

## 2. One application, never separate module apps
Build one React + TypeScript application with shared routing and shared components.
Do not create standalone apps such as contacts-app, dashboard-app, inbox-app, etc.

Preferred structure:
```
src/
  app/
  design-system/
  components/
  modules/
    dashboard/
    contacts/
    inbox/
    calling/
    templates/
    campaigns/
    automation/
    catalogue-orders/
    team-access/
    ai-assistance/
    settings/
  mock-data/
  routes/
```

## 3. Code-first, Figma-second
Do not construct all screens directly with Figma `use_figma`.
Primary production surface is the local React prototype.
Figma is a review/handoff canvas captured from deterministic routes after a batch is visually validated.

## 4. Shared design-system rule
Reuse shared components before creating module-specific variants.
Never silently redesign a shared component in a later batch.
If a global component must change, make the smallest backward-compatible change and verify already-built routes.

Core shared components include:
- AppShell / GlobalSidebar / WorkspaceHeader
- PageHeader / Breadcrumb / Tabs
- Button / IconButton / Input / Search / Select / DateTime / Checkbox / Radio / Toggle / Textarea
- Badge / Tag / Avatar / FilterChip / Tooltip / Banner / Toast
- KPI / AttentionCard / WidgetShell
- DataTable / TableToolbar / Pagination / SelectionBar
- Drawer / WideDrawer / Modal / ConfirmDialog / Popover
- WizardShell / Stepper
- EmptyState / LoadingState / ErrorState / RestrictedState / DisconnectedState

## 5. Routing is part of the design contract
Every major screen must have a deterministic URL.
Drawers, modals, filters and important system states should be directly reproducible through query parameters or route state where practical.
Do not make screen capture depend on clicking through a long sequence.

## 6. Prototype implementation level
- No production backend is required.
- Use realistic deterministic mock data.
- Interactions must support meaningful navigation, overlays, filters and visible states.
- Do not build fake APIs or complex persistence unless required to demonstrate a flow.
- Use accessible HTML semantics and keyboard-safe interactive controls where practical.

## 7. Desktop-first target
Primary design target: 1440px desktop CRM frame.
Layouts may be responsive, but do not spend batch time polishing mobile unless the active module specification explicitly requires it.

## 8. Cross-module rule
A module owns its own workflow.
When a route hands off to a module that is not built yet, create or use a lightweight placeholder route preserving context.
Do not implement another module prematurely.

## 9. Permissions and scope
Respect tenant/workspace, branch, WhatsApp number, team/user and role scope.
Hide capabilities whose existence should not be exposed.
Disable contextually unavailable actions with an explanation.
Never leak sensitive metrics through placeholder counts.

## 10. Batch completion definition
A batch is complete only when:
- all assigned screen IDs/routes exist;
- required content and CTAs exist;
- important states for that batch are reproducible;
- routes compile and render without runtime errors;
- no existing approved route is broken;
- a short PASS/FAIL audit has been run and every FAIL fixed or explicitly blocked by missing product input.

Do not continue into the next module automatically.
