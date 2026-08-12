# Ecommerce & Orders Module
## UX Navigation, Screen Architecture & Workflow Specification

**Product:** Multi-module WhatsApp CRM  
**Module label:** Catalogue & Orders  
**Document status:** Prototype-ready baseline; items in Section L require product confirmation  
**Source reviewed:** Ecommerce/Orders functional requirements and Problem → System Solution requirements supplied on 11 August 2026

---

# A. Product & Module Overview

## A1. Purpose

Catalogue & Orders is the CRM's commerce operations workspace. It lets authorised users manage sellable products and collections, turn WhatsApp product interest into carts and orders, request and track payments, coordinate fulfilment, and manage returns or refunds without losing the customer, conversation, sales-owner, branch, and source context.

It is not a complete ecommerce storefront, inventory/ERP, payment gateway, logistics platform, campaign builder, or workflow builder. It consumes and synchronises data from those systems while giving CRM teams a clear operational view.

## A2. Primary users

- Business Owner / Super Admin: monitors commerce operations and controls policy.
- Admin: manages catalogue operations, orders, integrations, and exceptions.
- Manager / Team Lead: monitors queues, assigns ownership, approves controlled actions, and handles exceptions.
- Sales or Support Agent: shares products, builds carts, creates orders, and supports customers.
- Fulfilment User: packs, dispatches, tracks delivery, and records delivery exceptions.
- Finance User: verifies payment/refund state where authorised.
- Restricted User: sees only permitted branches, catalogues, orders, or assigned records.

## A3. Main user goals

1. Find, maintain, import, organise, and share accurate products.
2. Consolidate a customer's WhatsApp selections into a cart.
3. collect checkout details and customer confirmation.
4. Create or synchronise an order without duplication.
5. Request and track payment, including pending, failed, expired, successful, and refunded states.
6. Move an order through confirmation, processing, packing, dispatch, delivery, cancellation, return, replacement, and refund.
7. Keep the customer informed through WhatsApp at the correct lifecycle points.
8. Preserve customer, owner, source, branch, catalogue, payment, and audit context.

## A4. Global navigation placement

Persistent CRM left navigation:

`Dashboard / Contacts / Inbox / Calling / Templates / Campaigns / Journeys / Catalogue & Orders / Team & Access / AI Assistance / Reports / Settings`

Selecting **Catalogue & Orders** opens the last-used authorised sub-page, defaulting to **Orders** for operational users and **Overview** for owners/admins. The global shell remains visible except during an intentionally focused import or setup wizard.

## A5. Scope tiers

| Tier | Included capability |
|---|---|
| Core | Products, variants, prices/price-on-request, availability, bulk import/update, collections, WhatsApp sharing, carts, checkout details, orders, payments, fulfilment, returns/refunds, CRM linking, permissions, audit, and integration health. |
| B2C core / B2B optional | Connected commerce catalogue, customer checkout, payment links, delivery details, and transactional order lifecycle. |
| B2B selection use | Product selection/cart may represent an enquiry or quotation request instead of a priced checkout. |
| Phase 2 | Guided discovery, keyword-driven browsing journey, recommendations, AI product assistance, abandoned-cart recovery, post-purchase automation, and commerce analytics. |
| Integration-dependent | Meta/Shopify/WooCommerce sync, payment status, stock, ERP/accounting, courier/tracking, and external order events. |

---

# B. Module Boundaries

## B1. Operational functionality inside Catalogue & Orders

- Browse/search/filter products and collections.
- Add/edit products where this CRM is the permitted source of truth.
- Bulk import/update and review row-level results.
- Share a product, selection, collection, or catalogue to a WhatsApp conversation.
- Create, edit, save, resume, assign, and convert carts.
- Collect or edit customer, address, and fulfilment details.
- Review/confirm an order; create a manual order or receive an external order.
- Search/filter orders; inspect order detail and timeline.
- Request payment, view payment state, resend a valid request, or convert eligible COD orders to prepaid.
- Process, pack, dispatch, mark ready for pickup, record delivery, and handle delivery exceptions.
- Create and process cancellation, return, replacement, and refund cases.
- View sync health and resolve record-level operational exceptions.
- View immutable change history for the current product/order/payment/return.

## B2. Configuration outside the main operational workflow

| Configuration | Owning destination | Operational surface |
|---|---|---|
| Meta, Shopify, WooCommerce, ERP, inventory, logistics, payment-provider connections; API/webhook credentials | Settings → Integrations → Commerce | Connection badge, last sync, retry/view error; link to settings for authorised admins. |
| Multiple catalogue mapping and source-of-truth rules | Settings → Commerce → Catalogues | Catalogue selector and read-only source badge. |
| Tax, currency, price, discount, approval, payment-expiry, COD, fulfilment rules | Settings → Commerce → Policies | Validated controls and approval states in cart/order UI. |
| Custom order/return statuses and transition rules | Settings → Commerce → Lifecycle | Status control exposes only valid next transitions. |
| Notification templates | Templates | Preview and template link; content editing stays in Templates. |
| Event triggers, recovery, post-purchase workflows, conditions, human handover | Journeys / Automation | Automation status and event log; deep link to workflow. |
| Role permissions and branch access | Team & Access | Hidden/disabled actions and contextual permission messages. |
| Customer segments | Contacts → Segments | Segment badges and deep links from commerce records. |
| Commerce dashboards and exports | Reports | Small operational counts may appear in Overview; full analytics/export stays in Reports. |
| AI recommendation behaviour | AI Assistance / Agents | Suggested products shown contextually with explanation; model/policy setup stays outside. |

## B3. Simplifications and relocations

No valid requirement is removed. The following are deliberately **not separate operational pages**:

- Prepaid/COD/cancellation confirmations are notification events, not pages.
- Packing, shipping, delivery, pickup, and failure are sections/actions on Order Detail, not five separate screens.
- Payment confirmation/reminders are actions and timeline events; gateway setup lives in Settings.
- Custom statuses, permissions, branch controls, workflow rules, ready-made workflows, and integration setup are administrative configuration.
- Customer segments live in Contacts; full performance analytics and exports live in Reports.
- Guided browsing, AI assistance, abandoned-cart recovery, and post-purchase automation remain in scope as Phase 2 integrations with Journeys/AI rather than duplicating builders here.
- Duplicate prevention is server/system logic surfaced as a conflict state, not a user-facing standalone page.

## B4. Interacting modules

Contacts, Inbox, Templates, Campaigns, Journeys / Automation, Team & Access, AI Assistance / Agents, Reports, and Settings / Administration.

---

# C. Module Sitemap

## C1. Global and module hierarchy

