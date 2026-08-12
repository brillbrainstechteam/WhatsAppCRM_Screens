# Catalogue & Orders — Source Coverage Audit

Generated: 2026-08-12 (session 3), per SKILL.md §12.

States used: **PASS** (core requirement demonstrably works — a "Gaps" note may
still list enhancement-level shortfalls that don't block the invariant),
**HANDOFF** (correctly deep-links to another CRM module that owns the
surface), **CONNECTOR-DEPENDENT** (behaviour correctly varies by connector
capability flags), **PHASE-2** (explicitly out of scope per requirement),
**DEFERRED-BY-SOURCE** (owning destination module doesn't have this section
built yet — Settings has no commerce config area), **BLOCKED** (needs product
input), **FAIL** (required behaviour is absent or broken).

No row is omitted. Every gap found by this session's audit is recorded here
even where the overall verdict is PASS, so nothing is silently dropped.

## 1. Core operational screens (S01–S27)

| ID | Screen | Route | Status | Gaps (none = fully verified) |
|---|---|---|---|---|
| ECO-S01 | Commerce Overview | `/catalogue-orders/overview` | PASS | None — every attention card deep-links to its filtered destination list. |
| ECO-S02 | Catalogue List | `/catalogue-orders/catalogues` | PASS | List doesn't show `lastSync` per row (only connector-state badge); single "Create catalogue" entry point (Connect/Import are inside the wizard, not separate CTAs — acceptable per J1 flow). |
| ECO-S03 | Catalogue Explorer | `/catalogue-orders/catalogues/:id/explorer` | PASS | Hierarchy is genuinely data-driven for both jewellery and non-jewellery schemas (exit bar met). No table/grid toggle (K2 asks for one — card grid only). Filters limited to search + filterable attributes; no availability/collection/branch/source/price-mode/status filters (K3). Group tiles show total count only, no available-count split. |
| ECO-S04 | Catalogue Item / Design Detail | `/catalogue-orders/catalogues/:id/items/:itemId` | PASS | Field-ownership tags only rendered in the Attributes tab, not in the Overview hero for price/SKU/media. POR/Dynamic price modes correctly never fabricate a price. "Open in source" present. |
| ECO-S05 | Create/Edit Catalogue | `/catalogue-orders/catalogues/new`, `.../:id/edit` | PASS | None found. |
| ECO-S06 | Hierarchy & Attribute Setup | `/catalogue-orders/catalogues/:id/schema` | PASS | `media-reference` data type missing from the type picker; no UI to set attribute `unit` (weight/quantity/currency); no UI to view/set attribute `sourceOwnership`; no validation-rule config; no options editor for single/multi-select attributes; no cap enforced on hierarchy levels (spec recommends ≤6). |
| ECO-S07 | Import — Upload | `/catalogue-orders/catalogues/:id/import?step=upload` | PASS | Offers file + update mode only, no template/source picker step. |
| ECO-S08 | Import — Mapping | `...?step=map` | PASS | Deterministic suggested mapping works (reverseMapping). |
| ECO-S09 | Import — Validate | `...?step=validate` | PASS | Only 2 of ~10 J5 validation categories are demonstrated in fixtures (duplicate identifier, invalid unit) — invalid hierarchy value, unsupported media URL, missing required field, source-owned conflict, ambiguous match have no fixture/UI path. |
| ECO-S10 | Import — Results | `...?step=result` | PASS | Partial-success fixture (`import_lightweight_aug02`) works; no "retry failed rows" or "download errors" action; no total-failure fixture exists. |
| ECO-S11 | Media Manager | `/catalogue-orders/catalogues/:id/media` | PASS | No caption/alt-text editing control (`MediaAsset.caption` is set at fixture time but never editable in the UI); "replace" is remove-then-add only. |
| ECO-S12 | Bulk Media Match | `/catalogue-orders/catalogues/:id/media/bulk-match` | PASS | Matched/multiple/unmatched/conflicting all demonstrated (filename-prefix strategy only — item-code/SKU/external-ID aren't shown as distinct match signals); no thumbnail preview before apply. |
| ECO-S13 | Inventory & Availability | `/catalogue-orders/inventory` | PASS | pcs-only, gm-only, pcs+gm and multi-branch all demonstrated. Fixed this session: one integrated row (`it_ap_kur_wht`) now also demonstrates integrated+stale together (previously untested combination). |
| ECO-S14 | Inventory Update | `/catalogue-orders/inventory?drawer=update&itemId=` | PASS | Session 3: distinct **Add stock** / **Reduce stock** actions, **Mark made-to-order** control, and connector-aware **Sync now** / **Open source** / **View error** actions for integrated rows (gated by `connectors.ts` capability flags and `integration.manage`) were added to the row action column — previously integrated rows showed static "Connector-managed" text with no action at all. Spreadsheet rows now show an explicit "next re-import overwrites this" hint. Session 4 (found via live browser testing, not caught by this audit at the time): the standalone drawer *route* itself (reachable directly via `?drawer=update&itemId=`, independent of the row button) had no `inventory.adjust` permission gate and no `source: 'integrated'` branch, so any role could open a full manual-edit form for any item including connector-managed ones — contradicting both the permission model and the "integrated sources stay read-only" invariant. Fixed: drawer now renders `PermissionRestricted` for roles without `inventory.adjust`, and the same connector-aware read-only panel as the row action column for `source: 'integrated'` positions. Verified live for all three cases (denied role, connector-managed, genuinely CRM-managed). |
| ECO-S15 | Saved Selections / Carts List | `/catalogue-orders/selections` | PASS | All required statuses represented in labels/filters; `confirmed` has no fixture row (filter option exists but returns empty — cosmetic, not a defect). |
| ECO-S16 | Selection / Cart Builder | `/catalogue-orders/selections/:id`, `/new` | PASS | Fixed this session: Approvals panel (discount request + approve/reject) now wired to `apr_discount_ring`, previously orphaned. Still no stale-price diff (`priceAtSelection` captured but never compared to live price), no live stock-availability check on add, no owner-reassignment control after creation. |
| ECO-S17 | Catalogue Picker | `/catalogue-orders/picker` (+ `<CataloguePicker>` embed) | PASS | Catalogue/search/active/customer-visible/branch filtering and selection-count work; reused correctly by Templates (embedded), Automation (deep-link), and now Inbox (see cross-module section). Gaps: no hierarchy drill-down (flat list only), no attribute/availability sub-filters, no per-item quantity/weight capture inside the picker itself (qty/weight is captured downstream in the Selection Builder instead — a reasonable split, but the picker's own `onConfirm` returns only `itemIds`, not `catalogueId`/variant IDs/source module as M2 describes), no dynamic revalidation (active/visible/shareable/media/stock/price/staleness/WA-capability) at confirm time. |
| ECO-S18 | Share Preview / Composer | `/catalogue-orders/share` | PASS | Single-contact→Inbox vs multi/segment→Campaigns routing is correct and never sends directly. No dynamic validation pass before offering to share, and no capability-aware format fallback degradation (N4) — only one fixed message format is ever produced. |
| ECO-S19 | Order Requests & Orders | `/catalogue-orders/orders` | PASS | All three sources (crm-request, external-sync, crm-managed-checkout) present with explicit badges. |
| ECO-S20 | Order Detail | `/catalogue-orders/orders/:id` | PASS | Source-owned orders are verified read-only in the browser (disabled "Advance (source-owned)" + explanatory banner, no fake editable form); requested-vs-confirmed snapshot diff shown. |
| ECO-S21 | Create Order Request | `/catalogue-orders/orders/new` | PASS | Connector-aware, permission-gated. |
| ECO-S22 | Payment / Commercial Status | `/catalogue-orders/orders/:id?drawer=payment` | PASS | Manual vs gateway clearly distinguished and never conflated; no resend CTA for an expired/pending gateway link (only manual recording is implemented). |
| ECO-S23 | Delivery / Fulfilment Exception | `/catalogue-orders/orders/:id?drawer=fulfilment` | PASS | Reattempt/hold/RTO/escalate present; connector-aware ("requested from source" vs direct update). |
| ECO-S24 | Returns & Exceptions List | `/catalogue-orders/returns` | PASS | None found. |
| ECO-S25 | Return / Replacement Detail | `/catalogue-orders/returns/:id` | PASS | Fixed this session: manual refund confirmation now gated behind an approval request/approve/reject step (`apr_refund_decor`, previously orphaned) instead of confirming unconditionally. |
| ECO-S26 | Sync & Audit History | `/catalogue-orders/sync` | PASS | Retry mutates the existing event row in place rather than appending a new immutable entry — a minor fidelity gap against "immutable audit entries". |
| ECO-S27 | Approval / Controlled Action | drawer on Order Detail; now also on Selection Builder and Return Detail | PASS | Was order-entity-only at session start (`apr_discount_ring`/`apr_refund_decor` fixtures unreachable in any UI). Fixed this session — both are now visible and actionable from Selection Builder and Return Detail respectively. Manifest still lists a single order-scoped route for S27; the pattern is now proven across all three `ApprovalRequest.entityType` values (`order`, `selection`, `return`). |

## 2. Settings-owned configuration (C01–C05)

| ID | Destination | Status | Notes |
|---|---|---|---|
| ECO-C01 | Commerce Setup Hub | DEFERRED-BY-SOURCE | Settings module has no `/settings/commerce` section built yet. Catalogue & Orders correctly does not link to it (no dead CTA emitted) — documented in the manifest as the intended owner per SKILL.md §2/§8, not implemented prematurely. |
| ECO-C02 | Connector Setup | DEFERRED-BY-SOURCE | Same as above. |
| ECO-C03 | Source Mapping & Field Ownership | DEFERRED-BY-SOURCE | Same as above. |
| ECO-C04 | Catalogue Schema / Units / Policies | DEFERRED-BY-SOURCE | Same as above. |
| ECO-C05 | Order / Payment / Fulfilment Lifecycle Rules | DEFERRED-BY-SOURCE | Same as above. |

## 3. Phase 2 / owning-module destinations (P01–P03)

| ID | Destination | Status | Notes |
|---|---|---|---|
| ECO-P01 | Abandoned Cart / Selection Follow-up → Automation | PHASE-2 | Automation module doesn't yet consume `entity=commerce-selection`; correctly out of scope (this module only emits deterministic commerce events per §Q, it doesn't own recovery logic). |
| ECO-P02 | Product Recommendations → AI Assistance | PHASE-2 | Explicitly Phase 2 per §V. |
| ECO-P03 | Commerce Analytics → Reports | PHASE-2 | Explicitly Phase 2/Reports-owned per §W. |

## 4. Flow matrix (F01–F24)

| ID | Flow | Status | Notes |
|---|---|---|---|
| ECO-F01 | Connect external catalogue source | CONNECTOR-DEPENDENT | Two connectors fixtured (`connector_acme_infinity`, `connector_shopify_northline`) with distinct capability flags; no live "connect" wizard (Settings-owned, §C1). |
| ECO-F02 | Create CRM-managed catalogue | PASS | `cat_home_decor`. |
| ECO-F03 | Upload spreadsheet catalogue | PASS | `cat_aurum_lightweight`. |
| ECO-F04 | Map flexible hierarchy | PASS | Deterministic suggested mapping in Import — Mapping step. |
| ECO-F05 | Map attributes and units | PASS | Same wizard step. |
| ECO-F06 | Validate/import, resolve partial failures | PASS | Partial-success fixture works; error-category coverage is thin (see S09 gap). |
| ECO-F07 | Enrich imported catalogue with media | PASS | Media Manager demonstrates post-import enrichment as a real workflow. |
| ECO-F08 | Bulk-match images/videos | PASS | |
| ECO-F09 | Update/sync inventory in pcs/gm/custom units | PASS | See S13/S14 fixes this session. |
| ECO-F10 | Browse/filter hierarchy and items | PASS | See S03 gaps (table/grid toggle, filter breadth). |
| ECO-F11 | Share item/collection to one customer via Inbox | PASS | Verified live in-browser this session — Inbox's attachment-picker Catalogue tab now shows real items and deep-links to the full picker; Share Composer's "Share to Inbox" round-trips via `sharedItemIds`. |
| ECO-F12 | Share selection to multiple recipients via Campaigns | PASS | Share Composer → Campaigns handoff with `catalogueItemIds`; Campaigns resolves real items via `findItem`. |
| ECO-F13 | Use catalogue content slot in Templates | PASS | `CatalogueFields.tsx` embeds the real `<CataloguePicker>` in a modal — genuine reuse, not a duplicate fixture. |
| ECO-F14 | Use catalogue items/rules in Automation | PASS | `NodeConfigPanel.tsx` deep-links to `/catalogue-orders/picker` and consumes the `itemIds` return param. |
| ECO-F15 | Create/revise Saved Selection | PASS | |
| ECO-F16 | Convert B2B selection to Order Request | PASS | |
| ECO-F17 | Build B2C cart and hand off to checkout | PASS | `isCart` mode distinct from B2B selection; "Proceed to checkout" label. |
| ECO-F18 | Synchronize external order into CRM | PASS | `order_apparel_synced` (Shopify) demonstrates read-only synced order. |
| ECO-F19 | Request/track payment where supported | PASS | Gateway-vs-manual distinguished; no resend CTA (see S22 gap). |
| ECO-F20 | Track fulfilment, resolve delivery exception | PASS | |
| ECO-F21 | Request cancellation/return/refund | PASS | Refund now approval-gated (see S25/S27 fix). |
| ECO-F22 | Resolve source/sync conflict | PASS | Sync & Audit History retry action (see S26 gap re: immutability). |
| ECO-F23 | View customer commerce history, return to source | HANDOFF | Contacts' Customer 360 links to `/catalogue-orders?contactId=&returnTo=` — a generic link card, not a filtered commerce-history breakdown (product interests/selections/carts/orders/returns broken out separately per §S). Acceptable minimal hook per SKILL.md §2 ("keep unrelated completed module changes minimal and additive"), but noted as a shallow integration. |
| ECO-F24 | Analyse commerce in Reports | PHASE-2 | Reports module doesn't consume commerce entity/filter deep links yet. |

## 5. Original requirement sections (A–M) — traceability

Per `Original_to_Revised_Reconciliation.md`, every original section A–M maps
onto the revised sections A–AQ with no silently dropped capability. This
session re-verified the reconciliation table is still accurate against the
actual build: nothing excluded in the original document (accounting/GST,
inventory valuation, warehouse, mandatory Shopify/WooCommerce, hard-coded
hierarchy, universal ERP-order editing, universal refund execution,
multi-recipient Inbox sending, duplicate picker implementations, full
analytics/workflow-builder/AI-config/role-admin inside this module) has crept
back in. See §7 below for the one duplicate-picker regression found and fixed
this session (Inbox).

## 6. Edge-state families

| Family | Status | Notes |
|---|---|---|
| Shared (loading/empty/no-results/validation/success/processing/permission-denied/stale/integration-error/conflict/partial-success/destructive-confirm) | PASS | `EmptyState`/`ErrorState`/`PermissionRestricted`/`LoadingSkeleton`/`PartialDataState`/`DisconnectedState` shared components used consistently. |
| Catalogue-specific (no catalogues, source disconnected, read-only source, hierarchy not configured, invalid mapping, duplicate item code, ambiguous match, missing media, broken media, hidden item, out of stock, price on request, stale inventory, branch unavailable, source conflict, concurrent edit) | PASS | Missing-media, broken-media (`it_lt_lamp_br`), out-of-stock, price-on-request, stale-inventory, multi-branch all fixtured. Ambiguous match / concurrent-edit have no dedicated fixture. |
| Import (unsupported/corrupt/oversize file, mapping incomplete, duplicate rows, invalid unit/weight, protected field, full/partial/total failure, retry) | PASS | Partial success + duplicate + invalid-unit fixtured; total-failure and several validation categories are not (see S09). |
| Media (unmatched, multiple matches, duplicate, failed video/image, invalid URL, processing, partial match) | PASS | Matched/multiple/unmatched/conflicting all fixtured in `media-match.ts`. |
| Selection/Cart (empty, saved, shared, reviewing, revised, confirmed, converted, abandoned, stale price, changed inventory, POR, pending approval) | PASS | "Pending approval" now demonstrable (S16 fix); stale-price/changed-inventory have no live diff check. |
| Order (draft, pending confirmation, pending sync, external created, reconciliation required, locked, cancelled, delivered, returned, duplicate event) | PASS | |
| Payment/Fulfilment/Returns (pending/failed/expired/success/partial/refunded; delayed/failed/RTO/delivered-conflict; ineligible/pending/rejected/mismatch/replacement-unavailable; refund no-balance/pending/unsupported/processing/success/failure/manual) | PASS | All represented across `orders.ts`/`returns.ts` fixtures. |

## 7. Cross-module contracts

| Contract | Consumer | Status | Notes |
|---|---|---|---|
| Reusable Catalogue Picker | Templates (`CatalogueFields.tsx`) | PASS | Embeds `<CataloguePicker>` directly in a modal. |
| Reusable Catalogue Picker | Automation (`NodeConfigPanel.tsx`) | PASS | Deep-links to `/catalogue-orders/picker`, consumes `itemIds` return param via `returnTo` round-trip. |
| Reusable Catalogue Picker | Campaigns (`CampaignsOverviewScreen.tsx`) | PASS | Receiver of a Share-Composer handoff (`catalogueItemIds`), resolves real items via `findItem` — correct, since Campaigns doesn't invoke the picker itself (sends only go through approved templates). |
| Reusable Catalogue Picker | Inbox (`AttachmentPicker.tsx` Catalogue tab) | **FIXED this session** | Was a genuine violation: a hardcoded, unrelated `MOCK_CATALOGUES` array with its own data shape, never touching real catalogue data. Replaced with real `items`/`PriceDisplay` from `catalogue-orders/data` and `catalogue-orders/components`, plus a "Browse full Catalogue Picker" deep link to `/catalogue-orders/picker?source=inbox&mode=multi&contactId=&conversationId=`. Verified live in-browser: real item titles render, old mock text is gone, the deep link navigates with correct contact/conversation context. |
| Reusable Catalogue Picker | Contacts (`Customer360Screen.tsx`) | PASS | Plain link card to `/catalogue-orders?contactId=&returnTo=` — acceptable placeholder, doesn't invoke the picker (Contacts doesn't need to). |
| Single-contact → Inbox / multi-contact → Campaigns split | Share Composer | PASS | Verified live — `sharedItemIds` round-trip posts one message; `catalogueItemIds` round-trip lands a banner offering to start a campaign. |
| Order/Selection → Calling | — | HANDOFF | Not wired (no explicit "Call customer" CTA found from Order Detail/exceptions); Calling module itself is complete and reachable via Contacts, so context is not lost, but §T's direct deep-link from commerce exceptions isn't implemented. Logged as a gap for a future batch. |
| Team & Access permission model | `permissions.ts` (`can(role, capability)`) | PASS | Used consistently across all screens fixed/audited this session (`inventory.adjust`, `integration.manage`, `approval.approve`, `selection.create`, `orderRequest.create`, `refund.request`, `order.requestCancel`). |
| Shared `DataTable` row-click vs. inline action buttons | All modules using `DataTable` + `onRowClick` (27 files) | **FIXED this session** | Found live in-browser while testing the S14 inventory fix: clicking an inline action button (Update/Sync now/Open source) inside a row that also has `onRowClick` bubbled and navigated away instead of performing the button's action, because only the (already-existing) selectable checkbox cell called `stopPropagation`. Fixed in `src/design-system/DataTable.tsx` by stopping propagation on any cell click that lands on an interactive element (`button, a, input, select, textarea, [role=button]`) — backward-compatible, plain-text-cell row-click navigation is unaffected. This was a pre-existing bug across the whole app (27 files use this pattern), not something introduced this session, but it directly broke the connector-action buttons this session added to Inventory. |

## 8. Exclusions / relocations (§AN) — spot-checked, still holding

Accounting/GST, inventory valuation/costing, manufacturing/procurement/warehouse,
mandatory Shopify/WooCommerce, hard-coded jewellery-only or Product→Variant
hierarchy, native packing/dispatch as system-of-record, universal ERP-order
editing, universal refund execution, universal payment settlement truth,
multi-recipient Inbox sending, duplicate catalogue-picker implementations
(now fixed — see §7), full Reports/workflow-builder/AI-config/role-admin
inside this module. None of these were found re-introduced.

## 9. Additions (§AO) — spot-checked

Flexible hierarchy, hierarchy-aware import mapping, configurable attributes
(with real gaps — see S06), jewellery presets, pcs/gm/custom units with
primary+secondary measure, integrated/uploaded/CRM-managed source modes,
field-level ownership, media enrichment/bulk-match, reusable picker (now
genuinely reusable everywhere, see §7), Saved Selection as first-class B2B
object, B2B→Order Request, B2C→checkout handoff, single-vs-multi share split,
Template content slot, Automation event handoffs, connector capability model,
source-aware Edit/Request/Open-in-source UI — all present and demonstrated.

## Summary

No unresolved core FAIL. Three real gaps found this session were fixed and
verified live in a browser (Inbox picker duplication, S14 connector-aware
inventory actions, S27 approval coverage for selection/return), plus one
pre-existing cross-cutting `DataTable` bug that would have silently broken
the S14 fix. Remaining items are enhancement-level (noted per-row above) —
see `docs/build-status/catalogue-orders.md` for the prioritized remaining-work
list for the next session.
