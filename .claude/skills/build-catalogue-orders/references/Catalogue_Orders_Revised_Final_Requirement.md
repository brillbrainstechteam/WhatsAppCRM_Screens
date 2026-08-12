# Catalogue & Orders Module — Revised Final Requirement
## Flexible Catalogue, Commerce Engagement & Order Orchestration Specification

**Product:** Multi-module WhatsApp CRM  
**Visible module label:** Catalogue & Orders  
**Document status:** Final prototype-ready requirement  
**Primary target:** Jewellery B2B, jewellery B2C, hybrid businesses, and other product-led SMEs  
**Operating principle:** The CRM is the customer-facing commerce engagement and orchestration layer. Existing ERP/accounting/ecommerce systems remain the system of record where appropriate.

---

# A. Executive Product Positioning

## A1. Purpose

Catalogue & Orders is the CRM workspace for turning product interest on WhatsApp into structured catalogue discovery, saved selections/carts, order requests/orders, status visibility, customer communication, and operational follow-up.

The module must work for businesses that:

- already use jewellery ERP, accounting or inventory systems such as Acme Infinity, TallyPrime or other vertical ERPs;
- use Shopify, WooCommerce or another ecommerce storefront;
- use both ERP and ecommerce systems;
- have no usable integration and maintain their catalogue through Excel/CSV;
- need the CRM itself to maintain a lightweight catalogue and stock/availability view.

The module must therefore **not assume that Shopify or WooCommerce is mandatory** and must **not force the CRM to become the accounting, inventory valuation, GST, warehouse or ERP system**.

The module's differentiation is:

1. flexible catalogue creation and enrichment;
2. WhatsApp-native catalogue discovery and sharing;
3. cross-module catalogue reuse;
4. B2B saved selections and order requests;
5. B2C cart/checkout handoff where relevant;
6. synchronized order/payment/fulfilment status;
7. customer-facing communication and exception handling;
8. unified source, inventory, media and audit visibility.

## A2. Core product principles

1. **Flexible catalogue, not fixed ecommerce taxonomy.** Every business can define its own catalogue hierarchy.
2. **Integrate when possible; upload/manual when not.** No customer should be blocked because an ERP has no accessible API.
3. **Field-level source ownership.** ERP can own SKU/weight/stock while CRM owns media, marketing copy, collections and WhatsApp captions.
4. **Inventory can be represented in pieces, grams or other units.** Jewellery often needs both quantity and weight.
5. **B2B Selection is a first-class object.** Do not force every business into a consumer cart/checkout flow.
6. **B2C checkout is connector-aware.** Shopify/WooCommerce/website checkout can own checkout and order creation when available.
7. **One reusable Catalogue Picker.** Inbox, Campaigns, Templates, Automation and other modules must reuse the same catalogue selection experience.
8. **Single-contact sharing and bulk messaging are different responsibilities.** Inbox handles active conversations; Campaigns owns multi-recipient sends.
9. **Operational view, not duplicate ERP.** Pack/dispatch/invoice/refund operations should usually be synchronized status or connector-triggered requests unless the CRM is explicitly the source of truth.
10. **Deterministic prototype states.** Every meaningful screen/state must be addressable and testable without production integrations.

---

# B. Target Business Modes

## B1. Jewellery B2B

Typical flow:

`Catalogue → Filter/Browse Designs → Saved Selection → Share on WhatsApp → Customer Discussion → Order Request → ERP Order → Status Sync → Customer Updates`

Characteristics:

- price may be unavailable or dynamic;
- products may be selected by purity, metal, design, size, weight or collection;
- inventory may be tracked in pieces and grams;
- order value may depend on final weight/rate/making charges;
- ERP remains order/inventory/accounting source of truth;
- selection and conversation context are often more important than a conventional shopping cart.

## B2. Jewellery B2C

Typical flow:

`Catalogue → Product/Variant → Cart → Checkout → Shopify/WooCommerce/Website Order → Payment/Fulfilment Sync → WhatsApp Updates`

Characteristics:

- fixed/offer pricing may be available;
- website checkout may be preferred;
- order/payment/fulfilment events should flow back into CRM;
- campaigns, abandoned-cart recovery and post-purchase communication can use catalogue/order events.

## B3. Hybrid businesses

A tenant can support both:

- `Selection / Enquiry` intent;
- `Order / Checkout` intent.

The intent is selected per catalogue, customer flow or transaction, not hard-coded tenant-wide.

## B4. Non-jewellery businesses

The same model must support other industries by allowing:

- different hierarchy labels;
- different attribute schemas;
- different units;
- different media;
- different inventory sources;
- different order sources.

---

# C. Module Boundaries and Systems of Record

## C1. CRM-owned capabilities

Catalogue & Orders owns:

- catalogue definitions and CRM metadata;
- configurable hierarchy schema;
- configurable item attributes;
- catalogue upload/import/mapping;
- catalogue enrichment with images/videos;
- field-level source ownership metadata;
- catalogue explorer/search/filter;
- collections and saved views;
- inventory/availability representation where permitted;
- saved selections / carts;
- reusable Catalogue Picker;
- WhatsApp share composition and handoff;
- order requests;
- synchronized order view;
- exceptions and customer follow-up;
- sync/audit visibility;
- operational commerce overview.

## C2. Usually external-source-owned capabilities

Unless explicitly configured otherwise, external ERP/ecommerce/payment/logistics systems own:

- financial accounting;
- GST/accounting vouchers;
- inventory valuation;
- stock reservation;
- manufacturing/job work;
- purchase orders;
- warehouse management;
- final invoices;
- official ERP sales order;
- final payment settlement truth;
- final courier/shipment truth;
- final refund settlement truth.

CRM surfaces these states and may create a request/action through a connector if supported.

## C3. Owning CRM modules

| Capability | Owning module |
|---|---|
| Customer master, merge/dedupe, segments | Contacts |
| Conversation and active single-customer messaging | Inbox |
| Voice/call follow-up | Calling |
| WhatsApp template authoring | Templates |
| Multi-recipient/bulk campaign sends | Campaigns |
| Recovery, post-purchase and event workflows | Journeys / Automation |
| Commerce catalogue and selection/order orchestration | Catalogue & Orders |
| Roles, permissions, approval authority | Team & Access |
| AI recommendation configuration | AI Assistance / Agents |
| Full analytics and exports | Reports |
| ERP/ecommerce/payment/logistics connections and policies | Settings |

---

# D. Catalogue Source Modes

Every catalogue must have a source mode.

## D1. Integrated catalogue

Use when an ERP/ecommerce source can be connected.

Examples:

- jewellery ERP;
- accounting/stock system;
- Shopify;
- WooCommerce;
- custom ERP;
- other approved connector.

The CRM must display:

- source name;
- connection state;
- last successful sync;
- stale timestamp;
- sync direction;
- field-level source ownership;
- retry/error state.

Source-owned fields are read-only in CRM unless connector capability explicitly permits write-back.

## D2. Uploaded catalogue

Use when no reliable integration exists.

Supported prototype inputs:

- CSV;
- XLSX;
- exported ERP spreadsheet;
- CRM template.

Flow:

`Upload → Detect Columns → Map Hierarchy → Map Item Fields → Map Inventory/Units → Validate → Preview → Import`

The user can later upload an update file and choose:

- create new items;
- update matched items;
- create + update;
- inventory-only update;
- media-URL update where supported.

## D3. CRM-managed catalogue

For small businesses or pilots.

User can:

- create hierarchy;
- add/edit items;
- update attributes;
- add media;
- update lightweight availability/inventory;
- create collections;
- archive/hide items.

## D4. Hybrid field ownership

A single catalogue may be hybrid.

Example:

| Field | Owner |
|---|---|
| SKU / Design code | ERP |
| Gross weight | ERP |
| Inventory pieces | ERP |
| Inventory grams | ERP |
| Price | ERP |
| Marketing name | CRM |
| Description | CRM |
| WhatsApp caption | CRM |
| Collection assignment | CRM |
| Images/videos | CRM |
| Tags | CRM |

The UI must show ownership clearly.

---

# E. Flexible Catalogue Hierarchy

## E1. No fixed hierarchy

The system must not hard-code:

`Collection → Product → Variant`

Instead, each catalogue defines ordered hierarchy levels.

Prototype recommendation: support up to 6 hierarchy levels.

Each hierarchy level contains:

- level key;
- display label;
- order;
- required/optional;
- filterable;
- visible in explorer;
- visible to customer;
- inherited metadata rules where relevant.

## E2. Jewellery example

Possible hierarchy:

`Collection → Metal → Purity → Product Type → Design → Size/Weight Range`

Example:

`Festive 2026 → Gold → 22K → Ring → RG-1042 → Size 12 / 4.8 gm`

## E3. Alternative jewellery examples

Business A:

`Collection → Purity → Product Type → Design`

Business B:

`Metal → Product Type → Weight Range → Design`

Business C:

`Category → Collection → Design → Size`

## E4. Non-jewellery example

Fashion:

`Brand → Category → Collection → Style → Colour → Size`

## E5. Hierarchy versus attributes

Hierarchy controls navigation/grouping.

Attributes describe the item.

Example:

Hierarchy:
`Wedding → Gold → 22K → Necklace → NK-201`

Attributes:
- Gross weight: 38.2 gm
- Stone weight: 1.4 ct
- Finish: Matte
- Making basis: per gm
- Ready stock: Yes

A field can be filterable without being part of the hierarchy.

---

# F. Attribute Schema

## F1. Configurable attributes

Admins can define catalogue attributes.

Each attribute has:

- name;
- internal key;
- data type;
- unit;
- required/optional;
- filterable;
- searchable;
- customer-visible;
- shareable-on-WhatsApp;
- inventory-related;
- source ownership;
- validation rules.

## F2. Data types

Support prototype types:

- text;
- long text;
- integer;
- decimal;
- boolean;
- single select;
- multi-select;
- date;
- currency;
- quantity;
- weight;
- URL;
- image/media reference.

## F3. Jewellery attribute library

Provide optional preset suggestions, not mandatory schema:

- Metal;
- Purity / Karat;
- Gross Weight;
- Net Weight;
- Fine Weight;
- Stone Weight;
- Diamond/Stone Type;
- Carat;
- Cut;
- Colour;
- Clarity;
- Making Charge Basis;
- Making Charge;
- Wastage;
- Size;
- Length;
- Design Number;
- SKU;
- Barcode;
- RFID/Tag ID;
- Pieces;
- Ready Stock / Made-to-Order;
- Gender;
- Occasion;
- Finish;
- Certificate;
- Supplier/Manufacturer.