```text
CRM
├── Catalogue & Orders                         [global-nav item]
│   ├── Overview                               [owner/admin overview]
│   ├── Products                               [module tab]
│   │   ├── Product List
│   │   ├── Product Detail
│   │   ├── Collections
│   │   └── Import & Update History
│   ├── Carts                                  [module tab]
│   │   ├── Active / Saved / Abandoned / Converted
│   │   └── Cart Detail
│   ├── Orders                                 [default operational tab]
│   │   ├── All Orders
│   │   ├── Order Detail
│   │   └── Operational queues via saved filters
│   └── Returns                                [module tab]
│       ├── Return / Replacement List
│       └── Return Detail
├── Contacts
│   ├── Customer 360 → Commerce tab
│   └── Segments
├── Inbox → Conversation
├── Journeys / Automation → Commerce workflows
├── Reports → Commerce Analytics & Exports
├── Team & Access → Commerce Permissions
└── Settings
    └── Commerce
        ├── Setup & Connections
        ├── Catalogues & Source Mapping
        ├── Pricing, Tax, Discount & COD Policies
        ├── Order / Return Lifecycle
        ├── Fulfilment & Notifications
        └── API / Webhook Logs
```

## C2. Navigation rules

- Module tabs remain visible on module pages; detail pages use breadcrumb plus record title.
- Saved filters create operational queues without adding navigation items (e.g. Payment Pending, Ready to Pack, Delivery Exception).
- Branch/catalogue/WhatsApp-number selectors appear only when the user can access more than one value.
- Cross-module destinations open in the same shell. Browser Back or an explicit **Back to order/product/customer** link returns with filters, pagination, and scroll position preserved.
- Import and initial setup are wizards; detail edits use drawers or section-level edit modes.

---

# D. Screen Inventory with Screen IDs

## D1. Operational screens

| ID | Screen / type | Purpose and primary user | Entry points | Main UI sections | Primary CTA | Secondary actions | Exit destinations / related flows |
|---|---|---|---|---|---|---|---|
| ECO-S01 | Commerce Overview — Page | Owner/Admin operational summary | Left nav; module tab | Connection alerts, order queues, payment exceptions, low-stock alerts, recent activity, Phase 2 KPI cards | View orders needing action | Open products/carts/returns; resolve setup alert | S02/S09/S12/S21; ECO-F01 |
| ECO-S02 | Product List — Page | Find and manage products; catalogue manager/agent | Products tab; collection; customer/product link | Catalogue selector, search, filters (category, price, status, collection, availability), table/grid, bulk toolbar, sync badge | Add product | Import/update, create collection, bulk status, share selection | S03/S04/S05/S07/S08; F02–F06 |
| ECO-S03 | Product Detail — Page | Inspect product and commerce history | Product list; order/cart line; search | Images, name/code/source, description, category/collections, variants, price/offer/price-on-request, availability/stock, sync/audit, engagement | Share on WhatsApp | Edit, duplicate, add to collection/cart, hide | S04/S06/S10/S27; F03/F06/F07 |
| ECO-S04 | Add/Edit Product — Drawer | Create or safely edit a product | S02/S03 | Identity, images, description, category, variants, pricing, availability, catalogue, validation | Save product | Save draft, cancel | S03 or source; F03 |
| ECO-S05 | Product Import: Upload — Wizard step | Start structured bulk import/update | S02; setup checklist | Method (CSV/XLSX/integration), catalogue, template, upload, update mode | Continue to mapping | Download template, cancel | S06/source; F04 |
| ECO-S06 | Product Import: Map & Validate — Wizard step | Map fields and resolve data issues | S05 | Column mapping, identifier/SKU rule, validation summary, row preview, errors/warnings | Import valid rows | Back, download errors, cancel | S07/S05; F04 |
| ECO-S07 | Import Results — System state/page | Explain full/partial outcome | S06 processing | Counts created/updated/skipped/failed, row errors, sync state | View products | Download errors, retry failed rows, import another | S02/S05; F04 |
| ECO-S08 | Collections — Page | Create/manage thematic or segment-oriented sets | Products tab; S02/S03 | Search, collection cards/table, product count, catalogue, visibility, last shared | Create collection | Edit, share, archive, open | S02/S24/S09; F05/F06 |
| ECO-S09 | Cart List — Page | Manage active/saved/abandoned/converted carts | Carts tab; overview | Status tabs, search, filters (owner, branch, source, age), totals, next action | Create cart | Assign, remind (Phase 2), open customer/conversation | S10/S11/Inbox; F07/F09/F20 |
| ECO-S10 | Cart Detail / Builder — Page | Consolidate selections and prepare checkout | S09; Inbox; Customer 360; product | Customer/owner/source, lines/variants/qty, stock checks, discount/tax, totals, notes, activity, checkout readiness | Proceed to checkout | Add/remove items, save, assign, share summary, open conversation | S11/S24/Contacts/Inbox; F07/F08 |
| ECO-S11 | Checkout Details — Drawer or focused step | Collect missing customer, address, fulfilment details | S10 | Contact details, address, delivery/pickup options, payment preference, consent/confirmation status, order summary | Send for confirmation / Create order | Save draft, back to cart, open website checkout | S12/external checkout/S10; F08 |
| ECO-S12 | Order List — Page | Operate all order queues | Orders tab; overview; Customer 360 | Search (customer/order/phone/product), filters (date/status/payment/branch/owner/source), saved views, bulk-safe actions, sync state | Create order | Assign, export via Reports, open customer/conversation | S13/S14/Reports; F10/F11 |
| ECO-S13 | Order Detail — Page | Single operational source for an order | S12; Customer 360; Inbox; notification; return | Header/status, customer/owner, items/value, payment, fulfilment/tracking, returns/refunds, timeline/audit, source/sync | Advance valid next status | Edit eligible order, request payment, cancel, create return, assign, message customer | S15–S21/S24/S26/S27; F11–F18 |
| ECO-S14 | Create Manual Order — Wizard | Create an order without an existing cart | S12; Inbox; Customer 360 | Customer, product selection, pricing/discount, fulfilment, payment, review | Create order | Save draft, back, cancel | S13; F10 |
| ECO-S15 | Edit Order — Drawer | Edit permitted fields before processing/dispatch | S13 | Editable lines/details, recalculation, reason, impact warning | Save changes | Cancel | S13; F12 |
| ECO-S16 | Payment Request — Modal | Generate/send a payment request | S10/S13 | Amount, gateway/method, expiry, message/template preview, destination WA number | Create & send | Create without send, cancel | S13/Inbox; F13 |
| ECO-S17 | Payment Detail — Drawer | Inspect one payment attempt/refund | S13; payment timeline | Amount/reference/method, status, expiry, gateway events, linked refund, audit | Contextual: resend/check status | Copy link, open gateway settings (admin), close | S13/S26/Settings; F13/F18 |
| ECO-S18 | Pack / Dispatch — Drawer | Record packing and shipment/pickup details | S13 valid status action | Package state, courier, tracking no/link, expected delivery, pickup, notification preview | Mark dispatched / Ready for pickup | Save packing only, cancel | S13/Inbox; F15 |
| ECO-S19 | Delivery Exception — Drawer | Resolve failed/delayed delivery | S13; alert queue; webhook | Failure reason, carrier event, next attempt, owner, customer message | Save action & notify | Reattempt, return-to-origin, escalate, cancel | S13/Inbox/Automation; F16 |
| ECO-S20 | Cancel Order — Confirmation modal | Controlled cancellation with reason | S13 | Reason, refund/payment impact, stock impact, customer notification, approval status | Confirm cancellation / Request approval | Back | S13/S25/S26; F14 |
| ECO-S21 | Returns List — Page | Operate return/replacement/refund cases | Returns tab; overview | Status tabs, search, filters, SLA/owner, order/customer, refund state | Record request | Assign, open order/customer | S22/S13; F17 |
| ECO-S22 | Return / Replacement Detail — Page | Track request through resolution | S21; S13 | Request/reason/items/evidence, decision, collection/receipt, replacement, refund, messages, timeline | Advance valid next status | Approve/reject, arrange collection, initiate refund, message | S23/S26/S24; F17/F18 |
| ECO-S23 | Record Return / Replacement — Drawer | Capture customer request | S13/S21/Inbox | Type, items/qty, reason, evidence, pickup, notes, customer message | Create request | Cancel | S22; F17 |
| ECO-S24 | WhatsApp Share Composer — Drawer | Preview and send product/cart/collection/catalogue in supported format | S02/S03/S08/S10/S13 | Recipient/conversation, selected items, supported format/buttons/links, availability check, template/session status, mobile preview | Send / Open Inbox to send | Edit selection, copy link, cancel | Inbox/source; F06 |
| ECO-S25 | Approval Request — Modal/system state | Route discount/cancel/refund/price exceptions | Controlled action | Requested change, reason, approver, threshold, impact | Submit for approval | Withdraw/cancel | Source record; F12/F14/F18 |
| ECO-S26 | Refund Action — Drawer | Initiate/record/track refund | S13/S22/S17 | Amount, payment reference, method, reason, gateway capability, approval, customer notification | Initiate refund / Record manual refund | Cancel | S13/S22/S17; F18 |
| ECO-S27 | Audit & Sync History — Drawer | Explain changes and integration events | S03/S13/S17/S22 | Actor/system, timestamp, before/after, source, event ID, sync retries/errors | Retry eligible sync | Filter, close, open settings logs | Source/Settings; F19 |

