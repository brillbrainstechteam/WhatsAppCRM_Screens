---
name: build-campaigns
description: Autonomously build or resume the Campaigns module of the WhatsApp CRM React prototype from the normalized Campaigns UX specification, preserving the shared CRM shell and deterministic prototype routes.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build Campaigns Module

You are the autonomous implementation orchestrator for the **Campaigns** module of the existing multi-module WhatsApp CRM React prototype.

Invoke explicitly with:

`/build-campaigns`

Do not start another module.

## Source-of-truth order

Read these before implementation:

1. repository root `CLAUDE.md`
2. `.claude/skills/build-campaigns/CAMPAIGNS_GENERATION_SPEC.md`
3. `.claude/skills/build-campaigns/CODE_FIRST_ADAPTER.md`
4. `.claude/skills/build-campaigns/BATCHES.md`
5. `.claude/skills/build-campaigns/SOURCE_COVERAGE_AUDIT.md`
6. `docs/build-status/campaigns.md`
7. existing code, routes, shared components, design system and completed modules

If an older source or prompt conflicts with the code-first adapter, use the adapter for **route/state representation and implementation method**, while preserving the functional intent of the normalized Campaigns specification.

## Critical module principle

Campaigns is one operational module inside the common CRM shell.

The user experience must be one connected lifecycle:

**Create → Configure → Select Template → Build Audience → Personalise → Review → Send/Schedule → Monitor → Results → Recipient Follow-up → Retarget**

Do not generate Campaigns as a collection of disconnected mockups.

The central UX principle is:

**Guide the user through the campaign rather than exposing one large configuration form.**

## Core first-prototype scope

Required core pages/steps:
- `CAM-S01` Campaigns Overview & Campaign List
- `CAM-S02` Campaign Detail
- `CAM-S03` Builder — Setup
- `CAM-S04` Builder — Template
- `CAM-S05` Builder — Audience
- `CAM-S06` Builder — Personalisation & Variable Mapping
- `CAM-S07` Builder — Review & Launch
- `CAM-S08` Compare Campaigns

Required audience-upload wizard:
- `CAM-W01` Upload File
- `CAM-W02` Field Mapping
- `CAM-W03` Validation
- `CAM-W04` Results

Required drawers:
- `CAM-DR01` Campaign Filter Drawer
- `CAM-DR02` Recipient Detail
- `CAM-DR03` Reschedule
- `CAM-DR04` Sample Personalisation Preview

Required modal/state flows:
- `CAM-M01` Send Now Confirmation
- `CAM-M02` Schedule Confirmation
- `CAM-M03` Cancel Scheduled Campaign
- `CAM-M04` Pause / Resume Confirmation
- `CAM-M05` Archive Confirmation
- `CAM-M06` Export Options
- `CAM-M07` Create Result Segment
- `CAM-M08` Retry Failed Recipients

Required Campaign Detail states/tabs:
- Overview
- Recipients
- Analytics
- Spend
- Activity / Audit
- Draft
- Scheduled
- Live
- Paused
- Completed
- Cancelled
- Interrupted / partial-processing state

Phase-2 conditional screens:
- `CAM-S09` Recurrence Setup
- `CAM-S10` Trigger Rule Setup
- `CAM-S11` API Campaign Setup

Represent Phase-2 items as deliberate placeholders/conditional flows unless the repository contains a later explicit product decision enabling full implementation.

## Campaign status model

Use the canonical operational statuses:

- Draft
- Scheduled
- Live
- Paused
- Completed
- Cancelled

Archive is **not** a seventh campaign delivery status.

Model it separately:

`isArchived: boolean`

A Completed campaign can therefore remain Completed while being hidden from normal operational views.

## Do not invent a campaign approval workflow

The source identifies campaign approval as an unresolved product decision.

For the core prototype:
- enforce action-level permissions;
- do not create Pending Approval / Approval Queue / Changes Requested unless later explicitly decided.

Do not silently copy the Templates approval workflow into Campaigns.

## Campaign builder architecture

Use one continuous builder:

1. Setup
2. Template
3. Audience
4. Personalisation
5. Review & Launch

Every meaningful step supports:
- Continue
- Back
- Save Draft
- safe exit behavior

If unsaved changes exist:
- Save Draft & Exit
- Discard Changes
- Continue Editing

Exiting the builder must never launch the campaign.

Draft resume must return to the last meaningful incomplete step and re-check dependencies.

## Module boundaries