Presets accelerate setup but remain editable.

---

# G. Catalogue Item / Design Model

A catalogue item is the shareable commercial entity.

Required fields:

- item ID;
- tenant;
- catalogue ID;
- hierarchy path;
- item/design code;
- external ID where available;
- title/name;
- status;
- source;
- source ownership;
- attributes;
- variants/options;
- media;
- inventory/availability;
- price mode;
- price where permitted;
- collections;
- tags;
- WhatsApp caption;
- customer visibility;
- branch visibility;
- last sync;
- audit history.

## G1. Price modes

Support:

- Fixed;
- Offer;
- Price on Request;
- Dynamic/External.

`Price on Request` and `Dynamic/External` must not pretend a final checkout price exists.

---

# H. Inventory and Units

## H1. Inventory must support configurable units

Recommended unit library:

- PCS;
- GM;
- KG;
- PAIR;
- SET;
- BOX;
- METER;
- custom.

## H2. Primary and secondary measures

An item can carry:

- primary inventory quantity;
- optional secondary measure.

Jewellery example:

- Available: 6 pcs
- Available gross weight: 38.6 gm

Another example:

- Available: 1 pc
- Gross weight: 47.82 gm

## H3. Inventory source modes

Each catalogue/item inventory can be:

1. Integrated;
2. Spreadsheet-maintained;
3. CRM-maintained.

## H4. Branch/location scope

Inventory can be scoped by:

- branch;
- store;
- warehouse/location;
- catalogue;
- SKU/design;
- variant.

## H5. CRM-maintained inventory

Prototype actions:

- Add stock;
- Reduce stock;
- Adjust stock;
- mark unavailable;
- mark made-to-order.

Every change must create audit history.

## H6. Integrated inventory

If external source owns stock:

- CRM shows read-only current value;
- show last sync;
- show stale state;
- disable adjustment;
- provide `Open source` / `Sync now` / `View error` based on role/capability.

## H7. No inventory valuation

Do not build:

- FIFO/LIFO;
- weighted average costing;
- stock valuation;
- accounting inventory ledger;
- manufacturing allocation;
- procurement.

Those belong to ERP/accounting.

---

# I. Media Management

## I1. Media as first-class catalogue data

Each catalogue item may contain:

- cover image;
- additional images;
- videos;
- optional document/certificate links.

Users can:

- upload;
- replace;
- remove;
- reorder;
- choose cover;
- add caption/alt text;
- mark customer-visible.

## I2. Media enrichment after import

A catalogue can be uploaded without media and enriched later.

This is a core workflow, not an edge case.

## I3. Bulk media matching

Support bulk upload with automatic matching by:

- item/design code;
- SKU;
- configured external ID;
- filename prefix.

Example:

- `RG1001_1.jpg`
- `RG1001_2.jpg`
- `RG1001_video.mp4`
- `NK450_1.jpg`

Show:

- matched items/files;
- multiple matches;
- unmatched files;
- conflicting identifiers;
- preview before apply.

## I4. Media URL import

Allow optional image/video URL columns in uploaded files where the customer has hosted media.

Do not assume URLs are always accessible; show failed media state.

---

# J. Catalogue Creation and Import Workflow

## J1. Create Catalogue

Flow:

`Catalogue List → Create Catalogue → Choose Source Mode → Name/Scope → Define/Detect Hierarchy → Define Attributes → Define Units → Map Source → Preview → Activate`

## J2. Template upload

Provide:

- downloadable generic template;
- optional jewellery starter template;
- clear required identifier rule;
- sample rows;
- instructions for hierarchy and inventory columns.

## J3. Intelligent mapping experience

After upload, the system should propose:

- likely hierarchy fields;
- likely item identifier;
- likely variant fields;
- likely attributes;
- likely inventory fields;
- likely quantity/weight units.

Prototype behaviour can use deterministic suggested mapping rather than production AI.

The user can edit every mapping.

## J4. Mapping stages

Recommended wizard:

1. Upload;
2. Choose catalogue/create new;
3. Map hierarchy;
4. Map item fields and attributes;
5. Map inventory/units;
6. Validate and resolve;
7. Import;
8. Results.

## J5. Validation

Validate:

- required identifier;
- duplicate IDs;
- duplicate rows;
- invalid hierarchy value;
- invalid type;
- invalid unit;
- invalid quantity/weight;
- unsupported media URL;
- missing required field;
- conflict with source-owned field;
- ambiguous match;
- partial success.

## J6. Re-import/update

Allow:

- update matched fields;
- update inventory only;
- update hierarchy/attributes;
- append missing items;
- ignore protected source-owned fields;
- preview changed values before apply.

---

# K. Catalogue Explorer and Discovery

## K1. Hierarchy Explorer

Primary catalogue navigation should support a tree/breadcrumb experience.

Example:

`Festive Collection → Gold → 22K → Rings`

At each level show:

- child groups;
- item count;
- available count;
- optional weight/quantity summary;
- media thumbnail where useful.

## K2. Item view

Support table/grid toggle.

Recommended columns can adapt to schema.

Jewellery default:

`Image | Design | Metal | Purity | Weight | Pieces | Price Mode | Availability | Source | Status`

## K3. Search and filters

Search by:

- item/design code;
- name;
- SKU;
- barcode/tag;
- custom searchable attribute.

Filters are generated from:

