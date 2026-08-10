# Templates Module — Code-First Adapter

## Goal

Represent the Templates specification as a deterministic React prototype inside the existing CRM application.

Use real pages for meaningful navigation and query parameters for overlays/states. Do not create one route per tiny modal/popover.

## Canonical route/state manifest

### Repository — TPL-S01

Base:
`/templates`

Lifecycle:
- `/templates?view=all`
- `/templates?view=active`
- `/templates?view=draft`
- `/templates?view=pending`
- `/templates?view=approved`
- `/templates?view=rejected`
- `/templates?view=disabled`
- `/templates?view=in-appeal`
- `/templates?view=archived`
- `/templates?view=deleted`

Repository states:
- `/templates?state=loading`
- `/templates?state=empty`
- `/templates?q=summer+offer&state=no-results`
- `/templates?state=connection-disconnected`
- `/templates?state=sync-failure`
- `/templates?mode=bulk`
- `/templates?mode=bulk&modal=bulk-action&action=archive`
- `/templates?mode=bulk&result=partial-success`
- `/templates?waba=all`
- `/templates?waba=waba_main`
- `/templates?role=agent`
- `/templates?role=manager`
- `/templates?role=owner`

Create modal:
`/templates?modal=create`

### Template Detail — TPL-S02 / S09 / S12

Base:
`/templates/:templateId`

Examples:
- `/templates/:templateId?tab=overview`
- `/templates/:templateId?tab=languages`
- `/templates/:templateId?drawer=rejection`
- `/templates/:templateId?state=draft`
- `/templates/:templateId?state=pending`
- `/templates/:templateId?state=approved`
- `/templates/:templateId?state=rejected`
- `/templates/:templateId?state=in-appeal`
- `/templates/:templateId?state=disabled`
- `/templates/:templateId?state=archived`
- `/templates/:templateId?state=permission-denied`

Deferred tabs can be visible as future/disabled:
- `tab=history`
- `tab=performance`

### Creation wizard — TPL-S04–S08

Use one route family:
`/templates/new`

Start methods:
- `/templates/new?source=scratch&step=basics`
- `/templates/new?source=clone&cloneFrom=tpl_approved_01&step=basics`
- `/templates/new?source=library&libraryId=lib_payment_reminder&step=basics`
- `/templates/new?source=language&familyId=family_payment_reminder&locale=hi_IN&step=basics`

Compose:
- `/templates/new?step=compose&format=standard`
- `/templates/new?step=compose&format=carousel`
- `/templates/new?step=compose&format=catalogue`
- `/templates/new?step=compose&format=authentication`
- `/templates/new?step=compose&format=offer`
- `/templates/new?step=compose&format=flow`
- `/templates/new?step=compose&format=payment`

Composer states:
- `&state=media-processing`
- `&state=autosave-failure`
- `&state=unsupported-format`
- `&dependency=catalogue-disconnected`
- `&dependency=flow-missing`
- `&dependency=payment-unavailable`

Preview:
- `/templates/new?step=preview&validation=valid`
- `/templates/new?step=preview&validation=errors`
- `/templates/new?step=preview&validation=warnings`

Review:
- `/templates/new?step=review&approval=off`
- `/templates/new?step=review&approval=required`
- `/templates/new?step=review&role=approver`

Submission outcome:
- `/templates/new?step=review&modal=submission-outcome&result=success`
- `/templates/new?step=review&modal=submission-outcome&result=failure`

Unsaved exit:
`/templates/new?step=compose&modal=unsaved-exit`

### Ready-Made Library — TPL-S10/S11

Page:
`/templates/library`

Examples:
- `/templates/library?category=marketing`
- `/templates/library?category=sales`
- `/templates/library?category=service`
- `/templates/library?category=support`
- `/templates/library?category=orders-payments`
- `/templates/library?q=payment+reminder`

Preview:
`/templates/library?drawer=preview&libraryId=lib_payment_reminder`

### Internal approvals — TPL-S13/S14

Page:
`/templates/approvals`

Examples:
- `/templates/approvals?view=awaiting-review`
- `/templates/approvals?view=changes-requested`
- `/templates/approvals?view=approved-internally`
- `/templates/approvals?view=submitted-meta`
- `/templates/approvals?drawer=review&templateId=tpl_review_01`
- `/templates/approvals?state=disabled`
- `/templates/approvals?state=permission-denied`

### Shared Approved Template Picker

