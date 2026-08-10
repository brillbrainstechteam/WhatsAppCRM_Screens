# Inbox Source Coverage Audit

## Review status

The full uploaded **Inbox Module Specification.docx** was reviewed across all 65 pages before creating this skill pack.

The source contains:

- 24 canonical screen/state IDs: `INB-S01`–`INB-S24`;
- 38 UX flows: `INB-F01`–`INB-F38`;
- 10 end-to-end workflows: `INB-E2E-01`–`INB-E2E-10`;
- cross-module navigation context;
- drawer/popover/modal guidance;
- 17 system/edge-state groups;
- role/permission behavior;
- multi-tenant/branch/WhatsApp-number rules;
- 30 product-decision areas with recommended defaults or unresolved items;
- responsive desktop/tablet/mobile architecture;
- final prototype chain.

## Section-by-section normalization

| Source section | Preserved in skill pack |
|---|---|
| A. Product & Module Overview | INBOX_GENERATION_SPEC §§1–3; SKILL core principle |
| B. Module Boundaries | INBOX_GENERATION_SPEC §4; SKILL scope boundary |
| C. Module Sitemap | INBOX_GENERATION_SPEC §5 |
| D. Screen Inventory | INBOX_GENERATION_SPEC §§6–9; CODE_FIRST_ADAPTER §7 |
| E. UX Flow Matrix | INBOX_GENERATION_SPEC §10; BATCHES §§1–6 |
| F. Detailed E2E Workflows | INBOX_GENERATION_SPEC §11; Batch 6 audit |
| G. Cross-Module Navigation | INBOX_GENERATION_SPEC §12; CODE_FIRST_ADAPTER §15 |
| H. Modal / Drawer / Wizard Map | INBOX_GENERATION_SPEC §13; CODE_FIRST_ADAPTER §§6–7 |
| I. System & Edge States | INBOX_GENERATION_SPEC §14; CODE_FIRST_ADAPTER §9; Batch 5 |
| J. Role & Permission Behaviour | INBOX_GENERATION_SPEC §16; Batch 5 |
| K. Multi-Tenant / Branch | INBOX_GENERATION_SPEC §17; Batch 5 |
| L. Product Decisions | INBOX_GENERATION_SPEC §15; SKILL prototype defaults |
| M. Prototype Completeness | Batch 6 full audit |
| Recommended desktop architecture | INBOX_GENERATION_SPEC §18; CODE_FIRST_ADAPTER §13 |
| Responsive behavior | INBOX_GENERATION_SPEC §18; Batches 1 and 5 |
| Core UX principle | SKILL + INBOX_GENERATION_SPEC §19 |
| Final prototype chain | Route/overlay mapping + Batch 6 |

## Important normalization findings

### 1. S22–S24 omission in later source checklist

The canonical screen inventory defines **S01 through S24**, but the later "Screen Entry Points" checklist explicitly lists only S01 through S21. This pack treats that as a checklist omission, not a reason to drop:

- S22 Message Status Detail;
- S23 Message Failure Detail;
- S24 Permission / Restricted State.

They are explicitly included in the skill completion gate and Batch 6 audit.

### 2. Inbox Settings has no separate screen-ID inventory

The source defines a Settings → Inbox Configuration sitemap but does not assign `CFG-INB-*` screen IDs or detailed screen architecture. This pack therefore does **not invent** configuration screens. Inbox links to the owning Settings/Team/Templates/Automation surfaces.

### 3. Recommended defaults vs confirmed requirements

Section L mixes unresolved questions with recommended defaults. This pack preserves that distinction.

Most recommended defaults are used for prototype consistency. Two items remain explicitly decision-dependent rather than silently resolved:

- assignment behavior when an agent is unavailable;
- exact hierarchy for branch/number-specific configuration.

### 4. Workspace-first architecture preserved

The source states Inbox should behave primarily as one operational workspace. Therefore S02–S19 and S22–S24 are mostly panes/states/overlays inside `/inbox`, not separate unrelated React pages.

### 5. Responsive requirement preserved

Desktop, tablet, and mobile behavior are source requirements. The build skill requires responsive behavior while limiting final Figma captures to representative responsive states to avoid unnecessary duplication.

## Scope integrity check

The skill explicitly prevents Inbox from taking ownership of:

- Contacts administration;
- template administration;
- user/team administration;
- automation builders;
- catalogue administration;
- WhatsApp setup;
- advanced reporting;
- backend messaging infrastructure.

This matches the source module boundaries.
