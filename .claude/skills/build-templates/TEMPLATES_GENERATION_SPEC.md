# Templates Module — Normalized Generation Specification

## Product context

Templates is one operational module inside the persistent multi-module WhatsApp CRM shell.

Primary purpose:
- find approved communication quickly;
- create Meta-compliant templates without requiring technical WhatsApp knowledge;
- understand template lifecycle;
- reuse approved templates across Campaigns, Inbox and Journeys;
- prevent unauthorized/incorrect templates from becoming official customer communication.

The UI should translate platform concepts into a simpler guided authoring experience.

## Product principle

Operational architecture:

**Repository → Template Detail → Create/Modify → Validate → Approval → Meta Status → Reuse**

The Template Composer is the central design surface.

Do not create separate pages for Header, Body, Variables, Footer or Buttons.

## Core vs deferred scope

### Core
- Repository/search/filter/sort/list-grid
- lifecycle/status views
- detail
- create from scratch
- clone
- ready-made library
- drafts
- identity/category/language/format
- header/body/footer
- variables/sample values
- standard buttons
- live preview
- validation
- Meta submission simulation
- Meta status sync simulation
- rejection/resubmit
- roles/permissions
- optional internal approval
- archive/delete/restore behavior
- language versions
- advanced-format gating

### Deferred Phase 2/3
- AI template assistant (`TPL-S16`)
- similar-template warning (`TPL-S17`)
- version history (`TPL-S18`)
- version comparison (`TPL-S19`)
- template analytics (`TPL-S20`)
- template comparison (`TPL-S21`)
- bulk import (`TPL-S22`)
- organisation manager (`TPL-S23`)

These may appear as future/deferred entry points only if useful.

## Canonical core inventory

| ID | Surface | Type | Purpose |
|---|---|---|---|
| TPL-S01 | Templates Repository | Page | Find/manage templates |
| TPL-S02 | Template Detail | Page | Complete template source of truth |
| TPL-S03 | Create Template | Modal | Choose start method |
| TPL-S04 | Template Basics | Wizard step | Identity/use case/category/language/format |
| TPL-S05A | Standard Composer | Wizard state | Standard authoring |
| TPL-S05B | Carousel Composer | Wizard state | Carousel cards |
| TPL-S05C | Catalogue/Product Composer | Wizard state | Commerce asset reference |
| TPL-S05D | Authentication Composer | Wizard state | OTP/auth guided UI |
| TPL-S05E | Offer/Coupon Composer | Wizard state | Limited-time offer/coupon |
| TPL-S05F | Flow Composer | Wizard state | Select existing Flow |
| TPL-S05G | Payment Composer | Wizard state | Payment/checkout gated UI |
| TPL-S06 | Preview & Validation | Wizard step | Preview + validation |
| TPL-S07 | Review & Submit | Wizard step | Internal approval or Meta submission |
| TPL-S08 | Submission Outcome | Modal/system state | Success/failure |
| TPL-S09 | Rejection & Resolution | Drawer | Understand/fix/appeal |
| TPL-S10 | Ready-Made Library | Page | Browse reusable starting points |
| TPL-S11 | Library Template Preview | Drawer | Inspect library template |
| TPL-S12 | Language Versions | Detail tab/page | Manage language family |
| TPL-S13 | Internal Approval Queue | Page | Review queue |
| TPL-S14 | Internal Template Review | Drawer/page | Approve/request changes/reject |
| TPL-S15 | Bulk Actions | Toolbar/modal | Multi-template operations |

## Repository — TPL-S01

Header:
- Templates title
- conditional WhatsApp Account selector
- Create Template CTA

Lifecycle filters:
- All
- Active
- Draft
- Pending
- Approved
- Rejected
- More → Disabled / In Appeal / Archived / Deleted

Lifecycle items are repository filters, not separate page implementations.

Search:
- template name
- message text / keyword

Filters:
- Meta category
- business use case
- language
- status
- creator
- created/updated date
- folder/tag
- format
- WhatsApp account

Display:
- List / Grid

List:
- template name
- preview snippet
- category
- use case
- language
- format
- status
- creator
- updated
- actions

State/permission-dependent actions:
- Open
- Clone
- Edit where allowed
- Add language
- Favourite
- Archive
- Delete
- Sync
- Use in Campaign
- View performance [deferred]

## Template Detail — TPL-S02

Header:
- name
- language
- Meta category
- format
- Meta status
- CRM state
- creator
- last updated
- Meta template ID
- WABA/account

Status banner examples:
- Approved → usable
- Pending → under review
- Rejected → action required
- Disabled → not currently usable

Layout:
- main metadata/content
- WhatsApp-style preview

Tabs:
- Overview
- Language Versions
- History [deferred]
- Performance [deferred]