- hierarchy;
- configured filterable attributes;
- availability;
- collection;
- branch;
- source;
- price mode;
- status.

---

# L. Collections and Saved Selections

## L1. Collections

Collections are merchandising/grouping constructs and may be independent of the primary hierarchy.

Examples:

- New Arrivals;
- Wedding 2026;
- Lightweight;
- Under 20 gm;
- Best Sellers.

A collection can contain items from multiple hierarchy paths if permitted.

## L2. Saved Selection — B2B first-class object

Saved Selection represents products/designs shortlisted for a customer, salesperson, exhibition or discussion.

Fields:

- selection ID;
- customer/contact;
- conversation;
- salesperson/owner;
- branch;
- event/exhibition/source;
- items;
- requested pieces/weight;
- notes;
- status;
- shared timestamp;
- last customer response;
- order-request link;
- audit.

Status examples:

- Draft;
- Shared;
- Customer Reviewing;
- Revised;
- Confirmed;
- Converted to Order Request;
- Closed/Lost.

## L3. Selection actions

- add/remove items;
- change requested quantity/weight;
- share;
- resend;
- duplicate;
- download/export where permitted;
- convert to order request;
- open customer;
- open conversation;
- assign owner;
- add follow-up.

---

# M. Reusable Catalogue Picker

## M1. Purpose

Build one reusable component/service contract for catalogue selection.

It must be callable from:

- Catalogue & Orders;
- Inbox;
- Campaigns;
- Templates;
- Journeys / Automation;
- Contacts Customer 360;
- AI Assistance / Agents where recommendation returns item IDs.

## M2. Picker behaviour

Supports:

- catalogue;
- hierarchy;
- search;
- configured filters;
- availability;
- branch;
- quantity/weight;
- selection count;
- preview.

Returns:

- catalogue ID;
- item IDs;
- selected variant/option IDs;
- requested quantity/weight;
- source module;
- return context.

## M3. Dynamic validation

Before final use/send:

- active?
- customer-visible?
- shareable?
- media available?
- stock/availability changed?
- price changed?
- source stale?
- WhatsApp capability valid?

---

# N. WhatsApp Sharing

## N1. Shareable entities

Allow sharing:

- entire catalogue link where supported;
- collection;
- filtered selection;
- individual item/design;
- multiple items/designs;
- Saved Selection.

## N2. Single-contact flow

`Catalogue/Inbox → Catalogue Picker → Select → Preview → Validate → Open/Use Inbox → Send`

Inbox remains the single-customer conversation surface.

## N3. Multiple recipients

Do not turn Inbox into a bulk sender.

If recipient mode is:

- single contact/conversation → Inbox;
- multiple contacts/segment → Campaigns.

Catalogue passes item selection and content context to Campaigns.

## N4. WhatsApp capability fallback

Because supported rich formats can vary, use capability-aware fallbacks:

1. supported native/rich product representation;
2. catalogue/collection link;
3. product-specific link;
4. media + formatted text;
5. plain formatted message.

Never show unsupported interactive controls as guaranteed.

---

# O. Templates Integration

Templates owns template authoring.

Catalogue & Orders exposes a **Catalogue Content Slot** contract.

Template example:

`Hi {{customer_name}}, here are selected designs from {{collection_name}}.`

`[CATALOGUE_CONTENT_SLOT]`

The template stores the slot definition, not duplicated product data.

At send/use time, the calling module supplies:

- catalogue ID;
- selection strategy;
- item IDs or dynamic filter;
- customer/context variables.

---

# P. Campaigns Integration

Campaigns may use:

- a fixed set of catalogue items;
- a collection;
- a saved filtered selection;
- a dynamic catalogue rule where supported.

Before send, Campaigns revalidates:

- item status;
- visibility;
- availability;
- media;
- price mode;
- capability.

Campaign analytics link back to item/collection and customer conversion events where data exists.

---

# Q. Journeys / Automation Integration

Catalogue & Orders emits deterministic commerce events such as:

- Catalogue Published;
- Item Added;
- Item Back in Stock;
- Item Out of Stock;
- Selection Created;
- Selection Shared;
- Selection Confirmed;
- Cart Abandoned;
- Order Request Created;
- External Order Created;
- Payment Pending;
- Payment Received;
- Order Dispatched;
- Delivery Failed;
- Delivered;
- Return Requested.

Automation owns:

- timing;
- conditions;
- frequency;
- consent;
- retry;
- human handover;
- abandoned-cart recovery;
- post-purchase follow-up.

Catalogue & Orders only supplies entities/events and deep links.

---

# R. Inbox Integration

Inbox must allow:

- Open Catalogue Picker;
- Share selected items;
- Create/modify Saved Selection;
- Create Order Request;
- Open linked order;
- Record return/exception;
- open customer commerce history.

Context passed:

- contact ID;
- conversation ID;
- owner;
- branch;
- active WhatsApp number;
- catalogue/selection/order IDs;
- return URL.

---

# S. Contacts Integration

Customer 360 → Commerce should show:

- product interests;
- recent shared items;
- saved selections;
- carts where applicable;
- order requests;
- orders;
- returns/exceptions;
- purchase-derived segments.

Contacts remains the canonical customer/merge/dedupe owner.

---

# T. Calling Integration

From commerce exceptions or order detail:

- call customer;
- create follow-up;
- open Calling with customer/order context;
- return to source record after disposition.

No duplicate calling workflow inside Catalogue & Orders.

