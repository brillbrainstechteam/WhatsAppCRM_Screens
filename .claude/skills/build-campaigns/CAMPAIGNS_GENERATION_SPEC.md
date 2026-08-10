# Campaigns Module — Normalized Generation Specification

## 1. Product context

Campaigns is an operational module within the persistent multi-module WhatsApp CRM shell.

Purpose:
- create, validate, launch and schedule WhatsApp campaigns;
- use approved templates;
- select eligible CRM contacts;
- personalise safely;
- monitor sending;
- analyse campaign/recipient outcomes;
- understand spend;
- create follow-up/retargeting actions.

Governing UX principle:

**Guide the user through the campaign rather than exposing a large configuration form.**

## 2. Core operational lifecycle

Campaign idea
→ setup
→ approved template selection
→ audience definition
→ personalisation
→ validation/review
→ send/schedule
→ live monitoring
→ recipient results
→ analytics/spend
→ retarget/follow-up

## 3. Core vs Phase 2

### Core
- Campaign list/search/filter/sort
- Campaign Detail
- one-time campaign creation
- follow-up/retargeting campaigns
- draft save/resume
- sender selection
- approved template selection
- audience selection
- audience upload
- include/exclude/dedupe/eligibility
- personalisation mapping/fallbacks
- sample preview
- final review
- estimated cost mock/unavailable state
- Send Now / Schedule
- scheduled edit/reschedule/cancel
- live progress
- pause/resume state only where capability says supported
- recipient results
- Open Chat
- exports
- campaign comparison
- result segments
- failure retry
- spend
- archive

### Phase 2 placeholders
- recurring campaign (`CAM-S09`)
- trigger campaign (`CAM-S10`)
- API campaign (`CAM-S11`)
- conversion tracking/attribution
- external launch/status webhook detail

Do not fully invent Phase-2 semantics.

## 4. Canonical campaign status

Operational:
- Draft
- Scheduled
- Live
- Paused
- Completed
- Cancelled

Separate:
- `isArchived`

Do not introduce Archived as a seventh execution status.

## 5. Canonical screen inventory

| ID | Surface | Type |
|---|---|---|
| CAM-S01 | Campaigns Overview & List | Page |
| CAM-S02 | Campaign Detail | Page |
| CAM-S03 | Builder — Setup | Wizard step |
| CAM-S04 | Builder — Template | Wizard step |
| CAM-S05 | Builder — Audience | Wizard step |
| CAM-S06 | Builder — Personalisation | Wizard step |
| CAM-S07 | Builder — Review & Launch | Wizard step |
| CAM-S08 | Compare Campaigns | Page |
| CAM-S09 | Recurrence Setup | Phase-2 conditional |
| CAM-S10 | Trigger Rule Setup | Phase-2 conditional |
| CAM-S11 | API Campaign Setup | Phase-2 conditional |
| CAM-W01 | Upload Audience — File | Wizard overlay |
| CAM-W02 | Upload Audience — Mapping | Wizard overlay |
| CAM-W03 | Upload Audience — Validation | Wizard overlay |
| CAM-W04 | Upload Audience — Results | Wizard overlay |
| CAM-DR01 | Campaign Filters | Drawer |
| CAM-DR02 | Recipient Detail | Drawer |
| CAM-DR03 | Reschedule | Drawer |
| CAM-DR04 | Sample Personalisation Preview | Drawer |
| CAM-M01 | Send Now Confirmation | Modal |
| CAM-M02 | Schedule Confirmation | Modal |
| CAM-M03 | Cancel Scheduled | Modal |
| CAM-M04 | Pause / Resume | Modal |
| CAM-M05 | Archive | Modal |
| CAM-M06 | Export | Modal |
| CAM-M07 | Create Result Segment | Modal |
| CAM-M08 | Retry Failed | Modal |

## 6. CAM-S01 Campaigns Overview/List

Header:
- Campaigns
- Create Campaign
- Compare Campaigns when permitted

Summary counters:
- Draft
- Scheduled
- Live
- Completed
- optional Attention Required

List/table:
- campaign name
- type
- WhatsApp number
- status
- recipient count
- scheduled/started/completed timestamp
- key metric
- creator/owner
- updated
- actions

Controls:
- search by name
- status tabs
- campaign type filter
- WhatsApp number filter
- date filters
- sort creation date / scheduled date / performance

Actions:
- Open
- Duplicate
- Archive when eligible
- Compare
- Resume Draft

Views:
- All
- Draft
- Scheduled
- Live
- Paused
- Completed
- Cancelled
- Archived

## 7. CAM-S02 Campaign Detail

One architecture adapts by campaign lifecycle state.

Header:
- name
- status
- type
- WABA/number
- creator
- timestamps
- actions

Tabs:

### Overview
- message preview
- audience summary
- exclusion summary
- schedule
- progress
- campaign summary
- KPI cards

### Recipients
- recipient status table
- search
- status filters
- failure reason
- export
- Open Chat

### Analytics
- sent/delivered/read/failed
- replies/clicks/not responded
- rates
- conversions when configured

