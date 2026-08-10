# Figma Capture Workflow

## Purpose
Figma is used for review, presentation and editable design handoff after React routes are validated.

## Workflow
1. Complete one React batch.
2. Run the local app.
3. Open every required deterministic route at 1440px.
4. Perform visual QA in browser.
5. Capture approved routes with Figma Code to Canvas / `generate_figma_design` when available.
6. Capture into the same Figma file.
7. Organise frames using **Sections**, not one Figma page per module.

## Starter-plan organisation
Use up to the available Figma pages, e.g.:
- Page 1 — Design System / Shared
- Page 2 — CRM Screens (Sections by module)
- Page 3 — Prototype / Archive / QA

Inside Page 2 use Sections:
- Contacts — Core
- Contacts — Imports
- Contacts — States
- Dashboard — Core
- Dashboard — Overlays
- etc.

## Do not
- do not hand-build every React screen again in Figma;
- do not make one Figma page per batch;
- do not capture low-value duplicate states unless they materially aid review;
- do not treat screenshots as the final editable design when code-to-canvas capture is available.