---

# U. Team & Access Integration

Permissions include:

- view catalogue;
- create catalogue;
- import;
- edit CRM-owned fields;
- edit inventory;
- see price;
- see weight;
- share catalogue;
- create selection;
- create order request;
- approve discount;
- request cancellation;
- request refund;
- manage integrations;
- view sync/audit.

Complex role configuration remains in Team & Access.

---

# V. AI Assistance Integration

Phase 2 AI can recommend items using permitted:

- hierarchy;
- attributes;
- interests;
- purchase history;
- conversation need;
- weight/price preferences;
- current availability.

AI returns candidate item IDs + short rationale.

AI never bypasses:

- visibility;
- inventory;
- price permission;
- branch permission;
- consent;
- catalogue rules.

---

# W. Reports Integration

Full analytics/export belongs in Reports.

Potential commerce dimensions:

- catalogue;
- collection;
- item/design;
- branch;
- salesperson;
- source;
- campaign;
- selection;
- order request;
- order;
- revenue where trusted;
- stock availability;
- conversion.

Catalogue & Orders may show small operational counts, not duplicate the analytics application.

---

# X. Connector Architecture

## X1. Generic connector capability model

Each connector advertises supported capabilities.

Suggested capability object:

- products.read;
- products.write;
- inventory.read;
- inventory.write;
- pricing.read;
- pricing.write;
- customers.read;
- customers.write;
- orders.read;
- orders.create;
- orders.update;
- orders.cancel;
- payments.read;
- paymentLinks.create;
- fulfilment.read;
- fulfilment.update;
- returns.read;
- returns.create;
- refunds.read;
- refunds.initiate;
- media.read;
- webhooks;
- polling;
- fileImport.

The UI adapts to capabilities.

Example:

If `orders.update = false`, show `Open in source` rather than an editable CRM order form.

## X2. Connector classes

Prototype connector types:

- ERP;
- Accounting/Stock;
- Shopify;
- WooCommerce;
- Custom API;
- File Import;
- Manual/CRM.

## X3. Connector state

- Connected;
- Partial;
- Disconnected;
- Authentication Failed;
- Mapping Required;
- Stale;
- Syncing;
- Retry Queued;
- Permanent Error.

---

# Y. Orders: Revised Role of the CRM

## Y1. Order Request

For B2B or external-ERP businesses, the CRM primarily creates an `Order Request`.

Fields:

- customer;
- selection;
- requested items;
- quantity/weight;
- commercial notes;
- branch;
- salesperson;
- confirmation status;
- source;
- target connector;
- external order ID when created;
- sync status.

## Y2. Order list

Order list can contain:

- CRM order request;
- externally created order;
- synchronized order.

Make source/status explicit.

## Y3. Order Detail

Show:

- source badge;
- customer;
- owner;
- items/snapshot;
- requested vs confirmed quantity/weight;
- commercial summary;
- payment status;
- fulfilment status;
- return/refund status;
- messages;
- automation events;
- audit/sync;
- `Open in source` where appropriate.

## Y4. Editing

If CRM owns the order/request:

- allow permitted edits.

If ERP/ecommerce owns the order:

- default read-only;
- allow connector-supported actions only;
- otherwise `Open in source`.

---

# Z. B2C Cart and Checkout

B2C carts are supported where the catalogue is checkout-capable.

Flow:

`Catalogue Picker → Cart → Address/Fulfilment → Checkout`

Checkout result may be:

- CRM-managed prototype checkout;
- Shopify checkout;
- WooCommerce checkout;
- website checkout;
- Price on Request / Enquiry fallback.

No connector capability = do not pretend an external checkout exists.

---

# AA. Payments

Catalogue & Orders may:

- request payment if a connected payment capability exists;
- show payment link state;
- show provider-confirmed payment state;
- resend valid request;
- show failed/expired/pending;
- show partial payment;
- show refund state.

Do not make manual CRM status appear provider-confirmed.

Payment gateway setup remains Settings.

---

# AB. Fulfilment, Cancellation, Returns and Refunds

## AB1. Fulfilment

Default behaviour for ERP/ecommerce-connected businesses:

- show synchronized status;
- show tracking;
- show exception;
- notify customer;
- open source if operational change is required.

CRM-owned packing/dispatch actions should only appear where capability/source configuration permits.

## AB2. Cancellation

Use:

- `Request cancellation` when external source owns order;
- direct `Cancel` only where CRM/connector has authority.

## AB3. Returns

CRM can record a customer return/replacement request even if ERP owns final processing.

## AB4. Refund

Default:

- request/track refund;
- initiate only if connector permits;
- distinguish provider refund vs manually recorded/external refund.

---

# AC. Commerce Overview

Overview should focus on actionability:

- disconnected/stale catalogue source;
- failed import;
- items missing media;
- out-of-stock / unavailable items;
- selections needing follow-up;
- order requests awaiting sync;
- payment exceptions;
- delivery exceptions;
- return/refund cases;
- recent activity.

Avoid duplicating full Reports dashboards.

---

# AD. Revised Module Navigation

Recommended module tabs:

1. Overview
2. Catalogues
3. Inventory
4. Selections / Carts
5. Orders
6. Returns & Exceptions

Role/business mode may hide irrelevant tabs.

Example:

- B2B-only tenant can label `Selections / Carts` as `Selections`.
- B2C tenant can label it `Carts`.
- Hybrid tenant can show `Selections & Carts`.

