---
name: build-catalogue-orders
description: Build or resume the revised Catalogue & Orders module in the shared WhatsApp CRM: flexible catalogues, configurable hierarchies/attributes/units, spreadsheet or connector ingestion, media enrichment, inventory visibility, reusable catalogue picker, B2B saved selections/order requests, B2C cart/checkout handoffs, synchronized orders, exceptions, and cross-module commerce integration.
---

# /build-catalogue-orders

## 0. Mission

Build or resume the revised **Catalogue & Orders** module inside the existing multi-module WhatsApp CRM.

This module must support jewellery B2B, jewellery B2C, hybrid businesses and other product-led SMEs.

The CRM is the **commerce engagement and orchestration layer**, not a replacement ERP/accounting/warehouse application.

## 1. Mandatory reading order

Before editing:

1. Read repository root `CLAUDE.md`.
2. Read this `SKILL.md`.
3. Read `references/Catalogue_Orders_Revised_Final_Requirement.md` from first line to last line.
4. Read `references/ORIGINAL_ecommerce-orders-ux-navigation-screen-workflow-spec.md` from first line to last line.
5. Read `references/Original_to_Revised_Reconciliation.md`.
6. Read `docs/build-status/catalogue-orders.md` if present.
7. Inspect the actual repository.

Repository reality overrides stale status files.

The revised final requirement governs implementation. The original specification is retained for traceability.

## 2. Shared CRM constraints

- Stay inside the common CRM shell.
- Preserve the global left navigation.
- Reuse shared design-system components.
- Reuse existing tenant/role/contact/routing conventions.
- Do not create a separate ecommerce application.
- Do not duplicate Contacts, Inbox, Calling, Templates, Campaigns, Automation, Team & Access, AI, Reports or Settings.
- Do not implement production ERP/Shopify/WooCommerce/payment/logistics APIs.
- Use deterministic prototype fixtures.
- Every meaningful screen/state must be addressable by route/query state.
- Do not commit, push, merge, reset, clean, checkout or switch branches.
- Keep unrelated completed module changes minimal and additive.

## 3. Non-negotiable product invariants

### 3.1 Flexible catalogue hierarchy
Never hard-code `Collection → Product → Variant`.

Hierarchy must be data-driven and catalogue-specific.

Prototype must demonstrate at least:
- one jewellery hierarchy;
- one materially different hierarchy.

### 3.2 Hierarchy and attributes are separate
Hierarchy controls navigation/grouping.
Attributes describe the item.

### 3.3 Source modes
Every catalogue supports:
- Integrated;
- Uploaded;
- CRM-managed.

Hybrid field ownership is allowed.

### 3.4 Field-level source ownership
Show:
- CRM-owned/editable;
- external-owned/read-only;
- stale;
- connector-writeable;
- Open in source.

### 3.5 Units
Support at minimum:
- PCS;
- GM;
- KG;
- PAIR;
- SET;
- BOX;
- METER;
- CUSTOM.

Demonstrate jewellery inventory with both `pcs` and `gm`.

### 3.6 Media
Images/videos can be appended after import.
Bulk media matching is core.

### 3.7 Business modes
B2B:
`Saved Selection → Order Request → ERP/External Order`

B2C:
`Cart → Checkout → Shopify/Woo/Website/CRM prototype checkout`

Do not force B2B through checkout.

### 3.8 Reusable Catalogue Picker
One reusable picker contract must serve:
- Catalogue & Orders;
- Inbox;
- Campaigns;
- Templates;
- Automation;
- Contacts;
- AI handoff.

### 3.9 Messaging boundary
- single contact/conversation → Inbox;
- multiple recipients/segment → Campaigns.

### 3.10 ERP boundary
Do not build universal accounting, GST ledger, stock valuation, manufacturing, procurement, warehouse, invoice accounting, settlement or final refund processing.

## 4. Revised module information architecture

Recommended tabs:
- Overview
- Catalogues
- Inventory
- Selections / Carts
- Orders
- Returns & Exceptions

Visible label may adapt:
- B2B: Selections
- B2C: Carts
- Hybrid: Selections & Carts

Underlying routes remain stable.

## 5. Required screens

