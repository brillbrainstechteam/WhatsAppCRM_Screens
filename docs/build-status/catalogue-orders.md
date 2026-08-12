# Catalogue & Orders — Build Status

Last updated: 2026-08-12 (session 4)

**Overall: COMPLETE**

## Session history

- **Session 1** marked Batch 1 "IN PROGRESS" but had already built the full domain model in the working tree.
- **Session 2** (2026-08-11) verified session 1's domain/schema work against SKILL.md §16 ("repository reality over stale status"), confirmed it met the Batch 1 exit bar, and continued into Batch 2 — at that point only `CatalogueListScreen` existed.
- **Session 3** (2026-08-12) built out S02–S27 (batches 2–11), ran a full source-coverage audit (`docs/build-status/catalogue-orders-source-coverage.md`), found and fixed three real gaps live in-browser (Inbox picker duplication, S14 connector-aware inventory actions, S27 approval coverage for selection/return) plus a pre-existing cross-cutting `DataTable` row-click-vs-button-click bug. It left `docs/build-status/catalogue-orders.md` (this file) un-updated — the file on disk still read "session 2 / Batch 2 IN PROGRESS" even though the coverage audit and the actual repo showed batches 2–11 done. This is exactly the "earlier session stopped mid-batch" case SKILL.md §16 anticipates: the fix is to trust the repo, not the stale file.
- **Session 4** (this session, 2026-08-12) resumed per SKILL.md §16: re-read the mandatory references, verified every file the coverage audit referenced actually exists on disk (all 27 screen files + domain/data/labels/permissions/manifest present, `npm run build` clean), then closed out the two batch-12 gaps that were genuinely missing — the Figma capture manifest and a real browser smoke test — and reconciled this status file with the repo's true state.

## Batch status

| Batch | Scope | Status |
|---|---|---|
| 0 | Audit | DONE (session 1–2) |
| 1 | Domain/schema foundations, fixtures, routes/nav | DONE (session 1–2) |
| 2 | Catalogue management S02–S06 | DONE (session 3) |
| 3 | Import S07–S10 | DONE (session 3) |
| 4 | Media S11–S12 | DONE (session 3) |
| 5 | Inventory S13–S14 | DONE (session 3); **hardened session 4** — see below |
| 6 | Picker + sharing S17–S18 | DONE (session 3) |
| 7 | Selections/Carts S15–S16 | DONE (session 3) |
| 8 | Orders S19–S21 | DONE (session 3) |
| 9 | Commercial/exception S22–S25, S27 | DONE (session 3) |
| 10 | Overview + audit S01, S26 | DONE (session 3) |
| 11 | Cross-module hardening | DONE (session 3) |
| 12 | States/capture/verification | DONE (session 4) |

## Session 4 work (Batch 12 closeout)