The underlying route namespace remains stable.

---

# AE. Revised Screen Inventory

## AE1. Core operational screens

| ID | Screen / interaction | Core purpose |
|---|---|---|
| ECO-S01 | Commerce Overview | Operational action centre |
| ECO-S02 | Catalogue List | View/create/connect/import catalogues |
| ECO-S03 | Catalogue Explorer | Navigate configurable hierarchy |
| ECO-S04 | Catalogue Item / Design Detail | Customer-facing + source/inventory/media detail |
| ECO-S05 | Create/Edit Catalogue | Catalogue metadata and source mode |
| ECO-S06 | Hierarchy & Attribute Setup | Configure levels, fields and units |
| ECO-S07 | Catalogue Import — Upload | File/template/source upload |
| ECO-S08 | Catalogue Import — Mapping | Hierarchy/item/inventory mapping |
| ECO-S09 | Catalogue Import — Validate | Errors/warnings/conflicts |
| ECO-S10 | Catalogue Import — Results | Full/partial outcome |
| ECO-S11 | Media Manager | Add/manage item images/videos |
| ECO-S12 | Bulk Media Match | Match bulk files to item IDs |
| ECO-S13 | Inventory & Availability | Branch/item inventory view |
| ECO-S14 | Inventory Update | CRM/file inventory update |
| ECO-S15 | Saved Selections / Carts List | Manage B2B selections and B2C carts |
| ECO-S16 | Selection / Cart Builder | Customer-specific item shortlist/cart |
| ECO-S17 | Catalogue Picker | Reusable cross-module selector |
| ECO-S18 | Share Preview / Composer | Validate and route sharing |
| ECO-S19 | Order Requests & Orders | Combined operational list |
| ECO-S20 | Order Detail | Synced commerce 360 |
| ECO-S21 | Create Order Request | B2B/connector-aware request |
| ECO-S22 | Payment / Commercial Status | Payment request/status drawer/modal |
| ECO-S23 | Delivery / Fulfilment Exception | Exception action/handoff |
| ECO-S24 | Returns & Exceptions List | Customer service queue |
| ECO-S25 | Return / Replacement Detail | Capture/track resolution |
| ECO-S26 | Sync & Audit History | Source events, retries, audit |
| ECO-S27 | Approval / Controlled Action | Discount/cancel/refund/override request |

## AE2. Settings-owned configuration

| ID | Destination |
|---|---|
| ECO-C01 | Commerce Setup Hub |
| ECO-C02 | Connector Setup |
| ECO-C03 | Source Mapping & Field Ownership |
| ECO-C04 | Catalogue Schema / Units / Policies |
| ECO-C05 | Order / Payment / Fulfilment Lifecycle Rules |

## AE3. Phase 2 / owning-module destinations

| ID | Destination |
|---|---|
| ECO-P01 | Abandoned Cart / Selection Follow-up → Automation |
| ECO-P02 | Product Recommendations → AI Assistance |
| ECO-P03 | Commerce Analytics → Reports |

---

# AF. Revised End-to-End Flow Matrix

| Flow | Goal |
|---|---|
| ECO-F01 | Connect external catalogue source |
| ECO-F02 | Create CRM-managed catalogue |
| ECO-F03 | Upload spreadsheet catalogue |
| ECO-F04 | Map flexible hierarchy |
| ECO-F05 | Map attributes and units |
| ECO-F06 | Validate/import and resolve partial failures |
| ECO-F07 | Enrich imported catalogue with media |
| ECO-F08 | Bulk-match images/videos |
| ECO-F09 | Update/sync inventory in pcs/gm/custom units |
| ECO-F10 | Browse/filter hierarchy and items |
| ECO-F11 | Share item/collection to one customer through Inbox |
| ECO-F12 | Share selection to multiple recipients through Campaigns |
| ECO-F13 | Use catalogue content slot in Templates |
| ECO-F14 | Use catalogue items/rules in Automation |
| ECO-F15 | Create/revise Saved Selection |
| ECO-F16 | Convert B2B selection to Order Request |
| ECO-F17 | Build B2C cart and hand off to checkout |
| ECO-F18 | Synchronize external order into CRM |
| ECO-F19 | Request/track payment where supported |
| ECO-F20 | Track fulfilment and resolve delivery exception |
| ECO-F21 | Request cancellation/return/refund |
| ECO-F22 | Resolve source/sync conflict |
| ECO-F23 | View customer commerce history and return to source context |
| ECO-F24 | Analyse commerce in Reports |

---

# AG. Cross-Module Navigation

| Source | Action | Destination | Context passed |
|---|---|---|---|
| Catalogue Item | Share | Inbox | contact, item IDs, media/share payload, return URL |
| Catalogue / Selection | Share to many | Campaigns | catalogue, item IDs/filter, audience handoff, source |
| Template | Add catalogue slot | Catalogue Picker | slot configuration, allowed content type |
| Campaign | Choose products | Catalogue Picker | campaign ID, audience context, return URL |
| Automation | Choose catalogue content | Catalogue Picker | flow/node IDs, selection/filter rule |
| Inbox | Open catalogue | Catalogue Picker | contact, conversation, WA number |
| Inbox | Save shortlist | Saved Selection | contact, conversation, selected item IDs |
| Customer 360 | Commerce | Catalogue/Selections/Orders | contact ID |
| Selection | Create order request | Orders | selection/customer/source/branch |
| Order/Exception | Call | Calling | contact, order/exception, return URL |
| Order/Selection | Assign | Team & Access / quick assign | entity, owner, branch |
| Sync error | Resolve | Settings Commerce | connector, event, catalogue/entity |
| Recommendation | Use products | AI → Catalogue Picker | candidate item IDs |
| Commerce list/detail | Analyse | Reports | entity/filter/date/branch |
| Order/Return | Message | Inbox | contact, entity, suggested context |

