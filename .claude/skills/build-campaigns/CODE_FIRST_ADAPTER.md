# Campaigns Module — Code-First Adapter

## 1. Goal

Implement Campaigns inside the existing React CRM as deterministic pages, wizard states, drawers and modals.

Use pages for meaningful destinations and query parameters for lifecycle/overlay states.

## 2. Canonical routes

### CAM-S01 Campaigns Overview

Base:
`/campaigns`

Status views:
- `/campaigns?view=all`
- `/campaigns?view=draft`
- `/campaigns?view=scheduled`
- `/campaigns?view=live`
- `/campaigns?view=paused`
- `/campaigns?view=completed`
- `/campaigns?view=cancelled`
- `/campaigns?view=archived`

States:
- `/campaigns?state=loading`
- `/campaigns?state=empty`
- `/campaigns?q=diwali&state=no-results`
- `/campaigns?state=error`
- `/campaigns?state=permission-denied`
- `/campaigns?drawer=filters`
- `/campaigns?number=wa_gurgaon`
- `/campaigns?role=owner`
- `/campaigns?role=manager`
- `/campaigns?role=viewer`

### CAM-S02 Campaign Detail

Base:
`/campaigns/:campaignId`

Tabs:
- `?tab=overview`
- `?tab=recipients`
- `?tab=analytics`
- `?tab=spend`
- `?tab=activity`

Lifecycle:
- `?state=draft`
- `?state=scheduled`
- `?state=live`
- `?state=paused`
- `?state=completed`
- `?state=cancelled`
- `?state=interrupted`
- `?state=partial`

Recipient overlays:
- `?tab=recipients&drawer=recipient&recipientId=rec_001`
- `?tab=recipients&modal=export`
- `?tab=recipients&modal=create-segment&result=failed`
- `?tab=recipients&modal=retry-failed`

Scheduled actions:
- `?state=scheduled&drawer=reschedule`
- `?state=scheduled&modal=cancel`

Live:
- `?state=live&modal=pause`
- `?state=paused&modal=resume`

Archive:
- `?modal=archive`

### Campaign builder — CAM-S03–S07

Base:
`/campaigns/new`

Use a persistent `draftId` fixture/query so all states represent one connected draft.

Setup:
`/campaigns/new?draftId=cam_draft_01&step=setup`

Template:
`/campaigns/new?draftId=cam_draft_01&step=template`

Audience:
`/campaigns/new?draftId=cam_draft_01&step=audience`

Personalisation:
`/campaigns/new?draftId=cam_draft_01&step=personalisation`

Review:
- `/campaigns/new?draftId=cam_draft_01&step=review&timing=now`
- `/campaigns/new?draftId=cam_draft_01&step=review&timing=schedule`
- `/campaigns/new?draftId=cam_draft_01&step=review&validation=blocked`
- `/campaigns/new?draftId=cam_draft_01&step=review&validation=warnings`
- `/campaigns/new?draftId=cam_draft_01&step=review&cost=unavailable`

Send modal:
`/campaigns/new?draftId=cam_draft_01&step=review&modal=send`

Schedule modal:
`/campaigns/new?draftId=cam_draft_01&step=review&modal=schedule`

Unsaved exit:
`/campaigns/new?draftId=cam_draft_01&step=audience&modal=unsaved-exit`

Draft resume invalidated dependency:
- `&state=template-invalidated`
- `&state=sender-disconnected`

### Follow-up / duplicate

Follow-up:
`/campaigns/new?source=follow-up&sourceCampaignId=cam_completed_01&result=replied&draftId=cam_followup_01&step=setup`

Duplicate:
`/campaigns/new?source=duplicate&sourceCampaignId=cam_completed_01&draftId=cam_duplicate_01&step=setup`

### Audience upload — CAM-W01–W04

Host inside Audience step using modal/wizard state:

- `...&step=audience&uploadStep=file`
- `...&step=audience&uploadStep=mapping`
- `...&step=audience&uploadStep=validation`
- `...&step=audience&uploadStep=results`
- `...&step=audience&uploadStep=results&result=partial`

### Personalisation preview — CAM-DR04

`...&step=personalisation&drawer=sample-preview&contactId=contact_001`

### CAM-S08 Compare

`/campaigns/compare`

Examples:
- `/campaigns/compare?campaigns=cam_001,cam_002`
- `/campaigns/compare?state=insufficient-data`

### Phase 2 placeholders

- `/campaigns/new?draftId=cam_recurring_01&step=recurrence&type=recurring`
- `/campaigns/new?draftId=cam_trigger_01&step=trigger&type=trigger`
- `/campaigns/new?draftId=cam_api_01&step=api&type=api`

These are clearly labelled Phase 2 / not fully configured.

## 3. Component architecture

Follow repository conventions. Likely reusable concepts:

- CampaignStatusBadge
- CampaignTable/Card
- CampaignSummaryCounters
- CampaignFilters
- CampaignBuilderShell
- CampaignStepper
- SenderSelector
- ApprovedTemplatePicker
- AudienceSourcePicker
- AudienceCalculationPanel
- AudienceUploadWizard
- VariableMappingTable
- SamplePersonalisationPreview
- CampaignReviewChecklist
- WhatsAppMessagePreview
- CostEstimatePanel
- LiveProgressPanel
- RecipientResultsTable
- RecipientDetailDrawer
- CampaignKpiCards
- CampaignSpendPanel
- CampaignActivityTimeline
- ComparisonGrid
- ResultSegmentModal
- RetryFailedModal

Reuse any shared Approved Template Picker created by Templates where appropriate.

## 4. Campaign domain model

At minimum:

```ts
type CampaignStatus =
  | 'draft'
  | 'scheduled'
  | 'live'
  | 'paused'
  | 'completed'
  | 'cancelled';

type CampaignType =
  | 'one-time'
  | 'follow-up'
  | 'recurring'
  | 'trigger'
  | 'api';
```

Model:
- id
- name
- type
- creator/owner
- timestamps
- WABA
- phoneNumberId
- templateId/version
- variable mappings
- fallbacks
- dynamic media/links
- included audience sources
- exclusion sources
- candidate audience
- eligible audience
- audience breakdown
- audience snapshot
- status
- isArchived
- scheduledAt/timezone
- processing counts
- recipient records
- metrics
- estimatedCost
- actualSpend
- integration/capability flags
- audit events

## 5. Audience calculation

Create deterministic calculation helpers.

Track separately:
- raw union size
- duplicate membership removed
- explicit exclusions
- consent/ineligible
- invalid phone/contact
- invalid personalisation
- final eligible

Do not merely subtract one opaque `excluded` number.

## 6. Draft state

Prototype draft:
- Save Draft
- resume last meaningful step
- preserve selections/mappings
- revalidate dependencies on resume

Simulate with module fixtures/local state suitable for the existing app.

No backend required.

## 7. Capability resolver

Model deterministic flags for:
- sender connected
- user can send/schedule/pause/etc.
- pause/resume supported
- template currently usable
- cost estimate available
- click tracking available
- conversion attribution configured
- API integration configured
- trigger integration configured

Use these rather than random inline conditions.

## 8. Analytics data

Distinguish:
- measured zero
- unavailable

Represent unavailable as `null` / explicit availability flag, not zero.

## 9. Cross-module navigation

Use existing real routes if available, otherwise app-standard placeholders.

Pass:
- tenantId
- branchId
- campaignId
- draftId
- contactId
- segmentId
- templateId
- whatsappNumberId
- source
- returnTo
- result

Preserve originating campaign tab/filter where possible.

## 10. Phase 2

S09–S11 remain placeholders unless explicitly enabled later.

Do not let final core audit fail because full Phase-2 logic is intentionally absent.
