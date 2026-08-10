# Contacts — Code-First Batch Prompts

Paste these sequentially in the same Claude Code project. Keep the Contacts DOCX and `00_CONTACTS_CODE_FIRST_ADAPTER.md` available in the repository.

## BATCH 0 — Contact-specific foundations and route manifest
Read the entire Contacts source spec and code-first adapter. Inspect the global shared components already present. Do not rebuild the global shell.

Create only missing Contacts-specific reusable components and mock data needed across the module: contact identity, contact rows, stage/consent/source badges, timeline items, segment condition rows, import rows, duplicate comparison, Contacts secondary navigation if required.

Register the complete Contacts route manifest from the adapter with lightweight placeholders for later batch routes. Verify every route can render inside the persistent CRM shell. Do not build final screen content yet.

Run build/type-check. Report components and routes created.

## BATCH 1 — Core customer workflow
Implement `CON-S01`, `CON-S02`, `CON-S03`, `CON-S19` at their canonical routes/states.
Include representative invalid-mobile, duplicate, save-error and save-success states using query parameters where practical.
Wire Overview → All Contacts → Customer 360 and Add/Edit drawer flows.
Do not implement other modules; link to placeholders.
Run visual/type QA and fix all failures.

## BATCH 2 — Segments + operational overlays
Implement `CON-S04`, `S05`, `S06`, `S12–S18`.
Reuse the existing table/drawer/modal systems.
Update S02/S03 interactions to open Assign, Tags, Stage/Follow-up, Export, Consent and confirmation surfaces.
Support Dynamic vs Snapshot segments, AND/OR groups, live match count and zero-match warning.
Run QA.

## BATCH 3 — Imports and sync
Implement `CON-S07`, `S08`, `S20–S28` using ONE Import Wizard shell.
Implement deterministic CSV/Excel, intelligent import, Google Contacts, mobile/VCF representative paths.
Expose important invalid-file, incomplete-mapping, duplicate, low-confidence, processing, partial-success and disconnected-auth states through routes/query state.
Run QA.

## BATCH 4 — Data quality + reports
Implement `CON-S09`, `CON-S10`, `CON-S11`.
Include incomplete profiles, invalid phone/format, missing ownership, consent issues and duplicate clusters.
Duplicate Merge Review must preserve history context and require explicit conflict choice where required by the source spec.
Run QA.

## BATCH 5 — Contact configuration
Implement `CFG-CON-S01–S09` under `/settings/contacts/*` using ONE shared Settings shell.
Reuse master-data table, configuration form, dependency warning and permission-matrix patterns.
Do not duplicate Team & Access user administration.
Run QA.

## BATCH 6 — States + roles + scope
Apply the source spec’s system states, role behavior and branch/WhatsApp-number scoping.
Do not clone every full page for every state. Prefer deterministic component variants and representative routes such as `?state=no-results`, `?state=error`, `?role=agent`, etc.
Verify no sensitive-field leakage.
Run QA.

## BATCH 7 — Wiring + final audit
Audit every `CON-S`, `CFG-CON-S`, primary CTA and cross-module handoff in the source specification.
Ensure all major states are directly reproducible by route/query.
Fix every FAIL automatically.
Output a final route inventory with PASS/FAIL = PASS for every required surface or a genuine unresolved product blocker.