Prefer a reusable component in shared/common code.

Deterministic capture host:
- `/templates/picker?source=inbox&waba=waba_main`
- `/templates/picker?source=campaigns&waba=waba_main`
- `/templates/picker?source=journey&waba=waba_main`

This is a prototype host for the picker, not a normal Templates navigation page.

## Component architecture

Follow existing repository conventions. Example only:

```text
src/modules/templates/
├── screens/
│   ├── TemplatesRepositoryScreen
│   ├── TemplateDetailScreen
│   ├── TemplateLibraryScreen
│   ├── TemplateCreationScreen
│   └── TemplateApprovalsScreen
├── components/
│   ├── TemplateStatusBadge
│   ├── TemplateCard
│   ├── TemplateTable
│   ├── TemplateFilters
│   ├── WhatsAppTemplatePreview
│   ├── TemplateStepper
│   ├── TemplateBasicsForm
│   ├── TemplateComposer
│   ├── StandardComposerFields
│   ├── CarouselComposerFields
│   ├── CatalogueComposerFields
│   ├── AuthenticationComposerFields
│   ├── OfferComposerFields
│   ├── FlowComposerFields
│   ├── PaymentComposerFields
│   ├── VariableEditor
│   ├── ButtonEditor
│   ├── ValidationPanel
│   ├── LanguageVersions
│   ├── RejectionDrawer
│   ├── InternalReviewDrawer
│   └── BulkActionToolbar
├── data/
│   └── mockTemplates
├── domain/
│   ├── types
│   ├── capabilityResolver
│   └── validation
└── routes/manifest
```

## Domain model

At minimum:

```ts
type MetaTemplateStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'in_appeal'
  | 'disabled'
  | 'paused'
  | 'unknown';

type CrmTemplateState =
  | 'draft'
  | 'normal'
  | 'archived'
  | 'deleted';

type MetaCategory = 'marketing' | 'utility' | 'authentication';

type TemplateFormat =
  | 'standard'
  | 'carousel'
  | 'catalogue'
  | 'authentication'
  | 'offer'
  | 'flow'
  | 'payment';
```

Model:
- template id
- family id
- WABA id
- name
- internal use case
- Meta category
- locale/language
- writing style if useful
- format
- components
- variables
- sample values
- buttons/actions
- creator/team/branch metadata
- Meta status
- CRM state
- Meta ID/reference
- timestamps
- library source
- capability/dependency flags

`Active` is computed, not stored.

## Capability resolver

Create deterministic frontend resolver.

Input:
- WABA/account
- category
- country
- commerce connected?
- catalogue connected?
- Flow available?
- payment available?
- feature entitlement

Output:
- enabled formats
- disabled formats + reason + owning-module CTA

Do not scatter arbitrary format checks across components.

## Validation architecture

Use deterministic validation helpers.

Core blocking checks:
- required basics
- exact-name conflict
- required body/components
- missing variable sample
- invalid URL/phone
- unsupported button combination
- missing format dependency
- media processing incomplete

Warnings:
- category/content mismatch suggestion
- non-blocking content concern
- optional guidance

Validation issues need stable section/field IDs so clicking an issue can focus the editor area.

## Draft persistence

Simulate draft persistence with deterministic frontend state/local fixture logic matching existing app architecture.

Required:
- Save Draft
- exit and resume
- return to last meaningful step
- preserve data on validation/submission failure

No production backend.

## WABA selector

One mock WABA:
- hide selector.

Multiple mock WABAs:
- show account selector.

Creation:
- target WABA known before simulated Meta submission.

Do not create duplicate repository per phone number.

## Approved template editing

Prototype behavior:
- Approved primary action remains Use Template.
- Edit creates new draft revision/clone.
- Current approved fixture remains usable while replacement is draft/pending.

## Cross-module placeholders

Use existing routes where available.

Pass deterministic context:
- templateId
- familyId
- locale
- waba
- source
- returnTo

Do not build specialist workflows inside Templates.

## Phase 2/3 handling

Do not implement S16–S23 as core.

If visible:
- mark Future/Deferred;
- do not fail core audit because they are absent;
- no dead CTA without explanatory unavailable/deferred state.

## Responsive behavior

Desktop-first around 1440px.

Composer:
- editor left + preview right
- preview can collapse to toggle/drawer on narrower widths

Repository:
- table/list can adapt to cards/stacked layout

Drawers/modals follow shared CRM design system.

No separate mobile app architecture.