Context preservation:

- tenant;
- branch;
- WhatsApp number;
- contact;
- conversation;
- catalogue/item/selection/order/return IDs;
- active filters;
- source route;
- permitted return route.

---

# AH. System and Edge States

## AH1. Shared

- Loading;
- Empty;
- No results;
- Validation error;
- Success;
- Processing;
- Permission denied;
- Stale source;
- Integration error;
- Conflict;
- Partial success;
- Destructive confirmation.

## AH2. Catalogue-specific

- no catalogues;
- source disconnected;
- source read-only;
- hierarchy not configured;
- invalid hierarchy mapping;
- duplicate item code;
- ambiguous item match;
- item missing media;
- broken media;
- hidden item;
- out of stock;
- price on request;
- stale inventory;
- item unavailable in branch;
- source-field conflict;
- concurrent edit.

## AH3. Import

- unsupported file;
- corrupt file;
- oversize;
- mapping incomplete;
- duplicate rows;
- invalid unit;
- invalid weight/quantity;
- protected source field;
- full success;
- partial success;
- total failure;
- retry failed rows.

## AH4. Media

- unmatched files;
- multiple item matches;
- duplicate media;
- failed video/image;
- invalid URL;
- processing;
- partial match.

## AH5. Selection/Cart

- empty;
- saved;
- shared;
- customer reviewing;
- revised;
- confirmed;
- converted;
- abandoned;
- stale price;
- changed inventory;
- price on request;
- pending approval.

## AH6. Order

- request draft;
- pending customer confirmation;
- pending sync;
- external order created;
- reconciliation required;
- locked;
- cancelled;
- delivered;
- returned;
- duplicate external event.

## AH7. Payment/Fulfilment/Returns

Retain:

- payment pending/failed/expired/success/partial/refunded;
- fulfilment delayed/failed/RTO/delivered conflict;
- return ineligible/pending/rejected/received mismatch/replacement unavailable;
- refund no balance/pending/unsupported/processing/success/failure/manual.

---

# AI. Roles and Permissions

Use capability-based permissions.

Recommended capabilities:

- catalogue.view;
- catalogue.create;
- catalogue.configureSchema;
- catalogue.import;
- catalogue.editCrmFields;
- catalogue.editSourceFields;
- catalogue.manageMedia;
- inventory.view;
- inventory.adjust;
- price.view;
- weight.view;
- catalogue.share;
- selection.create;
- selection.assign;
- orderRequest.create;
- order.view;
- order.requestCancel;
- payment.request;
- refund.request;
- approval.approve;
- integration.manage;
- audit.view;
- export.use.

Direct URL outside permitted scope must not leak data.

---

# AJ. Multi-Tenant / Branch / Number Behaviour

- catalogue is tenant-owned;
- catalogue may map to brands/branches;
- hierarchy can be catalogue-specific;
- attributes can be catalogue-specific;
- item availability can be branch/location-specific;
- prices may be branch-specific;
- saved selection preserves branch and salesperson;
- order preserves source/legal entity;
- WhatsApp sharing uses originating/selected number;
- number change revalidates permissions/capability;
- cross-branch actions require revalidation;
- customer remains tenant-level with branch visibility policy.

---

# AK. Prototype Data Requirements

Create deterministic fixtures demonstrating:

- 2+ catalogues;
- 2+ different hierarchy schemas;
- jewellery hierarchy;
- non-jewellery hierarchy;
- imported catalogue;
- integrated catalogue;
- CRM-managed catalogue;
- hybrid field ownership;
- pieces-only inventory;
- grams-only measurement;
- pieces + grams;
- fixed price;
- offer price;
- price on request;
- dynamic/external price;
- missing media;
- bulk media matches/unmatched;
- source stale;
- import partial success;
- multiple branches;
- saved selection;
- B2B order request;
- B2C cart;
- external order;
- payment exception;
- delivery exception;
- return/refund;
- restricted role.

---

# AL. Recommended Prototype Build Order

1. Shared CRM shell integration and route adapter.
2. Catalogue domain model + configurable hierarchy/attributes/units.
3. Catalogue List + Explorer + Item Detail.
4. Upload/import/mapping/validation/result.
5. Media Manager + Bulk Media Match.
6. Inventory/availability.
7. Reusable Catalogue Picker + share preview.
8. Inbox/Campaigns/Templates/Automation handoffs.
9. Saved Selections / Cart Builder.
10. B2B Order Request + synchronized Order Detail.
11. B2C checkout handoff.
12. Payment/fulfilment/return exception surfaces.
13. Connector/source ownership configuration.
14. Permissions, edge states and multi-branch states.
15. Capture manifest and integrated browser verification.

---

# AM. Prototype Acceptance Criteria

The prototype is complete only when:

- flexible hierarchy is visibly configurable;
- at least two different hierarchy schemas work;
- upload mapping supports hierarchy + attributes + inventory;
- inventory shows configurable units including pcs and gm;
- media can be appended after import;
- bulk media matching is demonstrable;
- integrated/uploaded/CRM-managed source modes are demonstrable;
- field-level source ownership is demonstrable;
- Catalogue Picker is reusable;
- single-contact share routes to Inbox;
- multi-contact share routes to Campaigns;
- Templates can reference a catalogue content slot;
- Automation can reference catalogue entities/events;
- Saved Selection is demonstrable;
- B2B Selection → Order Request works;
- B2C cart/checkout handoff works where configured;
- external order read/sync state is clear;
- order/payment/fulfilment actions adapt to connector capability;
- no ERP/accounting duplication is presented as core;
- permissions and branch scope work;
- all required edge states are deterministic;
- cross-module return context works;
- `npm run build` passes;
- major routes are browser-smoke-tested;
- source coverage and capture manifest exist.

---

# AN. Explicitly Excluded / Relocated

The revised module intentionally does **not** build these as universal CRM-owned functions:

1. Full accounting / GST / ledger.
2. Inventory valuation and costing.
3. Manufacturing, job work, procurement or warehouse management.
4. Mandatory Shopify or WooCommerce dependency.
5. Hard-coded jewellery-only hierarchy.
6. Hard-coded `Product → Variant` hierarchy.
7. Native packing/dispatch as the default system of record.
8. Universal in-CRM order editing for ERP-owned orders.
9. Universal refund execution.
10. Universal payment settlement truth.
11. Multi-recipient sending from Inbox.
12. Duplicate catalogue selection implementations inside Inbox/Campaigns/Templates/Automation.
13. Full analytics inside Catalogue & Orders.
14. Full workflow builder inside Catalogue & Orders.
15. Full AI recommendation configuration inside Catalogue & Orders.
16. Full role/permission administration inside Catalogue & Orders.
17. Unsupported WhatsApp catalogue features presented as guaranteed.

These are either external-source owned, connector-dependent, handled by another CRM module, or retained as a status/handoff in Catalogue & Orders.

---

# AO. Added / Strengthened Requirements

The revised requirement adds or materially strengthens:

1. Flexible per-business catalogue hierarchy.
2. Hierarchy builder and hierarchy-aware import mapping.
3. Configurable attribute schema.
4. Jewellery attribute presets without hard-coding jewellery globally.
5. Pieces/grams/custom-unit inventory.
6. Primary + secondary inventory measure.
7. Integrated / uploaded / CRM-managed catalogue modes.
8. Field-level source ownership.
9. CRM enrichment layer over ERP data.
10. Media Manager.
11. Bulk image/video matching.
12. Media URL import.
13. Reusable Catalogue Picker.
14. Saved Selections as a B2B first-class object.
15. B2B Selection → Order Request.
16. B2C Cart → external checkout.
17. Single-contact Inbox share vs multi-contact Campaign handoff.
18. Template Catalogue Content Slot.
19. Automation catalogue events.
20. Connector capability model.
21. Source-aware UI (`Edit`, `Request`, `Open in source`).
22. Share-time availability/media/capability revalidation.
23. Share/audit snapshot context.
24. Multi-hierarchy deterministic prototype fixtures.
25. Stronger fit with Contacts, Calling, Team & Access, AI and Reports.

---

# AP. Original Requirement Reconciliation Summary

## Retained

- common CRM shell;
- Catalogue & Orders global navigation;
- catalogue/product browse;
- bulk import;
- collections;
- WhatsApp sharing;
- carts/selections;
- order list/detail;
- payment states;
- fulfilment exceptions;
- cancellation/return/refund states;
- sync/audit;
- cross-module navigation;
- roles/permissions;
- multi-tenant/branch/number behaviour;
- edge states;
- Settings ownership of integrations/policies;
- Automation ownership of workflows;
- Reports ownership of full analytics;
- AI ownership of recommendation configuration.

## Modified

- `Products` becomes broader `Catalogues + Items/Designs`.
- fixed product/variant model becomes configurable hierarchy + attributes.
- Cart becomes `Selection / Cart` based on business mode.
- Manual Order becomes primarily `Order Request` for B2B/external-ERP tenants.
- Edit Order becomes source/capability-aware.
- Pack/Dispatch becomes source/capability-aware rather than universally CRM-owned.
- Cancel becomes `Cancel` or `Request cancellation` depending authority.
- Refund becomes initiate/request/track depending connector.
- Inventory becomes explicit with pcs/gm/custom units and source mode.
- import becomes hierarchy-aware and inventory-aware.
- sharing becomes reusable across Inbox/Campaigns/Templates/Automation.

## Removed as universal core

No source capability is silently lost, but the CRM no longer pretends to universally own:

- accounting;
- ERP stock valuation;
- packing/warehouse;
- final settlement;
- final refund;
- full external order editing.

Those remain visible through synchronized state, connector actions or owning-system handoff.

---

# AQ. Final Product Statement

**Catalogue & Orders connects the business's existing ERP, ecommerce store or uploaded catalogue to WhatsApp. It lets teams create and enrich flexible catalogues, manage availability in business-specific units, share products across conversations and campaigns, create customer selections or carts, convert them into order requests/orders, and keep customers updated throughout the commercial lifecycle—without forcing the CRM to replace the company's ERP, accounting or ecommerce systems.**