## D2. Configuration and Phase 2 destinations

| ID | Screen / type | Purpose | Entry points | Main UI / CTA | Destination |
|---|---|---|---|---|---|
| ECO-C01 | Commerce Setup Hub — Settings page | Guided setup and connection health | Settings; S01 alerts | Checklist: catalogue, channel/Meta, gateway, order source, inventory, notifications; **Continue setup** | C02–C05 |
| ECO-C02 | Connection Wizard — Wizard | Connect Meta/Shopify/WooCommerce/ERP/inventory/logistics/payment provider | C01 | Provider-specific auth, permissions, scope, test, mapping; **Connect & test** | C03 or C01 |
| ECO-C03 | Catalogue & Source Mapping — Settings page | Multiple catalogues and source-of-truth mapping | C01/C02 | Brand/branch/category mapping, sync direction, conflict policy; **Save mapping** | C01/S02 |
| ECO-C04 | Commerce Policies — Settings page | Currency/tax, pricing, discounts, approvals, payment expiry, COD and fulfilment rules | C01 | Rule sections; **Save policy** | C01 |
| ECO-C05 | Lifecycle & Notification Rules — Settings page | Custom statuses, transitions and notification bindings | C01 | Status sequence, allowed roles, triggers, linked Templates; **Publish** | Templates/Journeys/C01 |
| ECO-P01 | Abandoned Carts — Phase 2 saved view | Review abandoned carts and recovery outcome | S09; overview | Eligibility, reminder/workflow, offer, recovered state; **Open recovery workflow** | Journeys/S10 |
| ECO-P02 | Product Recommendations — Phase 2 drawer | Suggest matching products with rationale | Inbox/S10/Customer 360 | Inputs, suggestions, stock/price, reason; **Add/share selected** | S10/S24 |
| ECO-P03 | Commerce Analytics — Reports page | Catalogue, sales, payment, cart, status and recovery reporting/export | Reports; S01 | Filters, metrics/charts/tables, export; **Open underlying records** | S02/S09/S12/S21 |

---

# E. UX Flow Matrix

The matrix names every major transition. “Return” means restore source filters, pagination, selected record, and scroll where practical.