Dynamic primary CTA:
- Draft → Continue Editing
- Approved → Use Template
- Rejected → Fix & Resubmit
- Pending → no destructive edit
- Archived → Restore

Secondary:
- Clone
- Add language
- Archive
- Delete
- Sync
- Use in Campaign
- Add to Journey

## Create start method — TPL-S03

Options:
- Create from Scratch → empty Basics
- Clone Existing → searchable selector → prefilled Basics
- Ready-Made Template → Library
- Generate with AI → Phase 2/deferred

Cancel returns to source without changes.

## Template Basics — TPL-S04

Fields:
- business goal/use case
- recommended Meta category
- template name
- language/locale
- template format
- target WABA when required

Internal use cases can include:
Promotion, Product Launch, Follow-up, Order Confirmation, Dispatch Update, Payment Reminder, Appointment Reminder, Support Update, OTP, Other.

Business use case is internal CRM classification and remains distinct from Meta category.

Meta category:
- Marketing
- Utility
- Authentication

System can recommend a category and explain why. Authorized user may confirm/change where allowed.

Template name:
- naming guidance
- inline syntax validation
- exact-name uniqueness validation

Language:
- valid Meta-supported locale
- Hinglish may be an internal writing style, not Meta locale

Format availability is capability-driven.

Primary: Continue.
Secondary: Save Draft, Cancel.

## Shared Template Composer — TPL-S05

Use one common shell:

**Basics → Compose → Preview & Validate → Review & Submit**

Desktop:
- structured editor left
- live WhatsApp preview right
- persistent stepper
- Save Draft available at meaningful stages

### Standard — S05A

Header:
- none
- text
- image
- video
- document
- variables/sample where supported

Body:
- editor
- supported formatting
- variable insertion
- character count
- variable count

Variable panel:
- identifier
- internal description
- required sample value

Footer:
- optional text
- counter/warnings

Buttons:
- valid types only
- potential: Quick Reply, Website, Dynamic Website, Call Phone, Coupon, Product, Flow, Payment
- validate count/order/combinations/format compatibility immediately

### Carousel — S05B
- card manager
- thumbnails
- add
- duplicate
- delete
- reorder
- per-card media/content/buttons
- carousel preview
- per-card + template validation

### Catalogue/Product — S05C
- Select Products
- hand off to Catalogue/Product selector
- return selected asset to draft
- disconnected catalogue state
- Configure Catalogue CTA
- preserve/resume draft

### Authentication — S05D
- special guided UI
- explain OTP/auth use case
- supported auth configuration only
- no unrestricted marketing controls

### Offer/Coupon — S05E
- offer content
- coupon code/sample
- expiry
- supporting CTA
- offer-aware preview

### Flow — S05F
- select existing Flow
- view Flow
- Manage/Create Flow → owning Flow manager
- return Flow ID/reference
- no embedded Flow builder

### Payment/Checkout — S05G
- expose only if capability resolver says available
- unavailable state explains dependency
- View Commerce Settings CTA
- no payment configuration inside Templates

## Preview & Validation — TPL-S06

Preview applicable:
- header
- media
- body
- substituted sample values
- footer
- buttons
- carousel
- catalogue action
- Flow
- payment action

Validation groups:
- Blocking Errors
- Warnings

Validate:
- required information
- naming
- body content
- variables
- sample values
- limits
- media
- button limits/combinations
- URL
- phone
- coupon
- category/format compatibility

Clicking an error returns/focuses the affected composer field.

## Review & Submit — TPL-S07

Show:
- name
- WABA/account
- use case
- Meta category
- language
- format
- components
- validation status
- creator
- full preview

Branch:
- internal approval OFF → Submit to Meta
- internal approval ON + creator lacks approval → Send for Approval
- approver → Approve & Submit to Meta

Before simulated Meta submission warn that editing may be restricted while pending.

## Submission Outcome — TPL-S08

Use result modal/system state, not permanent page.

Success:
- submitted successfully
- Pending
- timestamp
- mock Meta reference
- View Template / Back to Templates

Failure:
- plain-language reason
- expandable technical details
- Retry / Edit Template
- never discard draft

## Rejection & Resolution — TPL-S09

Show:
- Meta rejection reason
- plain-language explanation
- affected content where identifiable
- recommended correction
- submission history

Actions:
- Fix Template
- Clone & Fix
- Appeal only when supported
- Archive

Appeal → In Appeal.

## Ready-Made Library — TPL-S10/S11

Categories:
- Marketing
- Sales
- Service
- Support
- Orders / Payments

Search by need/scenario/keyword.

Card:
- title
- short preview
- use case
- category
- languages
- format
- source badge

