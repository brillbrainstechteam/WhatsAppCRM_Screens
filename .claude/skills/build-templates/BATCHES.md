# Templates Module — Autonomous Build Batches

Execute every incomplete batch sequentially.

## Batch 0 — Foundation + domain + route manifest

Goal: prepare Templates without disrupting completed modules.

Work:
- read root `CLAUDE.md`
- inspect routing/module placeholder
- inspect shared AppShell/design system
- inspect any existing template-picker concept from Inbox/Campaigns
- define Templates domain types
- define deterministic mock templates/WABAs/library items
- define capability resolver
- define validation helpers
- define route/state manifest
- establish derived Active view
- update status

Required fixtures:
- approved standard
- draft
- pending
- rejected
- in appeal
- disabled
- archived
- multi-language family
- carousel
- catalogue
- authentication
- offer/coupon
- Flow
- payment-unavailable
- multiple WABAs
- internal approval review item

Exit:
- domain compiles
- route manifest explicit
- no completed-module regression
- status updated

## Batch 1 — Repository + Template Detail

Screens:
- TPL-S01
- TPL-S02

Implement:
- lifecycle repository views
- list/grid
- search/filter/sort
- WABA selector
- status badges/banners
- Overview
- Language tab entry
- role/state variations

Required states:
- loading
- empty
- no results
- approved
- draft
- pending
- rejected
- disabled
- in appeal
- archived
- deleted permission
- disconnected
- sync failure

Behavior:
- Active derived
- row/card actions state/permission aware
- Create → S03
- Open → S02
- rejected → S09
- language → S12
- Use in Campaign/Add to Journey → owning-module route/placeholder
- preserve filters in URL where practical

Exit: repository/detail render, build passes, status updated.

## Batch 2 — Create + Basics + Standard Composer

Screens:
- TPL-S03
- TPL-S04
- TPL-S05A

Implement:
- create method modal
- scratch
- clone
- library handoff
- AI deferred state
- use case
- category recommendation
- naming
- exact-name conflict
- locale
- WABA selection where relevant
- format selection via capability resolver
- integrated standard composer
- Header/Body/Variables/Footer/Buttons
- live preview
- Save Draft
- unsaved-exit confirmation
- autosave failure
- media processing

Exit: scratch/clone/draft-resume paths work deterministically.

## Batch 3 — Advanced Composer Variants

Screens:
- TPL-S05B Carousel
- TPL-S05C Catalogue/Product
- TPL-S05D Authentication
- TPL-S05E Offer/Coupon
- TPL-S05F Flow
- TPL-S05G Payment

All reuse the common composer shell.

Implement:
- carousel card manager/reorder
- catalogue selector placeholder + disconnected dependency
- auth restricted UI
- offer/coupon fields + preview
- Flow selector placeholder + return context
- payment capability state + Commerce Settings CTA
- unsupported format state

Exit: all S05 variants represented without disconnected journeys.

## Batch 4 — Preview + Validation + Review + Submission + Rejection

Screens:
- TPL-S06
- TPL-S07
- TPL-S08
- TPL-S09

Implement:
- full preview
- blocking/warning validation
- click issue → affected composer section
- internal approval OFF
- internal approval required
- approver branch
- submission confirmation
- success
- failure preserving draft
- pending
- rejection explanation
- Fix Template
- Clone & Fix
- conditional Appeal
- Archive
- In Appeal

Exit: core creation lifecycle fully connected.

## Batch 5 — Library + Languages + Approvals + Bulk

Screens:
- TPL-S10
- TPL-S11
- TPL-S12
- TPL-S13
- TPL-S14
- TPL-S15

Implement:
- library search/categories
- source badges
- preview drawer
- Use This Template → prefilled Basics
- language families
- valid locale vs Hinglish style
- add language version
- optional approval queue
- internal review
- request-changes reason
- approve/reject
- bulk actions
- destructive confirmation
- partial success

Exit: remaining core IDs wired.

## Batch 6 — Permissions + multi-WABA + edge states + shared picker

Implement:
- Owner/Admin/Manager/Lead/Agent/restricted variations
- hide vs disable
- deep-link permission denied
- one-WABA vs multi-WABA
- WABA-level identity
- no per-number library duplication
- branch/team metadata without duplication
- disconnected/sync/media/autosave/capability states
- shared Approved Template Picker for Inbox/Campaign/Journey
- return selected template/language/WABA context

Cross-module safety:
Do not redesign Inbox/Campaigns/Journeys. Add minimal shared/placeholder wiring only.

Exit: permissions/consumption contexts deterministic and build passes.

## Batch 7 — Final audit + Figma capture manifest

Use `SOURCE_COVERAGE_AUDIT.md`.

Verify:
- TPL-S01–TPL-S15
- S05A–S05G
- core flows
- modal/drawer outcomes
- wizard Back/Save Draft/Exit
- lifecycle transitions
- multi-WABA
- cross-module destinations
- edge states
- permissions
- Phase 2/3 deferral integrity
- no orphan CTA
- no duplicated specialist workflows

Run:
- typecheck
- build
- lint if available
- representative route rendering/visual verification

Fix every reasonable core FAIL.

Create:
`docs/figma/templates-capture-manifest.md`

Mark status COMPLETE only after audit passes.