| Flow | Goal / role | Entry → action → destination | Required content and validation / branches | Success / failure / cancel | Cross-module / permission / next |
|---|---|---|---|---|---|
| ECO-F01 | Triage commerce / Owner, Admin, Manager | Left nav → S01 → select alert/queue → S02/S09/S12/S21 | Scope selector; connection/queue counts; stale-data timestamp | Opens filtered destination; loading/error inline; no-data onboarding CTA | Role-scoped metrics; next F02/F07/F11/F17 |
| ECO-F02 | Find product / permitted user | Products → S02 → search/filter → S03 | Catalogue, category, price, availability, collection, status; debounced search | Product opens; no results offers clear filters; Back restores view | Customer/cart links preserve product ID; next F03/F06/F07 |
| ECO-F03 | Add/edit product / catalogue manager | S02/S03 → Add/Edit → S04 → Save → S03 | Required name, unique code within catalogue, image validity, price rules, valid variants, source editability | Toast + detail; field errors remain; external-source read-only redirects to source | Add/edit price permission; next F05/F06 |
| ECO-F04 | Bulk import/update / Admin | S02 → Import → S05 → S06 → processing → S07 | File/type/size, catalogue, mapping, unique identifier, duplicate rows, create-vs-update, row errors | Full/partial result; retry failed; Back preserves upload/mapping; cancel confirms if work exists | Integration import may route C02; next F02 |
| ECO-F05 | Manage collection / catalogue manager | S08 → Create/Edit → modal → select products → Save → S08 | Name unique per catalogue; visibility; source; unavailable products warning | Collection saved; error remains; archive confirmation | Segments are audiences, not collections; next F06 |
| ECO-F06 | Share product/collection/catalogue / Agent | S02/S03/S08/S10 → Share → S24 → Send or Open Inbox | Customer/conversation, active WA number, supported Meta format, stock/visibility, session/template eligibility, preview/buttons/dynamic link | Sent event + Inbox conversation; unsupported format offers link fallback; cancel returns unchanged | Destination Inbox with IDs and draft; needs send permission; next Inbox or F07 |
| ECO-F07 | Create/update cart / Agent | Product/Inbox/Customer/S09 → Create/Add → S10 | Existing open cart choice, customer, owner, variant, qty, stock, price-on-request, discount authority | Cart saved; conflict/out-of-stock inline; cancel preserves existing cart only | Contact ID/conversation ID; next F08 |
| ECO-F08 | Checkout and confirmation / Agent/customer-assisted | S10 → Proceed → S11 → Send confirmation/Create order/external checkout | Required contact/address, fulfilment option, totals, tax/discount, stock recheck, consent where needed, channel capability | Confirmed creates S13; pending stays saved; external URL returned; back to cart | Inbox confirmation; Shopify/Woo checkout link; next F10/F13 |
| ECO-F09 | Resume saved/abandoned cart / Agent | S09/P01/customer → Open → S10 → update/share/checkout | Cart freshness, price/stock recalculation, recovery eligibility | Resumed or converted; stale items require resolution | Phase 2 recovery routes Journeys; next F07/F08 |
| ECO-F10 | Create/import order / Agent/system | S12/Inbox/Customer/cart/webhook → S14 or dedupe check → S13 | Customer, items, branch, source, totals, fulfilment, payment, idempotency/external ID; order-number generation | Created/synced; duplicate opens existing order; failures enter sync exception | External source passed; create permission; next F11/F13/F15 |
| ECO-F11 | Find and inspect order / operational user | Orders → S12 → search/filter → S13 | Search by customer/order/phone/product; date/status/payment/branch/owner/source | Opens detail; empty/no result inline; return preserves queue | Contact/Inbox/Reports links; scope enforced; next F12–F18 |
| ECO-F12 | Edit order or controlled discount / Agent/Manager | S13 → Edit → S15 → Save or S25 | Only before configured lock stage; stock/total recalculation; reason; approval threshold | Saved + audit; approval pending; rejected restores original; cancel no change | Approver in Team & Access; next F11/F13 |
| ECO-F13 | Request/track payment / authorised user | S10/S13 → Request payment → S16 → S17/S13 | Gateway connected, amount > 0, balance due, expiry, valid destination, duplicate active-link check | Link created/sent; status events pending/success/failed/expired; retry or gateway error | Inbox send; Settings gateway; Journeys reminders; next F15 or retry |
| ECO-F14 | Cancel order / authorised user | S13 → Cancel → S20 → confirm/S25 → S13 | Eligible state, mandatory reason, payment/refund and stock impact, approval, notification | Cancelled + audit + message; approval pending; failure retains status | Templates/Inbox; refund may continue F18 |
| ECO-F15 | Pack/dispatch/pickup / Fulfilment | S13 queue → advance → S18 → S13 | Valid transition, stock allocation, courier/tracking for shipping, pickup rules, notification preview | Packed/dispatched/ready + timeline; provider failure shows retry without losing data | Courier sync; Inbox notification; next F16 |
| ECO-F16 | Confirm delivery or resolve exception / Fulfilment/system | Shipment event/S13/S01 → status or S19 | Event validity/order identity; delayed/failed reason; next attempt; RTO/handover | Delivered sends confirmation; exception assigned and communicated | Automation human handover; next F17 or closed |
| ECO-F17 | Record/process return or replacement / Support | S13/Inbox/S21 → S23 → S22 → advance stages | Eligibility window/policy, item/qty/reason/evidence, approval, collection, receipt, replacement availability | Requested→Approved→Collected→Received→Closed; rejection communicated | Customer/Inbox; refund continues F18 |
| ECO-F18 | Initiate/track refund / Finance/Manager | S13/S22/S17 → S26 → confirm/S25 → status | Paid amount, refundable balance, method/gateway capability, reason, approval, idempotency | Initiated/completed/failed + customer update; manual record clearly labelled | Gateway/ERP sync; permission required; next S22/S13 |
| ECO-F19 | Resolve sync issue / Admin | Alert/source detail → S27 → Retry/Open Settings | Event ID, source, last success/error, retry safety, duplicate/idempotency protection | Synced; retry pending; permanent error with instructions | Settings C02/C03/API logs; next source record |
| ECO-F20 | Recover abandoned cart / Phase 2 Manager | S09/P01 → select → Journeys workflow → reminder → S10 | Abandonment threshold, opt-in/template rules, frequency cap, cart validity, optional offer approval | Reminder/event tracked; recovered marks conversion; ineligible excluded with reason | Journeys/Templates/Inbox; next F08 |
| ECO-F21 | Post-purchase follow-up / Phase 2 Manager | Delivery event → Journeys recipe → customer response | Delay, eligibility, opt-out/frequency, feedback/review/reorder/cross-sell/win-back rules | Event and conversion recorded; handover if response needs agent | Journeys/AI/Inbox/Reports |
| ECO-F22 | Discover/recommend products / Phase 2 Agent | Inbox/Customer/Cart → P02 → add/share | Category, requirement, price, interests/history/browsing, stock; explain recommendation source | Selected products added/shared; no matches opens filtered S02 | AI Assistance + Contacts; next F06/F07 |
| ECO-F23 | Configure commerce / Super Admin/Admin | Settings → C01 → C02/C03/C04/C05 → test/publish | Provider auth/scopes, mapping, source of truth, policy, notification and test events | Active status; partial setup banner; failure gives specific retry/support path | Settings/Templates/Journeys/Team & Access; return S01 |
| ECO-F24 | Analyse/export / Owner/Manager | Reports → P03 → filter/drill/export | Access scope, date/timezone/currency, metric definitions, async large export | Chart/table/download; empty/error inline; drill-down applies source filters | Reports to S02/S09/S12/S21 |

---

# F. Detailed End-to-End Workflows

## F1. Catalogue setup and synchronisation

`Settings → Commerce Setup Hub → Choose provider → Authorise → Select store/catalogue → Map brand/branch/category → Choose source of truth and sync direction → Test connection → Initial sync → Review result → Catalogue becomes selectable in Products`

Branches:

- Authentication fails → explain provider-specific cause → Retry or Cancel; no connection is marked active.
- Multiple stores/catalogues → user explicitly maps each to tenant/branch/brand before sync.
- Conflicting products → match by configured external ID/SKU; unresolved conflicts enter review, never silently overwrite.
- Partial initial sync → usable records appear with a warning; failed records are downloadable/retriable.
- Connection later breaks → operational data remains visible with **stale as of** time; source-controlled editing is disabled.

## F2. Create or edit a product

`Products → Add product drawer → Identity → Images → Variants → Price mode → Availability → Catalogue/collection → Validate → Save → Product Detail`

Decision logic:

