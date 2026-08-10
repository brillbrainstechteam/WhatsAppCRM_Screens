# Contacts — Code-First Adapter

## Authority
Use the included `Contacts_Module_Claude_Figma_Generation_Specification.docx` as the functional/screen authority, with this adapter changing only the **execution method** from direct Figma construction to React-first implementation.

## Important normalization
- `CON-S10` = Contact Reports.
- `CON-S19` = Add/Edit Contact drawer.

## React route contract
### Full pages
- `CON-S01` → `/contacts`
- `CON-S02` → `/contacts/all`
- `CON-S03` → `/contacts/customer/:contactId`
- `CON-S04` → `/contacts/segments`
- `CON-S05` → `/contacts/segments/:segmentId`
- `CON-S06` → `/contacts/segments/new` and `/contacts/segments/:segmentId/edit`
- `CON-S07` → `/contacts/imports`
- `CON-S08` → `/contacts/imports/jobs/:jobId`
- `CON-S09` → `/contacts/data-quality`
- `CON-S10` → `/contacts/reports`
- `CON-S11` → `/contacts/data-quality/duplicates/:clusterId`

### Drawers/modals on contextual pages
- `CON-S12` → `?drawer=advanced-filter`
- `CON-S13` → `?drawer=assign`
- `CON-S14` → `?drawer=tags`
- `CON-S15` → `?drawer=stage-followup`
- `CON-S16` → `?drawer=export`
- `CON-S17` → `?drawer=consent`
- `CON-S18` → `?modal=confirm&action=...`
- `CON-S19` → `?drawer=contact&mode=add|edit&contactId=...`
- `CON-S28` → `?modal=google-contacts`

### Import wizard
Use one wizard shell and deterministic step routes:
- `CON-S20` → `/contacts/imports/new/method`
- `CON-S21` → `/contacts/imports/new/source?method=csv|intelligent|google|mobile|vcf`
- `CON-S22` → `/contacts/imports/new/mapping`
- `CON-S23` → `/contacts/imports/new/validation`
- `CON-S24` → `/contacts/imports/new/extraction`
- `CON-S25` → `/contacts/imports/new/preview`
- `CON-S26` → `/contacts/imports/new/processing`
- `CON-S27` → `/contacts/imports/new/results`

### Settings
- `/settings/contacts/fields`
- `/settings/contacts/tags`
- `/settings/contacts/lifecycle`
- `/settings/contacts/classification`
- `/settings/contacts/sources`
- `/settings/contacts/assignment`
- `/settings/contacts/consent`
- `/settings/contacts/integrations`
- `/settings/contacts/permissions`

## Execution rules
- Do not create separate HTML files.
- Build reusable React components in the existing app.
- Do not regenerate the global shell if it already exists.
- Use query-state routes so drawers/errors/no-results can be opened directly for Figma capture.
- Use realistic deterministic CRM data.
- Build only Contacts; other modules remain placeholder destinations.