### Spend
- estimated
- actual
- cost per sent/delivered/read
- cost per reply/conversion if measurable

### Activity / Audit
- creator
- updates
- schedule changes
- launch/pause/cancel/archive/export activity as available

Contextual primary CTA:
- Draft → Continue Editing
- Scheduled → View/Edit Schedule
- Live → View Live Progress
- Paused → Resume if supported
- Completed → Create Follow-up
- Cancelled → Duplicate

Secondary:
- duplicate
- archive
- export
- reschedule
- cancel
- pause/resume
- retry failed
- create segment
- open template

## 8. CAM-S03 Setup

Fields:
- Campaign Name
- WhatsApp Business Account / Number
- Campaign Type

Core:
- One-time
- Follow-up / Retargeting

Phase 2:
- Recurring
- Trigger-based
- API

Validation:
- required name
- accessible sender
- type
- user permission

Primary Continue.
Secondary Save Draft / Exit.

## 9. CAM-S04 Template

Show only usable approved templates for selected sender/account context.

UI:
- search
- filters
- category/language
- list/cards
- full preview
- header/body/footer
- buttons
- media
- supported advanced-format indicator

Primary:
- Use Template / Continue

Secondary:
- View full template
- Change sender if incompatible
- Create Template → Templates
- Save Draft
- Back

No approved template:
- empty state
- Go to Templates
- return with Campaign Draft ID + sender context retained

## 10. CAM-S05 Audience

Source options:
- all authorised contacts
- individual contacts
- saved lists
- saved segments
- multiple segments
- attributes/business filters
- tags
- campaign-behaviour segments
- uploaded Excel/CSV
- prior-campaign result segment

Panels:
- Includes
- Exclusions
- Audience calculation

Required calculation:
raw included
- duplicate membership
- explicit exclusions
- opt-out/ineligible
- invalid contact details
- unresolved personalisation after S06
= final eligible unique recipients

At S05, show provisional eligible count.

Secondary:
- Add Contact → Contacts
- Upload Contacts → W01
- View/Edit Segment → Contacts
- Save Audience → Contacts Segment
- Save Draft
- Back

"Entire database" must respect current authorised Contacts scope.

## 11. CAM-W01–W04 Audience Upload

### W01
- drag/drop
- file selector
- Excel/CSV
- format guidance
- Download Import Template
- required/optional column explanation

### W02
- uploaded column
- sample value
- CRM field mapping
- required/optional

### W03
Show:
- valid
- duplicates
- invalid phone
- country-code issue
- required-field error
- skipped

Action:
- Continue with Valid Contacts

### W04
Show:
- successful
- failed
- skipped

Choices:
- Use for this campaign only
- Save to Contacts & Use

Partial success proceeds with valid rows.

## 12. CAM-S06 Personalisation

Variable mapping table:
- Template Variable
- Map From
- Fallback
- Sample
- Validity

Mapping sources:
- standard/custom fields
- tags
- lead stage
- city
- company
- customer attributes
- fixed values
- dynamic links
- media
- supported document reference

Sample-recipient preview.

Invalid panel:
- missing required values
- invalid format
- fallback-recoverable
- must exclude

Rules:
- primary missing + fallback → remains eligible
- required missing + no fallback → invalid
- unresolved variable configuration → block Continue
- exclude invalid → recalculate final eligible count

## 13. CAM-S07 Review & Launch

Sections:
1. Message preview
2. Sender
3. Audience breakdown
4. Timing
5. Cost
6. Validation checklist
7. Warnings

Audience breakdown repeats authoritative counts:
- candidate
- duplicates removed
- manual exclusions
- consent/ineligible
- invalid contact data
- invalid personalisation
- final unique eligible

Timing:
- Send Now
- Schedule date/time/timezone

Cost:
- deterministic estimated mock value
- currency/context
- Not available state

Blocking examples:
- sender unusable
- template unavailable
- no audience
- zero eligible
- variable unmapped
- media invalid
- schedule invalid
- permission absent
- eligibility unresolved

Warnings:
- some recipients excluded
- fallback usage
- upload rows skipped
- cost/integration info partial

Each blocker links to the relevant builder step.

## 14. Send / Schedule / Scheduled management

### M01 Send Now
Confirm:
- campaign
- sender
- recipient count
- estimated cost
- sending begins immediately

Final validation reruns.

Success:
- Live or immediately Completed for tiny mock campaign

Failure:
- remain Review/Detail error
- never falsely mark sent

### M02 Schedule
Confirm date/time/timezone.

Success:
- Scheduled

### Scheduled edit
Allowed before execution if capability/permission allows.
Any changed configuration requires complete revalidation.

### DR03 Reschedule
- future date/time/timezone
- invalid/past blocked

### M03 Cancel Scheduled
- only before execution starts
- success → Cancelled

Live cancellation semantics remain unresolved; do not invent.

## 15. Live / interrupted / partial state

Show:
- total eligible
- processed
- remaining
- sent
- delivered
- failed
- %

Paused:
- status + reason
- resume only if supported