Source identification:
- CRM Ready-Made
- Meta-provided where exposed

Preview:
- full preview
- suggested category
- use case
- editable components
- languages
- variables
- buttons
- Use This Template → Basics prefilled

Library items are starting points, not automatically approved tenant templates.

## Language Versions — TPL-S12

Group related language versions under a conceptual template family.

Example:
- English — Approved
- Hindi — Approved
- Marathi — Draft
- Gujarati — Create

Add Language:
- choose target locale
- optionally copy structure/variables/buttons
- translate/customize text independently
- independent Meta status/ID per language

Hinglish is an internal writing style, not Meta locale.

## Internal Approval — TPL-S13/S14

Only display when internal approval enabled.

Queue:
- Awaiting Review
- Changes Requested
- Approved Internally
- Submitted to Meta

Review:
- final preview
- author
- category
- use case
- language
- validation
- revision details
- comments where enabled

Actions:
- Approve & Submit
- Approve
- Request Changes
- Reject Internally

Request Changes requires reason and re-enables editing for creator.

Recommended default:
- OFF for small teams
- configurable ON for restricted creators/larger organizations

## Bulk actions — TPL-S15

From repository selection.

Supported based on state/permission:
- Archive
- Delete
- Restore
- Add tag/folder
- Favourite
- Sync
- Export if required

Destructive actions require confirmation.

Partial result communicates success/failure counts and supports error review.

Bulk Import is deferred Phase 2.

## System/edge states

Required:
- repository loading skeleton
- first-time empty
- search empty
- draft
- pending Meta
- rejected
- in appeal
- disabled/paused platform state
- archived
- deleted permission state
- WhatsApp integration disconnected
- Meta sync failure with cached data retained
- partial bulk success
- permission denied
- media upload processing
- autosave failure
- unsupported format/capability

## Permissions

Recommended configurable behavior:
- approved-template visibility broad
- draft visibility scoped
- create/edit conditional
- Meta submission restricted
- internal approval restricted
- archive/delete restricted
- permission administration outside Templates

Hide actions users should never perform.
Disable actions where educational value/requestability matters.
Protected deep links show permission state.

## Multi-tenant / WABA

- template data is tenant-isolated
- templates are WABA-level Meta assets
- one WABA → no selector
- multiple WABAs → account selector
- creation resolves target WABA
- phone number is send-time context, not duplicate repository
- branch/team restrictions are internal CRM visibility policy
- creator metadata does not imply exclusive ownership
- language versions can have independent Meta IDs/statuses while grouped as family

## Product defaults

1. Active is derived, not stored Meta status.
2. Internal approval configurable; default OFF for small teams.
3. Meta identity WABA-level; CRM visibility can be team/branch scoped.
4. Archive routine; CRM delete soft; Meta irreversible delete separate/high-risk.
5. Editing approved communication preserves currently usable approved version.
6. Revision history is separate from language versions and A/B variants.
7. Templates owns A/B variants; Campaigns runs experiments; Reports evaluates.
8. Hinglish = writing style, not Meta locale.
9. Built-in use-case taxonomy works without mandatory configuration.
10. Library source explicit.
11. Advanced formats use capability resolver.
12. Operational users assign existing tags/folders; admins manage taxonomy elsewhere.
13. Exact name conflict is core blocking validation; content similarity warning deferred.
14. Template detail analytics deferred/aggregated; full attribution belongs Campaigns/Reports.
15. Approval/status notifications may surface through CRM notification center; channel configuration is outside Templates.

## Core flow coverage

Represent:
- find/search/filter
- view
- create from scratch
- save/resume draft
- clone
- ready-made library
- add language
- validate
- submit to Meta
- internal approval
- fix rejection
- appeal where available
- sync statuses
- archive
- restore
- delete
- advanced-format selection
- bulk action
- Use in Campaign
- Add to Journey

Deferred entry points may exist for:
- AI
- similarity warning
- version history/comparison
- analytics
- bulk import

## Cross-module transitions

Templates → Campaigns:
- Use in Campaign
- pass Template ID + language + WABA
- return to template if abandoned

Templates → Journeys:
- Add to Journey
- pass Template ID/version

Campaigns → Shared Template Picker:
- audience/WABA/category context
- return selected Template ID

Journeys → Shared Template Picker:
- node context
- return selection

Inbox → Shared Template Picker:
- contact/WABA/conversation
- return selected template + variables

Composer → Catalogue:
- select product/catalogue
- return asset ID

Composer → Flow:
- select/manage Flow
- return Flow ID

Composer → Commerce Settings:
- configure payment dependency
- return/resume draft

Template Detail → Reports:
- deferred performance drill-down

Templates → Team & Access / Settings:
- permission/configuration handoff without duplication