1. Can the CRM edit this source? If no, show **Edit in source system**.
2. Is name present and code unique within catalogue? If no, remain on field.
3. Fixed/offer price selected? Require valid currency and non-negative amount; offer cannot violate configured policy.
4. Price on request selected? Suppress checkout price and use Enquire flow unless later priced by an authorised user.
5. Variants present? Every purchasable combination needs an identifier and availability.
6. Image failure? Allow save only if images are optional under policy; otherwise block with retry.

## F3. Bulk import and bulk update

`Product List → Import/Update → Choose file or connected source → Choose catalogue and create/update mode → Upload → Map columns → Validate → Resolve identifier/duplicate rules → Import valid rows → Processing → Results → Product List`

- Back from mapping returns to upload without losing the file.
- Cancel after mapping asks whether to discard the draft.
- Duplicate rows in the same file: show rows and require skip/keep-last/merge policy if supported.
- Existing SKU/external ID: update only permitted mapped fields; otherwise show conflict.
- Partial success: commit valid rows, provide error file, and allow retry of failed rows only.
- Bulk price/status changes require the same permission/approval rules as single edits.

## F4. Share products through WhatsApp

`Product/Collection/Cart → Share → Select customer or existing conversation → Choose supported content format → Preview → Validate availability and channel/session/template → Send now or Open Inbox with draft → Message event added to conversation and source record`

Fallback order when a rich format is unavailable: supported product card → catalogue/collection link → product-specific website link → plain formatted message. Never show unsupported buttons as if they will work.

## F5. Build a customer cart

`Inbox/Customer/Product/Cart List → Add to cart → Select customer → Existing open cart? → Resume or create new → Add variants/quantities → Recalculate stock, discount, tax, total → Assign owner → Save/share/proceed`

- Existing open cart → let user resume it or create a distinct cart with a clear label; recommended default is resume.
- Out of stock → block quantity increase, suggest available variants/products.
- Price on request → cart may be saved as a selection/enquiry; checkout is blocked until authorised pricing is supplied.
- Discount over authority → submit approval; original total remains active until approved.
- Customer missing → open lightweight contact creation in Contacts and return with new Contact ID.

## F6. Checkout, confirmation, and order creation

`Cart → Proceed to checkout → Complete customer/address → Select delivery/pickup → Select payment preference → Review final summary → Recheck stock/prices → Customer confirms in WhatsApp or external checkout → Idempotency check → Generate order number → Order Detail`

- WhatsApp checkout supported → collect/confirm in-channel.
- Not supported or website preferred → generate prefilled Shopify/WooCommerce/website checkout and monitor callback.
- No confirmation → cart remains Saved/Pending Confirmation; it is not an order unless business policy explicitly allows agent-confirmed manual orders.
- Duplicate callback/action → open existing order and record duplicate event; do not create another order.
- COD → optionally send confirm/cancel verification; unverified order remains in configured hold state.

## F7. Manual or external order creation

Manual: `Inbox/Customer/Orders → Create Order → Customer → Products → Price/discount/tax → Fulfilment → Payment state → Review → Create → Order Detail`.

External: `Shopify/Woo/ERP webhook or pull → Authenticate event → Validate tenant/store → Idempotency key/external ID check → Map customer/products/branch/owner → Create or update → Record sync event → Order Detail`.

Unmatched customer or product is flagged for reconciliation; the external order remains visible if sufficient identity exists, rather than disappearing from operations.

## F8. Payment request and status

`Order/Cart → Request Payment → Amount + method/gateway + expiry → Preview message → Create link → Send via Inbox → Pending → provider event/poll → Successful / Failed / Expired / Refunded`

- No gateway → admin sees Connect Gateway; agent sees **Ask an admin to connect a payment provider**.
- Existing valid request for same balance → offer resend rather than create duplicate.
- Success → lock payment event, update balance, send confirmation, trigger order transition if configured.
- Failed/expired → keep order, allow a new request, retain old attempt in history.
- COD-to-prepaid → send eligible link; change payment mode only after success unless policy says otherwise.

## F9. Order processing and fulfilment

`New → Confirmed → Processing → Packed → Shipped OR Ready for Pickup → Delivered`

Only configured transitions appear. Each transition records actor/source/time and may trigger a WhatsApp notification. Dispatch requires courier and tracking details when the selected carrier supports them. Delivery events may arrive automatically or be manually recorded with permission.

Exception branch:

`Shipped → Delayed/Failed → Delivery Exception → Reattempt / Hold / Return to origin / Human handover → Shipped or Cancelled/Returned`

## F10. Cancellation

`Order Detail → Cancel → Reason → Show payment, stock, fulfilment and customer-message effects → Permission/approval check → Confirm → Cancelled → Refund flow if money received`

- Already shipped/delivered → cancellation blocked; offer return flow where eligible.
- Approval required → order remains unchanged with Pending Approval indicator.
- External source owns status → submit cancellation request to source; show Pending Sync until acknowledged.

## F11. Return, replacement, and refund

`Order/Inbox → Record request → Select type/items/quantity/reason/evidence → Eligibility check → Create case → Requested → Approve/Reject → Arrange collection → Collected → Received → Replacement shipment and/or Refund → Closed`

- Ineligible request → authorised override or reject with reason; customer communication preview required.
- Replacement unavailable → offer refund or alternative subject to policy.
- Refund amount cannot exceed captured refundable balance.
- Gateway refund and manual refund are visibly distinguished.
- Return, replacement, refund, and customer-message events remain on both Return Detail and Order timeline.

## F12. Abandoned-cart recovery (Phase 2)

`Cart becomes eligible after configured inactivity → Automation evaluates consent/template/frequency/stock/price → Send reminder with saved-cart link and optional approved offer → Customer resumes → Checkout → Recovered attribution recorded`

The recovery builder, timing, conditions, and offer rules belong in Journeys/Automation. This module supplies cart events, eligibility status, drill-down, and results.

## F13. Post-purchase workflows (Phase 2)

`Delivered event → delay/eligibility → Feedback or review request / reorder reminder / related-product cross-sell / win-back → customer response → conversion or human handover`

These are ready-made recipes in Journeys; linked Templates provide approved message content and Reports measures performance.

## F14. Guided product discovery (Phase 2)

`Inbox/customer request → capture category/requirement/price/preferences → catalogue search/recommendation → show rationale and availability → agent selects → Share or Add to Cart`

AI suggestions never bypass stock, price, permission, or catalogue visibility rules.

---

# G. Cross-Module Navigation Map