| ID | Surface |
|---|---|
| ECO-S01 | Commerce Overview |
| ECO-S02 | Catalogue List |
| ECO-S03 | Catalogue Explorer |
| ECO-S04 | Catalogue Item / Design Detail |
| ECO-S05 | Create/Edit Catalogue |
| ECO-S06 | Hierarchy & Attribute Setup |
| ECO-S07 | Catalogue Import — Upload |
| ECO-S08 | Catalogue Import — Mapping |
| ECO-S09 | Catalogue Import — Validate |
| ECO-S10 | Catalogue Import — Results |
| ECO-S11 | Media Manager |
| ECO-S12 | Bulk Media Match |
| ECO-S13 | Inventory & Availability |
| ECO-S14 | Inventory Update |
| ECO-S15 | Saved Selections / Carts List |
| ECO-S16 | Selection / Cart Builder |
| ECO-S17 | Catalogue Picker |
| ECO-S18 | Share Preview / Composer |
| ECO-S19 | Order Requests & Orders |
| ECO-S20 | Order Detail |
| ECO-S21 | Create Order Request |
| ECO-S22 | Payment / Commercial Status |
| ECO-S23 | Delivery / Fulfilment Exception |
| ECO-S24 | Returns & Exceptions List |
| ECO-S25 | Return / Replacement Detail |
| ECO-S26 | Sync & Audit History |
| ECO-S27 | Approval / Controlled Action |

Settings/owning destinations:
- ECO-C01 Commerce Setup Hub
- ECO-C02 Connector Setup
- ECO-C03 Source Mapping & Field Ownership
- ECO-C04 Catalogue Schema / Units / Policies
- ECO-C05 Order / Payment / Fulfilment Lifecycle Rules
- ECO-P01 Automation recovery/follow-up
- ECO-P02 AI recommendations
- ECO-P03 Reports commerce analytics

## 6. Route adapter

Prefer existing repo route style.

If placeholder-only, use:

```text
/catalogue-orders
/catalogue-orders/overview
/catalogue-orders/catalogues
/catalogue-orders/catalogues/new
/catalogue-orders/catalogues/:catalogueId
/catalogue-orders/catalogues/:catalogueId/explorer
/catalogue-orders/catalogues/:catalogueId/schema
/catalogue-orders/catalogues/:catalogueId/items/:itemId
/catalogue-orders/catalogues/:catalogueId/import?step=upload
/catalogue-orders/catalogues/:catalogueId/import?step=map
/catalogue-orders/catalogues/:catalogueId/import?step=validate
/catalogue-orders/catalogues/:catalogueId/import?step=result
/catalogue-orders/catalogues/:catalogueId/media
/catalogue-orders/catalogues/:catalogueId/media/bulk-match
/catalogue-orders/inventory
/catalogue-orders/selections
/catalogue-orders/selections/new
/catalogue-orders/selections/:selectionId
/catalogue-orders/picker
/catalogue-orders/share
/catalogue-orders/orders
/catalogue-orders/orders/new
/catalogue-orders/orders/:orderId
/catalogue-orders/returns
/catalogue-orders/returns/:returnId
/catalogue-orders/sync
```

Use deterministic query states for drawers/modals/roles/edge states when consistent with the repo.

## 7. Core domain model

Prefer existing shared types and extend additively.

Required concepts:
- Catalogue
- HierarchyLevel
- CatalogueAttribute
- CatalogueItem
- InventoryPosition
- MediaAsset
- SavedSelection
- OrderRequest
- Order
- SyncEvent
- ConnectorCapability

### Catalogue
Fields:
- id;
- tenantId;
- name;
- sourceMode;
- connectorId;
- sourceStatus;
- hierarchySchema;
- attributeSchema;
- unitSchema;
- branches;
- sourceMapping;
- lastSync;
- status.

### CatalogueItem
Fields:
- id;
- catalogueId;
- hierarchyPath;
- item/design code;
- SKU;
- externalId;
- title;
- attributes;
- variants/options;
- priceMode;
- price;
- media;
- inventory;
- collections;
- tags;
- whatsappCaption;
- branchVisibility;
- field ownership;
- status;
- lastSync;
- audit.

### InventoryPosition
Fields:
- itemId;
- variantId;
- branch/location;
- primaryUnit;
- primaryQuantity;
- optional secondaryUnit;
- optional secondaryQuantity;
- source;
- updatedAt;
- stale.

