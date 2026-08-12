# Catalogue & Orders — Figma Capture Manifest

Generated: 2026-08-12 (session 4), per SKILL.md §13.

Code-first per CLAUDE.md §1/§3: these are deterministic React routes to be
captured into Figma as a review/handoff canvas **after** the batch is
visually validated in the browser — Figma is not used to construct the
screens. Every route below renders from fixture data already present in
`src/modules/catalogue-orders/data/*` — no route depends on manual
click-throughs or ephemeral state that resets on reload, except where noted
("session-only" = created via a prototype mutation, e.g. draft catalogue
creation, and won't survive a hard refresh).

All routes are relative to the app origin, e.g. `http://localhost:5173`.

## 1. Overview

| Capture | Route |
|---|---|
| Commerce Overview (default) | `/catalogue-orders/overview` |
| Overview — dashboard low-stock deep link | `/catalogue-orders/overview?source=low-stock` |
| Overview — dashboard delayed-orders deep link | `/catalogue-orders/overview?status=delayed` |
| Overview — dashboard payments tab deep link | `/catalogue-orders/overview?tab=payments` |
| Overview — Customer 360 handoff | `/catalogue-orders/overview?contactId=contact_rahul_shah&returnTo=/contacts/contact_rahul_shah` |

## 2. Catalogue List (ECO-S02)

| Capture | Route |
|---|---|
| Catalogue List — all catalogues | `/catalogue-orders/catalogues` |
| Filtered — integrated only | `/catalogue-orders/catalogues?sourceMode=integrated` |
| Filtered — uploaded only | `/catalogue-orders/catalogues?sourceMode=uploaded` |
| Filtered — CRM-managed only | `/catalogue-orders/catalogues?sourceMode=crm-managed` |
| Search with no results | `/catalogue-orders/catalogues?q=zzznotfound` |

## 3. Catalogue Explorer (ECO-S03) — two materially different hierarchies

| Capture | Route |
|---|---|
| Jewellery hierarchy (Collection→Metal→Purity→Type→Design) | `/catalogue-orders/catalogues/cat_aurum_festive/explorer` |
| Jewellery hierarchy — drilled one level | `/catalogue-orders/catalogues/cat_aurum_festive/explorer?path=Bridal+Gold` |
| Alternate jewellery hierarchy (Metal→Type→Weight Range→Design) | `/catalogue-orders/catalogues/cat_aurum_lightweight/explorer` |
| Non-jewellery hierarchy (Room→Category→Collection→Product→Finish) | `/catalogue-orders/catalogues/cat_home_decor/explorer` |
| Connector-owned hierarchy (Brand→Category→Collection→Style→Colour) | `/catalogue-orders/catalogues/cat_northline_apparel/explorer` |
| Explorer search | `/catalogue-orders/catalogues/cat_aurum_festive/explorer?q=ring` |

## 4. Catalogue Item / Design Detail (ECO-S04)

| Capture | Route |
|---|---|
| Item detail — overview tab, CRM-owned fields | `/catalogue-orders/catalogues/cat_aurum_festive/items/it_rg_1042` |
| Item detail — attributes tab, field ownership tags | `/catalogue-orders/catalogues/cat_aurum_festive/items/it_rg_1042?tab=attributes` |
| Item detail — read-only source item (Shopify) | `/catalogue-orders/catalogues/cat_northline_apparel/items/it_ap_kur_wht?tab=attributes` |
| Item detail — price-on-request | `/catalogue-orders/catalogues/cat_aurum_festive/items/it_gc_500` |
| Item detail — missing media | `/catalogue-orders/catalogues/cat_home_decor/items/it_wa_canvas_trp` |
| Item detail — broken media | `/catalogue-orders/catalogues/cat_home_decor/items/it_lt_lamp_br` |

## 5. Create/Edit Catalogue (ECO-S05)

| Capture | Route |
|---|---|
| Create catalogue — blank wizard | `/catalogue-orders/catalogues/new` |
| Edit catalogue — CRM-managed | `/catalogue-orders/catalogues/cat_home_decor/edit` |

## 6. Hierarchy & Attribute Setup (ECO-S06)

| Capture | Route |
|---|---|
| Schema setup — hierarchy tab (jewellery) | `/catalogue-orders/catalogues/cat_aurum_festive/schema` |
| Schema setup — attributes tab | `/catalogue-orders/catalogues/cat_aurum_festive/schema?tab=attributes` |
| Schema setup — units tab | `/catalogue-orders/catalogues/cat_aurum_festive/schema?tab=units` |
| Schema setup — non-jewellery hierarchy | `/catalogue-orders/catalogues/cat_home_decor/schema` |
| Schema setup — new catalogue, empty state | `/catalogue-orders/catalogues/cat_home_decor/schema?new=true` |

## 7. Catalogue Import (ECO-S07–S10)

| Capture | Route |
|---|---|
| Import — upload step | `/catalogue-orders/catalogues/cat_aurum_lightweight/import?step=upload` |
| Import — mapping step | `/catalogue-orders/catalogues/cat_aurum_lightweight/import?step=map` |
| Import — validate step | `/catalogue-orders/catalogues/cat_aurum_lightweight/import?step=validate` |
| Import — results, partial success | `/catalogue-orders/catalogues/cat_aurum_lightweight/import?step=result&jobId=import_lightweight_aug02` |
| Import — results, full success (historical) | `/catalogue-orders/catalogues/cat_aurum_lightweight/import?step=result&jobId=import_lightweight_jun10` |

## 8. Media (ECO-S11–S12)

| Capture | Route |
|---|---|
| Media Manager — item with images + video | `/catalogue-orders/catalogues/cat_aurum_festive/media?itemId=it_rg_1042` |
| Media Manager — missing media | `/catalogue-orders/catalogues/cat_home_decor/media?itemId=it_wa_canvas_trp` |
| Media Manager — broken media | `/catalogue-orders/catalogues/cat_home_decor/media?itemId=it_lt_lamp_br` |
| Bulk Media Match — matched/multiple/unmatched/conflicting | `/catalogue-orders/catalogues/cat_aurum_lightweight/media/bulk-match` |

## 9. Inventory (ECO-S13–S14)

| Capture | Route |
|---|---|
| Inventory — all | `/catalogue-orders/inventory` |
| Inventory — pcs-only item | `/catalogue-orders/inventory?q=it_nk_201` |
| Inventory — gm-only item | `/catalogue-orders/inventory?catalogueId=cat_aurum_festive` |
| Inventory — pcs+gm item | `/catalogue-orders/inventory?catalogueId=cat_aurum_lightweight` |
| Inventory — stale spreadsheet source | `/catalogue-orders/inventory?source=uploaded&state=stale` |
| Inventory — integrated + stale combination | `/catalogue-orders/inventory?q=it_ap_kur_wht` |
| Inventory Update drawer — CRM/spreadsheet item | `/catalogue-orders/inventory?drawer=update&itemId=it_rg_1042` |
| Inventory Update drawer — connector-managed item | `/catalogue-orders/inventory?drawer=update&itemId=it_ap_kur_wht` |

## 10. Selections / Carts (ECO-S15–S16)

| Capture | Route |
|---|---|
| Selections list — all | `/catalogue-orders/selections` |
| Selections list — B2B only | `/catalogue-orders/selections?intent=b2b` |
| Selections list — B2C carts only | `/catalogue-orders/selections?intent=b2c` |
| Selections list — abandoned | `/catalogue-orders/selections?status=abandoned` |
| Selection Builder — shared, pending approval | `/catalogue-orders/selections/sel_rahul_shared` |
| Selection Builder — converted to order | `/catalogue-orders/selections/sel_kavita_converted` |
| Selection Builder — draft, under review | `/catalogue-orders/selections/sel_ananya_review` |
| Selection Builder — revised | `/catalogue-orders/selections/sel_deepa_revised` |
| Selection Builder — B2C cart | `/catalogue-orders/selections/sel_arjun_draft` |
| Selection Builder — abandoned cart | `/catalogue-orders/selections/sel_sameer_lost` |
| Selection Builder — new, empty | `/catalogue-orders/selections/new` |

## 11. Catalogue Picker (ECO-S17) — reusable, cross-module entry points

| Capture | Route |
|---|---|
| Picker — standalone, multi-select | `/catalogue-orders/picker` |
| Picker — from Inbox (single contact) | `/catalogue-orders/picker?source=inbox&mode=multi&contactId=contact_rahul_shah&conversationId=conv_rahul_active` |
| Picker — from Automation node config | `/catalogue-orders/picker?source=automation&mode=multi&returnTo=/automation` |
| Picker — scoped to one catalogue | `/catalogue-orders/picker?catalogueId=cat_aurum_festive` |

## 12. Share Preview / Composer (ECO-S18)

| Capture | Route |
|---|---|
| Share Composer — single contact → Inbox | `/catalogue-orders/share?itemIds=it_rg_1042,it_nk_201&contactId=contact_rahul_shah&conversationId=conv_rahul_active` |
| Share Composer — multi-recipient → Campaigns | `/catalogue-orders/share?itemIds=it_rg_1042,it_nk_201,it_bn_110` |

## 13. Orders (ECO-S19–S21)

| Capture | Route |
|---|---|
| Orders list — all | `/catalogue-orders/orders` |
| Orders list — CRM request source | `/catalogue-orders/orders?source=crm-request` |
| Orders list — external sync source | `/catalogue-orders/orders?source=external-sync` |
| Orders list — CRM-managed checkout source | `/catalogue-orders/orders?source=crm-managed-checkout` |
| Orders list — delayed queue | `/catalogue-orders/orders?status=delayed` |
| Order Detail — B2B request, gold ring | `/catalogue-orders/orders/order_gold_ring_request` |
| Order Detail — external synced (Shopify, read-only) | `/catalogue-orders/orders/order_apparel_synced` |
| Order Detail — payment pending | `/catalogue-orders/orders/order_apparel_payment_pending` |
| Order Detail — delivery exception | `/catalogue-orders/orders/order_apparel_delivery_exception` |
| Order Detail — reconciliation required (unmatched) | `/catalogue-orders/orders/order_apparel_unmatched` |
| Order Detail — B2C CRM-managed checkout | `/catalogue-orders/orders/order_decor_checkout` |
| Order Detail — cancelled | `/catalogue-orders/orders/order_bangle_cancelled` |
| Order Detail — payment drawer | `/catalogue-orders/orders/order_apparel_payment_pending?drawer=payment` |
| Order Detail — fulfilment drawer | `/catalogue-orders/orders/order_apparel_delivery_exception?drawer=fulfilment` |
| Order Detail — approval drawer (discount request) | `/catalogue-orders/orders/order_gold_ring_request?drawer=approval` |
| Create Order Request — blank | `/catalogue-orders/orders/new` |
| Create Order Request — prefilled from Selection | `/catalogue-orders/orders/new?catalogueId=cat_aurum_festive&itemIds=it_rg_1042,it_nk_201&contactId=contact_rahul_shah` |

## 14. Returns & Exceptions (ECO-S24–S25)

| Capture | Route |
|---|---|
| Returns list — all | `/catalogue-orders/returns` |
| Returns list — refund type | `/catalogue-orders/returns?type=refund` |
| Return Detail — gateway refund | `/catalogue-orders/returns/return_apparel_gateway` |
| Return Detail — manual refund, approval-gated | `/catalogue-orders/returns/return_decor_manual` |
| Return Detail — replacement, size mismatch | `/catalogue-orders/returns/return_ring_replacement` |
| Return Detail — ineligible/rejected | `/catalogue-orders/returns/return_decor_ineligible` |

## 15. Sync & Audit History (ECO-S26)

| Capture | Route |
|---|---|
| Sync history — all events | `/catalogue-orders/sync` |
| Sync history — filtered by catalogue | `/catalogue-orders/sync?catalogueId=cat_aurum_festive` |
| Sync history — filtered by connector | `/catalogue-orders/sync?connectorId=connector_shopify_northline` |
| Sync history — error/conflict status | `/catalogue-orders/sync?status=error` |

## 16. Permission-restricted state (`?role=` scope param, per `workspace-context.tsx`)

| Capture | Route | Notes |
|---|---|---|
| Permission denied — inventory adjust | `/catalogue-orders/inventory?drawer=update&itemId=it_ap_kur_wht&role=agent` | `agent` lacks `inventory.adjust` (owner/manager only) per `permissions.ts`. |
| Permission denied — connector management | `/catalogue-orders/catalogues/cat_aurum_festive/schema?role=manager` | `integration.manage` is `owner`-only. |
| Permission denied — refund approval | `/catalogue-orders/returns/return_decor_manual?role=agent` | `refund.request`/`approval.approve` exclude `agent`. |

## 17. Multi-branch

| Capture | Route |
|---|---|
| Inventory — Delhi branch | `/catalogue-orders/inventory?branchId=branch_delhi` |
| Inventory — Mumbai branch | `/catalogue-orders/inventory?branchId=branch_mumbai` |
| Inventory — Bengaluru branch | `/catalogue-orders/inventory?branchId=branch_bengaluru` |

## 18. Cross-module handoff surfaces (captured from the *other* module)

| Capture | Route | Owning module |
|---|---|---|
| Inbox → Catalogue tab (AttachmentPicker) | `/inbox` (open a conversation, attachment picker → Catalogue tab) | Inbox |
| Templates → Catalogue Content Slot | `/templates` (composer, insert Catalogue field) | Templates |
| Automation → catalogue node config | `/automation` (builder, node config panel with catalogue reference) | Automation |
| Campaigns → catalogue handoff banner | `/campaigns` (after Share Composer multi-recipient handoff) | Campaigns |
| Contacts → Customer 360 commerce link | `/contacts/contact_rahul_shah` | Contacts |
| Dashboard → Orders & Payments widget | `/` (dashboard home) | Dashboard |

## Notes on session-only states

- Draft catalogue creation (`cat_draft_N` IDs) is a live prototype mutation
  (`createCatalogue` in `data/catalogues.ts`) and resets on page reload — not
  independently capturable by a fixed URL beyond `/catalogue-orders/catalogues/new`
  itself. Capture the wizard steps interactively rather than via a fixed
  post-creation URL.
- Selection/order/return **creation flows** (`/selections/new`, `/orders/new`)
  render deterministically at the listed URLs; the *submitted* result is
  in-memory only, matching every other module's prototype-fidelity pattern.