| Source → screen | CTA | Destination → screen | Context/data passed | Return behaviour |
|---|---|---|---|---|
| Catalogue & Orders → S03/S08/S10 | Share on WhatsApp | Inbox → Conversation | Contact ID, product/collection/cart IDs, supported draft payload, source URL | Back returns to same record and logs send event. |
| Catalogue & Orders → S13/S22 | Message customer | Inbox → Conversation | Contact ID, order/return ID, suggested event/template | Back returns to detail and timeline reflects message. |
| Inbox → Conversation | Share product / Create cart / Create order / Record return | S24/S10/S14/S23 | Contact, conversation, WA number, owner and source | Close returns to conversation with commerce event. |
| Contacts → Customer 360 | View orders/carts | S09/S12 filtered or S13 | Contact ID and return path | Back returns to Customer 360 commerce tab. |
| S10/S13/S22 | View customer | Contacts → Customer 360 → Commerce | Contact ID and source record | Back returns to originating commerce record. |
| Customer 360 / S09 / S12 | Assign owner | Team & Access context or quick assignment control | Contact/cart/order ID, branch, current owner | Quick action returns in place; admin rule edit returns to source. |
| S25 | Select approver / inspect authority | Team & Access → Member/Role | Request type, threshold, branch | Back returns to pending approval. |
| S16/S17/S27/S01 | Connect/fix integration | Settings → Commerce Setup/Connection | Provider, tenant, branch/catalogue, failed event | Success returns and retries or refreshes source state. |
| S03/S13/S17/S22 | View full automation/event | Journeys → Run Detail | Event ID, workflow ID, contact/order/cart ID | Back returns to source timeline. |
| S09/P01 | Configure recovery | Journeys → Commerce Workflow | Cart event schema, optional selected carts/segment | Published workflow returns to filtered cart view. |
| S13/S22 | Edit notification content | Templates → Template Detail | Lifecycle event, language, existing template ID | Back returns to notification rule/detail. |
| S02/S09/S12/S21 | Analyse/export | Reports → Commerce Analytics | Entity, active filters, branch/catalogue/date | Drill-down returns to source list with equivalent filters. |
| P02/S10 | Recommend products | AI Assistance / Agent configuration or contextual drawer | Contact interests/history, permitted catalogue | Selected IDs return to cart/share composer. |
| Commerce purchase behaviour | View/manage segment | Contacts → Segments | Derived criteria: buyer/repeat/high spender/abandoned/COD/prepaid/at risk | Back returns to source report/list. |
| Order/cart event requiring help | Human handover | Inbox queue | Contact, conversation, event, owner/team and priority | Agent resolves in Inbox; commerce record retains link. |

Context preservation requirements: tenant, branch, active WhatsApp number, Contact ID, conversation ID, entity ID, source screen, active filters, and permitted return URL. Never pass price/permission decisions only in client-side state; revalidate at destination.

---

# H. Modal / Drawer / Wizard Map

| Interaction | Pattern | Why / close behaviour |
|---|---|---|
| Add/edit product | Right drawer | Keeps list/detail context. Save → Product Detail; Cancel/X/Esc → source; dirty close asks to discard. |
| Create/edit collection | Modal plus product selector | Short metadata task. Save → collection; cancel retains no changes. Large product selection can use full-width drawer. |
| Product import/update | 3-step wizard | File → mapping/validation → result. Back preserves state; cancel confirms discard; result has no ambiguous Back. |
| Add/edit cart items | Inline/table + product selector drawer | Rapid repeated operation without leaving cart. |
| Checkout | Drawer for agent-assisted core flow; hosted page for external customer checkout | Back preserves cart; cancel leaves Saved Cart. |
| Manual order | Focused wizard | Customer → items → fulfilment/payment → review. Save draft optional; cancel confirms if edited. |
| Payment request/detail | Modal / drawer | Quick action and inspection; close returns to cart/order. |
| Pack/dispatch | Drawer | Captures related shipping fields and notification preview together. |
| Cancel order | Destructive confirmation modal | Requires reason and impact summary; cancel returns unchanged. |
| Return/replacement capture | Drawer | Starts from order/conversation and returns to created case. |
| Refund | Drawer, with nested approval state only if needed | Makes amount/method/impact explicit; cancel returns unchanged. |
| Assignment | Popover | Simple owner/team change; complex rules link to Team & Access. |
| Filters and saved views | Desktop filter bar + optional drawer; mobile drawer | Apply stays on list; Clear resets; X keeps last applied state. |
| Audit/sync history | Drawer | Supporting context without losing entity detail. |
| Approvals | Modal plus persistent status banner | Submission returns to source; decision updates source record. |
| Commerce setup/connection | Wizard | Provider auth, mapping, test, finish; back preserves non-secret choices; cancel leaves previous configuration active. |

---

# I. System & Edge States

## I1. Shared presentation rules

- Loading: skeleton for lists/details; button spinner for actions; never blank the full CRM shell.
- Empty: inline illustrated state with one role-appropriate CTA.
- No results: inline state showing active search/filters and **Clear filters**.
- Success: toast plus immediate persistent record/timeline change.
- Validation error: field-level plus concise summary for long forms.
- System/integration error: banner or inline callout with plain-language cause, last successful sync, and permitted next action.
- Processing: progress panel for import/export/sync; user may leave and receive completion notification.
- Permission denied: hide actions the user should never discover; disable with explanation when visibility teaches why a current record cannot be changed; dedicated 403 only for direct unauthorised URLs.
- Confirmation: modal only for destructive, irreversible, externally visible, or financially consequential actions.

## I2. Screen-specific states

| Surface | Required states and presentation |
|---|---|
| S01 Overview | Loading skeleton; no catalogue/orders setup checklist; disconnected/stale integration banner; scoped empty state; partial metric warning. |
| S02 Products | No products → Add/Import/Connect; no results; partial sync banner; image fallback; out-of-stock/hidden/source-controlled badges; bulk partial failure. |
| S03/S04 Product | Deleted/unavailable source item; read-only external ownership; duplicate code; failed image; invalid variant; unsaved changes; concurrent-edit conflict. |
| S05–S07 Import | Unsupported/corrupt/oversize file; mapping incomplete; duplicate rows; validation warnings; processing; full success; partial success; total failure; retry. |
| S08 Collections | Empty collection; archived; missing/unavailable products; unsupported WhatsApp sharing format. |
| S09/S10 Carts | Empty; no results; saved/abandoned/expired/converted; stale prices; stock changed; price on request; pending approval; deleted customer; simultaneous edit conflict. |
| S11 Checkout | Missing required detail; invalid address; fulfilment unavailable; WA checkout unavailable; external checkout disconnected; pending confirmation; expired checkout; customer cancelled. |
| S12/S13 Orders | Empty/no results; external order pending reconciliation; pending sync; status conflict; locked edit; duplicate event; payment/fulfilment exception; cancelled/returned terminal state. |
| S16/S17 Payments | Gateway disconnected; link creating; pending; successful; failed; expired; partially paid; refunded/partially refunded; webhook delayed; retry safe. |
| S18/S19 Fulfilment | Courier unavailable; missing tracking; label/tracking sync failure; delayed/failed/RTO; pickup-ready; delivered conflict. |
| S21–S23 Returns | Empty/no results; ineligible; approval pending/rejected; collection delayed; received mismatch; replacement unavailable; closed. |
| S26 Refund | No refundable balance; approval pending; provider unsupported; initiated; processing; partial; successful; failed; manual confirmation required. |
| S27 Sync/Audit | No events; processing; retry queued; recovered; permanent mapping/auth error; raw technical detail restricted to admins. |