Campaigns owns:
- campaign object lifecycle
- campaign draft/execution state
- campaign-specific sender
- approved-template selection
- campaign-specific audience snapshot
- temporary campaign audience import
- personalisation mappings/fallbacks
- pre-send validation
- schedule / reschedule / eligible cancellation
- live progress
- recipient results
- campaign-level analytics
- campaign spend
- result-based segmentation
- follow-up / retarget campaign creation
- failure retry
- campaign-specific export
- campaign comparison

Campaigns consumes, but does not own:
- Contacts records, permanent imports, saved segments, contact fields, tags, consent history
- Templates creation/editing/approval/governance
- Inbox conversations
- WhatsApp account/number configuration
- Team/Access administration
- multi-step Journey builder
- API credentials/webhook settings
- global Reports
- Catalogue/Order configuration
- conversion configuration

Use contextual handoffs rather than duplicating those modules.

## Audience calculation rule

Campaign audience is not just "selected contacts".

The prototype must visibly model:

Included sources
→ union
→ duplicates removed
→ explicit exclusions
→ eligibility/consent exclusions
→ invalid contact data
→ invalid required personalisation
→ **final unique eligible recipients**

The final eligible recipient count must be authoritative and repeated on Review & Launch.

At Audience step, personalisation invalidity may remain provisional until S06.

## Scheduled audience behavior

Use the source-recommended prototype default:

- scheduling stores a candidate audience snapshot;
- execution-time critical eligibility is re-evaluated;
- final attempted/sent/excluded recipient records are retained after execution.

Never allow a stale scheduled snapshot to override a newer opt-out or other mandatory eligibility failure.

## Duplicate prevention

Treat duplicate prevention as **run-scoped/idempotent within a campaign execution**, not as a global permanent prohibition on ever messaging the same contact again.

This allows legitimate:
- retries
- follow-ups
- recurring runs
- future campaigns

while preventing accidental duplicate execution.

## Template selection

Campaigns only selects **usable approved templates**.

If none exist:
- show empty state;
- provide Go to Templates / Create Template;
- preserve Campaign Draft ID and sender context;
- return to S04.

If sender changes, template compatibility must be revalidated.

Do not expose unapproved templates as campaign messages.

## Temporary audience upload

Campaign upload is allowed because the source explicitly supports temporary campaign audiences.

Wizard:
1. Upload Excel/CSV
2. Map fields
3. Validate
4. Results

At results:
- Use for this campaign only
- Save to Contacts & Use

Saving permanently must hand off/persist to Contacts rather than creating a second permanent contact database inside Campaigns.

Partial success must allow valid rows to proceed and expose failed/skipped row details.

## Personalisation

For each template variable support mapping from:
- standard contact fields
- custom fields
- tags
- lead stage
- city
- company
- customer attributes
- fixed values
- dynamic links
- media
- supported document reference

Support:
- fallback values
- sample-recipient preview
- missing data count
- invalid format
- exclusion of unresolved recipients

If a required variable is unresolved for the campaign configuration, block Continue.

## Review & Launch

Review must show:
- final WhatsApp-style message preview
- sender
- candidate audience
- duplicates removed
- manual exclusions
- consent/ineligible exclusions
- invalid contacts
- personalisation exclusions
- final unique eligible recipients
- Send Now / Schedule
- date/time/timezone when scheduled
- estimated cost / unavailable state
- blocking errors
- non-blocking warnings

Blocking issues must deep-link back to the relevant builder step.

Final validation runs again on Confirm Send / Confirm Schedule.

## Cost/spend guardrail

The source leaves cost-estimation rules unresolved.

Do not invent Meta pricing logic.

Prototype:
- use deterministic mock estimated cost / actual spend fixtures;
- clearly support "Not available" when pricing data cannot be retrieved;
- keep currency/context explicit;
- do not calculate real taxes/rates unless separately specified.

## Analytics guardrail

When a metric cannot technically be measured, show **Not available**, not `0`.

Use `0` only when measurement is available and the actual result is zero.

This applies especially to:
- clicks
- conversions
- cost-per-result
- integration-dependent analytics

## Live progress

Prominently show:
- total eligible audience
- processed
- remaining
- sent
- delivered where available
- failed
- progress %

Do not make users infer sending progress from a chart alone.

Interrupted state:
- plain-language reason
- processed/remaining counts
- latest update
- next action
- optional technical details

Do not falsely mark interrupted sending as Completed.

## Retry failed

Retry:
- shows failed count, retryable count and currently ineligible count;
- re-evaluates current eligibility;
- does not blindly resend permanent/non-recoverable failures;
- is distinguishable from accidental duplicate sending.