1. **Read mandatory references** (SKILL.md §1): repo `CLAUDE.md`, this skill's `SKILL.md`, the revised final requirement, the original UX spec, the reconciliation doc, and both existing status/coverage files — end to end, as required before touching code.
2. **Verified repository reality against the coverage audit.** Every screen file the session-3 coverage audit (`catalogue-orders-source-coverage.md`) claims exists was confirmed present via `Glob` (all 27 `screens/*.tsx`, `domain/`, `data/`, `components/`, `catalogue-orders-labels.ts`, `permissions.ts`, `catalogue-orders-manifest.ts`, `CatalogueOrdersLayout.tsx`, `CatalogueOrdersRoutes.tsx`). Baseline `npm run build` (tsc -b && vite build) passed clean before any session-4 change.
3. **Created `docs/figma/catalogue-orders-capture-manifest.md`** (SKILL.md §13 — did not exist before this session). Deterministic routes for every required capture: Overview + dashboard deep-links, Catalogue List filters, all 4 catalogues' Explorers (2 jewellery hierarchies + non-jewellery + connector-owned), Item Detail (incl. read-only source, POR, missing/broken media), Create/Edit Catalogue, Schema Setup tabs, full Import wizard (upload/map/validate/result, partial-success job), Media Manager + Bulk Match, Inventory (pcs/gm/pcs+gm/stale/integrated), Selections/Carts (all 6 fixture states), Catalogue Picker (standalone + Inbox + Automation entry points), Share Composer (single→Inbox, multi→Campaigns), Orders (all 3 sources + payment/fulfilment/approval drawers), Returns (all 4 fixture states), Sync & Audit History, permission-denied (`?role=agent`/`?role=manager`), multi-branch (`?branchId=`), and the 6 cross-module handoff surfaces owned by other modules.
4. **Ran a real browser smoke test** (SKILL.md §14), not just a build check — Playwright against the live Vite dev server, ~30 of the manifest's routes plus the 23-item checklist:
   - First pass surfaced spurious `net::ERR_INSUFFICIENT_RESOURCES` console errors and two `networkidle`-timeout navigation failures. Isolated the cause: rapid sequential navigations reusing one page context against Vite's dev server, combined with `waitUntil: 'networkidle'` never resolving while Vite's HMR websocket stays open. Re-ran the affected routes individually with fresh page contexts and `waitUntil: 'load'` — all four (Import Validate, Orders list, Picker-from-Inbox, Automation handoff) rendered cleanly with zero console errors. This was a test-harness artifact, not an app defect; noted here so a future session doesn't rediscover it from scratch.
   - Also caught and ruled out a false positive of my own making: the smoke script's placeholder-detection string (`"module not built yet"`) matches `GlobalSidebar.tsx`'s permanent legend text (shown on every page, unrelated to this module's build state), not a real placeholder. Fixed the check to look for actual route content (`<h1>` text) instead.
   - **Found one real bug via this browser testing**, distinct from anything the session-3 coverage audit had flagged: the standalone Inventory Update drawer route (`/catalogue-orders/inventory?drawer=update&itemId=<id>`) had no permission gate and no connector-managed branch of its own. The *row-level* "Update" button was correctly hidden for roles without `inventory.adjust` and replaced with connector-aware actions for `source: 'integrated'` rows (session 3's S14 fix) — but the drawer itself, reachable directly by URL/query-state (which SKILL.md §5 requires to be deterministic and reproducible), rendered the full manual add/reduce/set-exact/mark-unavailable form for **any** role and **any** source, including a `role=agent` session and a Shopify-integrated (`sourceStatus: connected`, `source: 'integrated'`) item — silently contradicting both the page's own "integrated sources stay read-only here" copy and the `permissions.ts` capability model.
   - **Fixed in `src/modules/catalogue-orders/screens/InventoryScreen.tsx`** (`InventoryUpdateDrawer`): added a `can(role, 'inventory.adjust')` gate rendering `PermissionRestricted` when absent, and a `position.source === 'integrated'` branch rendering the same connector-aware read-only content as the row action column (`ConnectorStateBadge`, error message, `Sync now` gated by `integration.manage`, `Open source`) instead of the manual form. Verified live in three browser sessions: `role=agent` on a manual item → `PermissionRestricted`; `role=owner` on the Shopify-integrated item → read-only connector panel with working Sync/Open-source buttons; `role=owner` on a genuinely `crm-managed` item (`it_va_cer_tall`) → full manual form still works, including its recent-activity history. `npm run build` clean after the fix.
5. Cleaned up all temporary smoke-test scripts/screenshots (none committed, none left in the working tree).

## Known gaps / blockers

All items below are enhancement-level per-row notes already recorded in `catalogue-orders-source-coverage.md` (§1 "Gaps" column) — none are FAILs and none block the completion gate. Carried forward for a future session, prioritized:

- **S06** Hierarchy & Attribute Setup: no `media-reference` attribute type, no UI for attribute `unit`/`sourceOwnership`/validation rules/select options, no hierarchy-depth cap.
- **S09** Import Validate: only 2 of ~10 validation categories fixtured (duplicate identifier, invalid unit); no total-failure fixture.
- **S16** Selection Builder: no stale-price diff, no live stock-availability check on add, no owner-reassignment.
- **S17** Catalogue Picker: no hierarchy drill-down, no attribute/availability sub-filters, no per-item qty/weight capture, no dynamic revalidation at confirm time.
- **S26** Sync & Audit History: retry mutates the existing event row in place rather than appending a new immutable entry.
- **F23** Customer 360 commerce handoff is a generic link card, not a filtered commerce-history breakdown.
- Order/Selection → Calling: no explicit "Call customer" CTA from Order Detail/exceptions (Calling itself is reachable via Contacts, so context isn't lost, but the direct deep-link isn't wired).
- C01–C05 (Settings-owned commerce config) and P01–P03 (Automation/AI/Reports consuming commerce entities) are correctly unimplemented — DEFERRED-BY-SOURCE / PHASE-2, per SKILL.md §2/§8 (do not implement another module prematurely).

## Completion gate status (SKILL.md §15)

| Criterion | Status |
|---|---|
| Revised requirement read end-to-end | Done (session 1; re-confirmed session 4) |
| Original source read end-to-end | Done (session 1; re-confirmed session 4) |
| Repo audited | Done (all sessions; session 4 re-verified files on disk) |
| Two hierarchy schemas work | Done — festive jewellery (Collection→Metal→Purity→Type→Design) vs. décor (Room→Category→Collection→Product→Finish), plus 2 more (lightweight jewellery, apparel) |
| Configurable attributes work | Done (`domain/attribute-presets.ts`, per-catalogue `attributeSchema`) — gaps noted above are enhancement-level |
| pcs/gm work | Done — pcs-only, gm-only, pcs+gm, custom all fixtured and rendered (`InventoryScreen`, `domain/units.ts`) |
| Import maps hierarchy + attributes + inventory | Done (ECO-S08 mapping step) |
| Media enrichment works | Done (ECO-S11, post-import) |
| Bulk media match works | Done (ECO-S12, matched/multiple/unmatched/conflicting) |
| Integrated/uploaded/CRM sources exist | Done — all 4 catalogues cover all 3 modes |
| Field ownership exists | Done (`FieldOwnershipTag`, hybrid ownership on `cat_aurum_festive`) |
| Catalogue Picker is reusable | Done — genuinely embedded/deep-linked from Templates, Automation, Campaigns, Inbox (verified live) |
| Inbox/Campaigns/Templates/Automation handoffs work | Done — verified live in browser this session and session 3 |
| Saved Selection works | Done (ECO-S15/S16, full B2B lifecycle) |
| B2B Order Request works | Done (ECO-S21, connector-aware, permission-gated) |
| B2C checkout handoff is represented | Done (`isCart` mode, `order_decor_checkout`) |
| External order sync/read-only state is clear | Done (`order_apparel_synced`, disabled edit form + banner, verified live) |
| Connector-aware actions are clear | Done — hardened further this session (Inventory Update drawer) |
| Permissions/branch states work | Done — verified live this session (`?role=agent` denial, multi-branch filters) |
| S01–S27 covered | Done — all 27 screen files exist and render (verified live) |
| F01–F24 covered | Done — see coverage doc §4 (PASS/HANDOFF/CONNECTOR-DEPENDENT/PHASE-2, no FAIL) |
| C/P handoffs covered | Done — correctly DEFERRED-BY-SOURCE/PHASE-2, no dead links emitted |
| No unresolved core FAIL | Confirmed — coverage doc summary + this session's audit found zero FAILs |
| Capture manifest exists | Done — `docs/figma/catalogue-orders-capture-manifest.md` (created this session) |
| Typecheck passes if defined | Done — `tsc -b` part of `npm run build`, clean |
| `npm run build` passes | Done — clean, verified before and after this session's fix |
| Browser smoke test completed where practical | Done — Playwright against live dev server, ~30 routes + one real bug found and fixed |
| Status file reflects actual repo | Done — this file, rewritten this session |

All gate criteria pass. No unresolved core FAIL exists anywhere in the coverage audit or this session's additional testing.