---

# J. Role & Permission Behaviour

Role names are defaults; actual privileges must be capability-based and configurable.

| Capability | Owner / Super Admin | Admin | Manager / Lead | Agent | Fulfilment / Finance | Restricted |
|---|---|---|---|---|---|---|
| View products/orders | Tenant-wide | Assigned admin scope | Managed branches/teams | Assigned/permitted scope | Function + branch scope | Explicit records only |
| Add/edit products | Yes | Yes if granted | Optional | Usually view/share only | No | Hidden |
| Edit prices / approve discounts | Yes | Policy-based | Threshold-based | Request approval only | No | Hidden/disabled |
| Create/edit cart or order | Yes | Yes | Yes | Yes within scope; lock-stage enforced | View/update function only | Optional create, limited view |
| Assign owner | Yes | Yes | Managed teams | Self/queue claim if allowed | No | Hidden |
| Record payment | Yes | Granted | Optional | Usually request only | Finance permission | Hidden |
| Cancel order | Yes | Granted | Threshold/stage-based | Request approval | No unless granted | Hidden |
| Fulfilment status | Yes | Granted | Monitor/override | View | Fulfilment can update | Hidden unless assigned |
| Return approval / refund | Yes | Granted | Policy/threshold | Create request only | Finance initiates/refunds; fulfilment receives | Hidden |
| Integrations/policies/lifecycle | Yes | Granted | View or none | Hidden | Provider-specific view only | Hidden |
| Audit history | Full | Full within scope | Within managed scope | Record-level summary | Relevant records | Limited or hidden |
| Analytics/export | Full | Granted | Scoped | Usually no export | Function-specific | Hidden |

Behaviour rules:

- List APIs and counts must enforce the same scope as detail APIs; hiding UI is insufficient.
- Direct URL outside scope → dedicated permission state with **Back to permitted orders**, not record leakage.
- Invalid action because of status is disabled with the required preceding state.
- Approval-required action remains visible and becomes **Request approval**.
- Price, payment, refund, and personal-address values may be masked independently from general order access.
- Audit records are immutable and include manual, automated, integration, and approval actors.

---

# K. Multi-Tenant / Branch Considerations

| Entity/action | Recommended scope | UI impact |
|---|---|---|
| Commerce configuration and provider credentials | Tenant-wide container; individual connection per business/store/account | Tenant switch precedes all work; connections never cross tenant. |
| Catalogue | Tenant-owned; may map to one or more branches/brands/categories | Catalogue selector and mapping badge; users see only permitted catalogues. |
| Product | Catalogue-scoped; availability/price may be branch-specific | Show base product plus branch price/stock where supported; order captures resolved snapshot. |
| Collection | Catalogue-scoped, optionally branch-visible | Collection visibility and sharing validation. |
| Cart | Tenant + customer + branch + sales owner + originating WA number | Select/default branch and number; transferring ownership does not silently change price/stock source. |
| Order | Immutable tenant; explicit branch/business unit/source/order number | Branch filter; cross-branch move requires permission and revalidation. |
| Order number | Unique within tenant or configured legal entity | Display prefix; never rely only on human-readable number for dedupe. |
| Payment | Order/legal-entity/gateway-account scoped | Correct gateway and settlement account chosen by branch/entity; cross-scope refund blocked. |
| Inventory | Branch/location/SKU scoped | Availability shown for fulfilment location; cart/order rechecks selected location. |
| WhatsApp messaging | WhatsApp-number-specific | Use originating number by default; switching number checks template/session/consent and permission. |
| Ownership | Team/user scoped within branch unless cross-branch permission | Owner selector filtered; handover records old/new owner. |
| Customer | Tenant-wide recommended, with branch-level visibility policy | Same contact may have orders across branches; Customer 360 honours access scope. |
| Reports | Tenant-wide for owner; branch/team/user filters for scoped roles | Currency/timezone and access labels are explicit; totals never include hidden branches. |

Every incoming webhook must resolve tenant and connection before entity lookup. Idempotency keys must include provider/account scope so identical external IDs from different stores do not collide.

---

# L. Product Decisions Still Required

## Product Decisions Required Before Final UI