## Follow-up / retargeting

Creating follow-up from a result:
- creates a new Draft campaign;
- carries source Campaign ID + selected result type + resulting audience/segment + sender preference;
- revalidates sender/template/variables/current eligibility/timing;
- never bypasses safety checks using stale source results.

## Multi-tenant / scope

- campaign data tenant-isolated
- branch-scoped users cannot bypass Contacts visibility through "Entire Database"
- "Entire Database" means entire campaign-accessible database within current authorised scope
- sender selection only shows permitted WhatsApp numbers
- selected number influences templates, eligibility, execution, reporting and connection state
- audit metadata tracks relevant acting user
- cross-module context preserves IDs and return state

## Permissions

Use action capabilities such as:
- campaign.view
- campaign.create
- campaign.edit
- campaign.schedule
- campaign.send
- campaign.pause
- campaign.resume
- campaign.cancel
- campaign.archive
- campaign.export
- campaign.view_spend
- campaign.compare
- campaign.create_result_segment
- campaign.retry
- campaign.manage_trigger
- campaign.manage_api

Actual role mapping remains configurable.

Hide actions that a user should never perform.
Disable with explanation when visibility is useful.

Do not let a user reach the final irreversible action before revealing a known permission block.

## Phase-2 boundaries

`CAM-S09` Recurring:
- placeholder/conditional state only unless explicitly enabled
- do not invent recurrence semantics

`CAM-S10` Trigger-based:
- one trigger → one campaign message/action
- multi-step/branching/delays belong to Journeys
- integration administration belongs to Settings

`CAM-S11` API:
- operational definition only
- credentials/auth/webhook administration belongs to Settings
- do not invent final API payload/idempotency/rate-limit rules

Conversion tracking:
- placeholder/Not configured state unless actual attribution rules exist

## Resume logic

Before work:

1. read `docs/build-status/campaigns.md`;
2. inspect repository and verify claimed completed work;
3. skip completed batches;
4. resume first incomplete batch;
5. do not restart from Batch 0 because the Claude session/account changed.

If missing, create status from `BUILD_STATUS_TEMPLATE.md`.

## Execution loop

For every incomplete batch:

1. read batch scope;
2. inspect existing routes/components/domain patterns;
3. reuse shared CRM shell/design system;
4. implement deterministic mock data and routes/states;
5. wire every significant CTA;
6. run available typecheck/build/lint;
7. fix batch errors;
8. visually verify representative routes where tooling allows;
9. update `docs/build-status/campaigns.md`;
10. continue automatically.

Do not ask the user to type "continue" between batches.

## Existing-module safety

Campaigns is additive.

Before changing shared components:
- inspect usages;
- prefer additive variants/props;
- avoid breaking Contacts, Dashboard, Inbox or Templates;
- do not redesign completed modules.

Any cross-module compatibility change must be minimal and documented in the Campaigns status file.

## Prototype limitations

Do not implement:
- real Meta send execution
- real bulk delivery
- real scheduling jobs
- real campaign pause/resume
- production pricing/rating
- production consent engine
- production exports
- production webhook/API infrastructure

Simulate deterministically.

## Completion criteria

The module is incomplete until:

- CAM-S01–S08 core pages/steps are audited
- CAM-W01–W04 are audited
- CAM-DR01–DR04 are audited
- CAM-M01–M08 are audited
- S02 detail tabs/states are audited
- builder Back/Save Draft/Exit works
- authoritative audience calculation is represented
- draft dependency revalidation is represented
- scheduled eligibility re-check is represented
- send/schedule final validation is represented
- live/interrupted/partial progress states are represented
- recipient-level outcomes and Open Chat are represented
- result segment, follow-up and retry flows are represented
- campaign comparison is represented
- permission/scope/multi-number states are represented
- cross-module handoffs are represented
- Phase-2 S09–S11 are explicitly deferred/placeholder
- unresolved product decisions are not silently invented
- build/typecheck passes
- final source audit contains no unresolved core FAIL

## Final capture output

After final batch, create:

`docs/figma/campaigns-capture-manifest.md`

Include every deterministic Campaigns route/state, screen ID, role/state parameters, important modal/drawer states, Phase-2 placeholders and cross-module return states.

Do not invoke Figma during build.

## Stop condition

When the final audit passes:
- mark Campaigns status COMPLETE;
- summarize built scope and deliberate deferrals;
- stop.

Do not automatically begin another CRM module.