### SavedSelection
Fields:
- contact;
- conversation;
- owner;
- branch;
- event/source;
- items;
- requested pieces/weight;
- notes;
- status;
- sharedAt;
- orderRequest link;
- audit.

### OrderRequest / Order
Fields:
- source;
- contact;
- selection;
- branch;
- owner;
- requested snapshot;
- confirmed snapshot;
- externalOrderId;
- payment;
- fulfilment;
- return/refund;
- sync;
- timeline.

## 8. Deterministic fixtures

Must demonstrate:
- 2+ catalogues;
- 2+ hierarchy schemas;
- integrated jewellery catalogue;
- uploaded jewellery catalogue;
- CRM-managed non-jewellery catalogue;
- hybrid field ownership;
- pcs-only inventory;
- gm measurement;
- pcs + gm;
- fixed/offer/price-on-request/dynamic prices;
- missing media;
- images + video;
- matched/unmatched bulk media;
- stale source;
- partial import;
- multiple branches;
- Saved Selection;
- B2B Order Request;
- B2C Cart;
- external Order;
- payment exception;
- delivery exception;
- return/refund;
- restricted role.

No random runtime data.

## 9. Revised flow coverage

Cover:
- ECO-F01 Connect external catalogue
- ECO-F02 Create CRM catalogue
- ECO-F03 Spreadsheet upload
- ECO-F04 Map hierarchy
- ECO-F05 Map attributes/units
- ECO-F06 Validate/import
- ECO-F07 Media enrichment
- ECO-F08 Bulk media match
- ECO-F09 Inventory update/sync
- ECO-F10 Explore/filter
- ECO-F11 Single-contact Inbox share
- ECO-F12 Multi-recipient Campaign handoff
- ECO-F13 Template catalogue slot
- ECO-F14 Automation catalogue use
- ECO-F15 Saved Selection
- ECO-F16 B2B Order Request
- ECO-F17 B2C cart/checkout
- ECO-F18 External Order sync
- ECO-F19 Payment request/status
- ECO-F20 Fulfilment exception
- ECO-F21 Cancel/return/refund request
- ECO-F22 Sync conflict resolution
- ECO-F23 Customer 360 commerce history
- ECO-F24 Reports handoff

## 10. Cross-module rules

### Inbox
Only add the minimum hooks to:
- open Catalogue Picker;
- consume selected item IDs;
- create/open Saved Selection;
- open linked order/return.

### Campaigns
Accept catalogue selection/filter payload.
Do not rebuild Campaigns.

### Templates
Represent Catalogue Content Slot.
Do not duplicate catalogue item data inside templates.

### Automation
Use catalogue entity/event handoffs.
Do not build automation logic here.

### Contacts
Show/route commerce history.
Do not duplicate customer management.

### Calling
Deep-link commerce follow-up.

### Team & Access
Respect existing role model and permissions.

### AI Assistance
Recommendation returns candidate item IDs.
Catalogue Picker is the final human-controlled selector.

### Reports
Deep-link current filters/entity IDs.

### Settings
Own connectors/source mapping/policies semantically.

## 11. Build batches

Maintain:
`docs/build-status/catalogue-orders.md`

### Batch 0 — Audit
- read all references;
- inspect repo/module/shared shell;
- inspect routes/domain/navigation;
- create coverage file;
- run baseline build.

### Batch 1 — Domain/schema foundations
- hierarchy;
- attributes;
- units;
- source modes;
- field ownership;
- fixtures;
- routes/nav.

Exit: two hierarchy schemas render from data.

### Batch 2 — Catalogue management
Build S02–S06.

### Batch 3 — Import
Build S07–S10.

Must show hierarchy mapping, attributes, units, duplicates, partial result and re-import/update.

### Batch 4 — Media
Build S11–S12.

Must show after-import enrichment, cover/reorder, video, bulk match and unmatched states.

### Batch 5 — Inventory
Build S13–S14.

Must show pcs, gm, pcs+gm, integrated read-only, spreadsheet update, CRM adjustment and stale source.

### Batch 6 — Picker + sharing
Build S17–S18.

Wire Inbox, Campaigns, Templates and Automation handoffs.

### Batch 7 — Selections/Carts
Build S15–S16.

Must show B2B Saved Selection, requested pcs/weight, revision/convert and B2C cart mode.