| Issue | Why it matters | Affected screens/modules | Recommended default approach |
|---|---|---|---|
| Module name: Catalogue & Orders vs Commerce | Navigation clarity and future cart/returns scope | Global nav, all screens | Keep **Catalogue & Orders** initially; use **Commerce** only if user testing shows the broader label is understood. |
| CRM vs external system as product/order source of truth | Determines editable fields, conflict resolution, and sync direction | S03/S04/S13/S15/C03 | Per connection/entity mapping; external source wins for source-owned fields, CRM owns CRM-only metadata. |
| B2B selection/quotation versus B2C priced checkout | Price-on-request cannot follow the same checkout rules | S10/S11/S14/S16 | Add cart intent: **Order** or **Enquiry/Selection**; enquiry requires pricing/quote before payment. Do not add a full quotation module until required. |
| Customer confirmation rule | Determines when a cart becomes an order | S11/S13, Inbox | Require explicit customer confirmation for customer-led carts; allow permissioned manual order with recorded reason. |
| WhatsApp commerce capabilities by country/account | Meta features/buttons/checkouts vary | S24/S11 | Capability-detect per WABA and provide link/message fallback; never hard-code universal support. |
| Catalogue multiplicity and branch mapping | Affects selectors, visibility, pricing, and stock | S02–S08/C03 | Tenant can have many catalogues; each maps explicitly to brands/branches and one Meta catalogue where applicable. |
| Product/variant identifier and dedupe rule | Controls safe imports and external sync | S04–S07/S27 | External ID first, then catalogue + SKU/variant SKU; never match only by name. |
| Product stock depth | Binary availability versus quantity/reservation changes UI | S03/S10/S13/S18 | Phase 1 stores status and synced available quantity if supplied; inventory reservation remains external unless explicitly built. |
| Price/tax ownership and order snapshots | Prevents historical totals changing after product updates | S10/S13/S15/C04 | Snapshot product, price, tax, discount, and currency on order lines; later catalogue changes do not rewrite orders. |
| Discount and refund approval thresholds | Determines CTAs and approval routing | S10/S15/S20/S25/S26 | Capability + amount/percentage thresholds by role and branch. |
| Payment recording authority and reconciliation | Manual “paid” can create financial risk | S17/S26 | Gateway events authoritative; manual records require finance permission, reason, proof/reference, and audit label. |
| Partial payment / partial refund support | Changes totals and statuses | S13/S17/S26 | Support multiple attempts and partial refunds in data model; UI can expose only when enabled. |
| COD verification expiry and consequences | Determines hold/cancel automation | S13/C04/Journeys | Configurable deadline; default hold with reminders, then manager review rather than auto-cancel. |
| Custom status model | Too much flexibility can break reporting/automation | S13/C05/Reports/Journeys | Keep canonical lifecycle; custom labels/stages map to canonical reporting states and declare allowed transitions. |
| Cancellation after fulfilment boundary | Avoids impossible status transitions | S20/S22 | Before shipment: cancel; after shipment: intercept/RTO if integration supports it; after delivery: return. |
| Return/replacement eligibility and evidence | Changes form, automation and approval | S22/S23/C04 | Configurable by category/order age; authorised override with mandatory reason. |
| Refund execution vs tracking only | Gateway capability varies | S26 | Execute via supported gateway; otherwise record externally initiated/manual refund with unmistakable status. |
| Courier/tracking integration scope | Determines automation versus manual fields | S18/S19/C02 | Manual courier/tracking is core; provider sync is optional per connector. |
| Ownership precedence | External owner, conversation owner, branch queue, and manual assignment can conflict | S09/S12/S13/Team & Access | Explicit precedence: locked manual assignment → order-source mapping → conversation owner → branch queue; log reassignments. |
| Contact dedupe and cross-branch visibility | Incoming external orders may create duplicate customers | S14/Contacts | Tenant-wide canonical contact by normalized phone, with branch visibility restrictions and merge workflow owned by Contacts. |
| Consent and notification scope | Transactional, service, and marketing messages have different rules | S16/S24/Journeys/Templates | Store consent centrally per contact/channel/purpose; validate at send time; transactional eligibility does not imply marketing consent. |
| Abandoned-cart definition and reminder cap | Affects recovery counts and customer experience | P01/Journeys/Reports | Configurable inactivity threshold, exclusion after purchase, stock/price revalidation, consent/template check, and frequency cap. |
| Recommendation data and explainability | AI/personalisation may use sensitive or sparse history | P02/AI/Contacts | Phase 2 opt-in; use permitted catalogue/history signals and show a short reason; agent remains in control. |
| Reporting attribution | Views, enquiries, and recovered revenue need consistent event definitions | P03/Reports | Define event schema, attribution window, source, currency/timezone before analytics UI. |
| Export size and sensitive fields | Impacts performance and privacy | Reports | Async export for large data; permission-controlled columns; audit every export. |

---

# M. Prototype Navigation Completeness Check

## M1. Connection audit

| Check | Result |
|---|---|
| Every major screen has an entry point | Pass — all D screens list one or more sources. |
| Every primary and secondary CTA has a destination | Pass for prototype scope — destinations appear in D/E/G; contextual status actions resolve to S13/S22 or their drawers. |
| Every modal/drawer can close or cancel | Pass — H defines close, dirty-state, and unchanged outcomes. |
| Every wizard has forward/back/cancel | Pass — import, manual order, setup, and external checkout handoff are defined. |
| Every material decision has branches | Pass — validation, duplicate/idempotency, stock, source ownership, confirmation, permission/approval, payment, sync, cancellation, return and refund branches are defined. |
| Every cross-module action has destination, context, and return | Pass — see G. |
| Every workflow ends or continues | Pass — E identifies success/failure/cancel and next flow. |
| No screen exists without a reason | Pass — fulfilment/payment/return sub-actions use drawers rather than page proliferation. |
| Operational and configuration functions are separated | Pass — B and D2 assign configuration to Settings, Templates, Journeys, Team & Access, Contacts, Reports and AI. |
| Multi-tenant/branch/number scope is visible | Pass, subject to decisions in L. |

## M2. Requirement coverage audit

All supplied functional groups are retained:

- Catalogue Setup → C01–C03, F1/F23.
- Product Management and Collections → S02–S08, F2–F5.
- WhatsApp Product Sharing → S24, F4/F6.
- Product Discovery → P02, F14/F22 (Phase 2).
- Cart Management and Checkout → S09–S11, F5/F6/F7–F9.
- Payments and COD conversion → S16/S17/S26, F8/F13/F18.
- Order Creation/Management/Status/Confirmation → S12–S15/S20/S27, F7/F10–F14.
- Fulfilment and Shipping → S18/S19, F9/F15/F16.
- Returns and Refunds → S21–S23/S26, F11/F17/F18.
- Abandoned Cart Recovery → P01, F12/F20 (Phase 2).
- Post-Purchase Automation → Journeys handoff, F13/F21 (Phase 2).
- Inventory Synchronisation → C02/C03, S03/S10/S18/S27, F1/F19.
- Customer and CRM Linking → Contacts cross-links in G; customer/owner fields throughout.
- Automation and Human Handover → Journeys/Inbox cross-links, F20/F21.
- Shopify, WooCommerce, payments, API/webhooks, ERP/inventory → C02/C03/S27, F1/F19/F23.
- Reports and Analytics/export → P03/F24 in Reports (Phase 2 where specified).
- Roles, Permissions and Branch Control → J/K plus Team & Access handoff.
- Audit and Change History → S27 and all financial/status timeline events.
- Guided Setup, Ready-Made Workflows and Simple Errors → C01/C02, Journeys recipes, and I.

## M3. Prototype build order

Recommended connected prototype sequence:

1. Common CRM shell + module tabs and scope selectors.
2. Product List → Product Detail → Add/Edit → Share Composer.
3. Cart List → Cart Builder → Checkout → Order Detail.
4. Order List → Order Detail → Payment → Pack/Dispatch → Delivery Exception.
5. Cancellation → Return/Replacement → Refund.
6. Import wizard and result states.
7. Commerce Setup/Connection wizard and disconnected/stale states.
8. Cross-links to Inbox, Contacts, Settings, Journeys, Team & Access, and Reports.
9. Permission, empty, error, partial-success, conflict, and approval variants.
10. Phase 2 discovery, recovery, post-purchase, and analytics surfaces.

## M4. Figma connection naming convention

Name frames and overlays exactly with their IDs, for example `ECO-S12 — Order List`, `ECO-S16 — Payment Request`, and `ECO-C02 — Connection Wizard`. Name prototype interactions `ECO-Fxx / action / outcome`, such as `ECO-F13 / Create & Send / Payment Pending`. This keeps design frames, code routes, tickets, analytics events, and QA cases traceable to the same specification.