Interrupted:
- plain-language failure
- processed/remaining
- latest update
- next action
- technical details optional

Do not infer progress from chart only.

## 16. Recipients / DR02

Recipient table:
- customer
- phone
- result
- sent time
- delivered time
- read time
- reply
- click
- failure reason
- conversion marker

Filters:
- Sent
- Delivered
- Read
- Replied
- Clicked
- Not Responded
- Failed

Search:
- name / phone

Row:
- Open Chat → Inbox

DR02 optional:
- recipient
- timeline
- failure reason
- sample campaign message
- Open Chat

## 17. Analytics / Spend

Show absolute counts + rates.

Delivery:
- sent/delivered/failed/delivery rate

Engagement:
- read/read rate
- replied/reply rate
- clicks/click rate
- not responded

Conversions only if configured:
- enquiries
- appointments
- orders
- payments
- other configured

Spend:
- estimated
- actual
- cost/result where data exists

Not-measurable metric = Not available, not zero.

## 18. Result segment / follow-up / retry

### M07 Result Segment
Choose result:
- Sent
- Delivered
- Read
- Replied
- Clicked
- Not Responded
- Failed

Default name:
`<Campaign Name> - <Result Type>`

Creates Contacts Segment.

### Follow-up
Creates a new Draft prefilled from:
- source campaign
- selected result
- Contact IDs / Segment ID
- scope
- preferred sender

Revalidates everything before launch.

### M08 Retry Failed
Show:
- failed count
- retryable
- currently ineligible

Re-evaluate current eligibility.
Do not retry permanent failures automatically.

## 19. Duplicate / archive / compare / export

### Duplicate
Creates new Draft.
Copy reusable configuration only.
Never copy:
- execution status
- metrics
- recipient result records
- actual spend

Schedule/audience-snapshot copy remains product-decision sensitive.

### Archive
Recommended eligible states:
- Completed
- Cancelled

No Live archive.
Retain delivery/reporting history.

### Compare — CAM-S08
- campaign selector
- audience
- sent
- delivery/read/reply/click/failure
- conversion if available
- spend
- cost efficiency
- open source campaign

Do not invent final normalisation rules beyond deterministic prototype fixtures.

### Export — M06
Options:
- summary
- recipient results
- failures
- clicks
- conversions
- spend
- Excel/CSV

Permission gated.

## 20. Phase 2 screens

### CAM-S09 Recurrence
Placeholder/conditional.
Do not invent:
- recurrence units
- missed run policy
- run object semantics
- audience update rules
- duplicate logic

### CAM-S10 Trigger
One trigger → one campaign action.
Possible source labels:
- contact change
- tag
- keyword
- conversation
- Sheets
- webhook
- CRM event
- ad
- payment
- ecommerce

Unavailable integration → Settings Integrations.

Multi-step logic → Journeys.

### CAM-S11 API
Operational placeholder:
- campaign definition status
- integration readiness
- Manage API Integration link

Credentials/security/webhook config remain Settings.

## 21. Cross-module transitions

Contacts → Create Campaign:
- selected Contact IDs / Segment ID / scope
- prefill campaign context

Campaign S05 → Add Contact:
- Contacts Add/Edit drawer
- preserve draft/audience

Campaign S05 → Segment:
- Contacts Segment Detail
- return with selection retained

Campaign S05 → Save Audience:
- Contacts Segment system
- return Segment ID selected

Campaign S04 → Templates Detail/Create:
- preserve draft + sender
- return to S04

Recipient → Inbox:
- Contact ID + Campaign ID + recipient result
- return same recipient tab/filter

Create Result Segment → Contacts:
- Campaign ID + result + contacts

Trigger/API → Settings Integrations:
- integration type + draft ID
- return to originating conditional step

Campaign error → Settings WhatsApp Accounts:
- Number ID + Campaign ID
- return Detail/Builder

Conversion → Catalogue/Orders:
- Order/Contact/Campaign context

Journey → Campaign selector/action:
- Journey ID + trigger context
- return to Journey Builder

## 22. Product decisions not to silently invent

1. Campaign approval workflow.
2. Exact archive eligibility beyond recommended Completed/Cancelled.
3. Consent hierarchy.
4. Temporary-upload retention/contact-creation semantics.
5. Meaning of “predefined campaign templates”.
6. Exact scheduled edit scope.
7. Live cancellation semantics.
8. Pause/resume mechanics.
9. Real cost-estimation/rating/tax logic.
10. Click tracking implementation.
11. Not Responded time threshold.
12. Conversion attribution.
13. Campaign comparison normalisation rules.
14. Retryable failure taxonomy.
15. Follow-up audience freeze/dynamic semantics beyond launch eligibility recheck.
16. Recurring semantics.
17. Trigger/API final contract.
18. Template-invalidated-before-send backend handling beyond block/attention state.
19. Sender-change downstream invalidation beyond revalidation.
20. Final branch/team campaign visibility hierarchy.

Use the explicit source recommendations where supplied and record them in status as prototype defaults, not confirmed production policy.