### Batch 8 — Orders
Build S19–S21.

Must show CRM request, external order, pending sync, reconciliation, read-only external source and Open in source.

### Batch 9 — Commercial/exception surfaces
Build S22–S25 and S27.

Keep payment/fulfilment/cancellation/refund connector-aware.

### Batch 10 — Overview + audit
Build S01 + S26.

Overview is action-oriented, not Reports duplication.

### Batch 11 — Cross-module hardening
Verify Inbox, Campaigns, Templates, Automation, Contacts, Calling, Team & Access, AI, Reports, Settings.

### Batch 12 — States/capture/verification
- roles;
- multi-branch;
- source states;
- edge states;
- coverage;
- capture manifest;
- browser smoke test;
- build.

## 12. Coverage audit

Create:
`docs/build-status/catalogue-orders-source-coverage.md`

Include tables for:
1. S01–S27;
2. C01–C05;
3. P01–P03;
4. F01–F24;
5. original sections A–M;
6. edge-state families;
7. cross-module contracts;
8. exclusions/relocations;
9. additions.

Allowed states:
- PASS
- HANDOFF
- CONNECTOR-DEPENDENT
- PHASE-2
- DEFERRED-BY-SOURCE
- BLOCKED
- FAIL

No silent omission.

## 13. Capture manifest

Create:
`docs/figma/catalogue-orders-capture-manifest.md`

Include deterministic routes for:
- Overview;
- Catalogue List;
- jewellery hierarchy Explorer;
- alternate hierarchy Explorer;
- Item Detail;
- read-only source Item;
- schema setup;
- import upload/map/validate/result;
- media manager;
- bulk media match;
- unmatched media;
- pcs inventory;
- gm inventory;
- pcs+gm inventory;
- stale integrated source;
- Saved Selection;
- B2C Cart;
- Catalogue Picker;
- Inbox share;
- Campaign handoff;
- Template slot;
- Automation handoff;
- Order Request;
- external Order;
- payment exception;
- delivery exception;
- return/refund;
- permission denied;
- multi-branch;
- sync/audit.

## 14. Browser verification

Before COMPLETE, smoke-test:
1. Catalogue List → Create;
2. hierarchy setup;
3. jewellery Explorer;
4. alternate Explorer;
5. Item Detail;
6. spreadsheet import;
7. partial import;
8. media enrichment;
9. bulk media match;
10. pcs/gm inventory;
11. Saved Selection;
12. single-contact → Inbox;
13. multi-contact → Campaigns;
14. Template slot;
15. Automation handoff;
16. B2B Order Request;
17. B2C checkout handoff;
18. external Order read-only source;
19. payment/fulfilment exception;
20. return/refund request;
21. permission denied;
22. stale/sync error;
23. browser Back/return context.

Check console errors.

## 15. Completion gate

Only set `Overall: COMPLETE` when:
- revised requirement read end-to-end;
- original source read end-to-end;
- repo audited;
- two hierarchy schemas work;
- configurable attributes work;
- pcs/gm work;
- import maps hierarchy + attributes + inventory;
- media enrichment works;
- bulk media match works;
- integrated/uploaded/CRM sources exist;
- field ownership exists;
- Catalogue Picker is reusable;
- Inbox/Campaigns/Templates/Automation handoffs work;
- Saved Selection works;
- B2B Order Request works;
- B2C checkout handoff is represented;
- external order sync/read-only state is clear;
- connector-aware actions are clear;
- permissions/branch states work;
- S01–S27 covered;
- F01–F24 covered;
- C/P handoffs covered;
- no unresolved core FAIL;
- capture manifest exists;
- typecheck passes if defined;
- `npm run build` passes;
- browser smoke test completed where practical;
- status file reflects actual repo.

## 16. Autonomous resume

On each invocation:
1. inspect status;
2. inspect actual code;
3. identify genuine gaps;
4. continue from first gap;
5. preserve completed work;
6. update status before exit;
7. do not restart because a previous Claude session hit max turns.

## 17. Final run response

Report:
- COMPLETE / IN PROGRESS;
- pre-existing work found;
- batches completed;
- key files/routes/states changed;
- revised requirements closed;
- original-source gaps closed;
- build result;
- browser result;
- remaining work.

Never claim COMPLETE when completion gates fail.
