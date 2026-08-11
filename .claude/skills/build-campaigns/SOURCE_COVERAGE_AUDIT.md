# Campaigns Module — Source Coverage Audit

Record PASS / FAIL / DEFERRED with notes.

## A. Core screens
- [ ] CAM-S01
- [ ] CAM-S02
- [ ] CAM-S03
- [ ] CAM-S04
- [ ] CAM-S05
- [ ] CAM-S06
- [ ] CAM-S07
- [ ] CAM-S08

## B. Audience upload
- [ ] CAM-W01
- [ ] CAM-W02
- [ ] CAM-W03
- [ ] CAM-W04

## C. Drawers
- [ ] CAM-DR01
- [ ] CAM-DR02
- [ ] CAM-DR03
- [ ] CAM-DR04

## D. Modals
- [ ] CAM-M01
- [ ] CAM-M02
- [ ] CAM-M03
- [ ] CAM-M04
- [ ] CAM-M05
- [ ] CAM-M06
- [ ] CAM-M07
- [ ] CAM-M08

## E. Phase 2 deliberate deferrals
- [ ] CAM-S09 Recurrence — DEFERRED/PLACEHOLDER
- [ ] CAM-S10 Trigger — DEFERRED/PLACEHOLDER
- [ ] CAM-S11 API — DEFERRED/PLACEHOLDER
- [ ] Conversion attribution — DEFERRED/PLACEHOLDER

## F. Campaign list
- [ ] search
- [ ] status views
- [ ] type filter
- [ ] number filter
- [ ] sort
- [ ] counters
- [ ] duplicate
- [ ] archive
- [ ] compare
- [ ] resume draft
- [ ] loading/empty/no-result/error/permission

## G. Detail lifecycle
- [ ] Draft
- [ ] Scheduled
- [ ] Live
- [ ] Paused
- [ ] Completed
- [ ] Cancelled
- [ ] Interrupted
- [ ] Partial
- [ ] Overview tab
- [ ] Recipients
- [ ] Analytics
- [ ] Spend
- [ ] Activity

## H. Builder
- [ ] Setup
- [ ] Template
- [ ] Audience
- [ ] Personalisation
- [ ] Review
- [ ] Back
- [ ] Save Draft
- [ ] safe Exit
- [ ] resume last step
- [ ] dependency revalidation

## I. Audience
- [ ] full accessible database
- [ ] contacts
- [ ] lists/segments
- [ ] multiple segments
- [ ] filters/tags
- [ ] prior result audience
- [ ] upload
- [ ] includes/excludes
- [ ] dedupe
- [ ] consent/ineligible
- [ ] invalid contact
- [ ] invalid personalisation
- [ ] authoritative final eligible count
- [ ] Save Audience → Contacts Segment

## J. Personalisation
- [ ] standard/custom fields
- [ ] attributes
- [ ] fixed values
- [ ] links/media
- [ ] fallbacks
- [ ] sample preview
- [ ] invalid recipients
- [ ] exclusion
- [ ] blocking unresolved mapping

## K. Review/send/schedule
- [ ] full preview
- [ ] sender
- [ ] audience breakdown
- [ ] Send Now
- [ ] Schedule/timezone
- [ ] cost estimate fixture
- [ ] cost unavailable
- [ ] blocker/warning distinction
- [ ] deep-link fix
- [ ] final validation rerun
- [ ] send success/failure
- [ ] schedule success/failure

## L. Scheduled/live
- [ ] edit-before-start
- [ ] reschedule
- [ ] cancel-before-start
- [ ] execution-started restriction
- [ ] live progress explicit counts
- [ ] pause/resume capability
- [ ] interruption reason
- [ ] processed/remaining
- [ ] partial-processing state

## M. Results
- [ ] recipient statuses
- [ ] timestamps
- [ ] failure reason
- [ ] search/filter
- [ ] Open Chat
- [ ] export
- [ ] measured zero vs unavailable
- [ ] result segment
- [ ] follow-up
- [ ] retry current eligibility
- [ ] retryable count

## N. Comparison/spend
- [ ] compare campaigns
- [ ] open source campaign
- [ ] estimated/actual spend
- [ ] cost efficiency
- [ ] Not available semantics

## O. Status/data semantics
- [ ] canonical status enum
- [ ] archive is flag
- [ ] duplicate prevention run-scoped
- [ ] scheduled candidate snapshot
- [ ] send-time eligibility recheck
- [ ] exact recipient records after execution

## P. Permissions/scope
- [ ] action-level capabilities
- [ ] hide vs disable
- [ ] tenant isolation
- [ ] branch scope
- [ ] Entire Database obeys Contacts access
- [ ] number scope
- [ ] audit actor metadata

## Q. Cross-module
- [ ] Contacts selected contacts → Campaign
- [ ] Contacts Segment → Campaign
- [ ] Add Contact
- [ ] Save Audience → Contacts
- [ ] Template Detail/Create
- [ ] Inbox Open Chat
- [ ] Result Segment → Contacts
- [ ] Settings Integrations
- [ ] Settings WhatsApp Accounts
- [ ] Catalogue/Orders conversion drilldown placeholder
- [ ] Journey Campaign action placeholder
- [ ] return context preserved

## R. Unresolved product decisions
Confirm the prototype did NOT silently invent final rules for:
- [ ] campaign approvals
- [ ] consent scope
- [ ] temporary-upload retention
- [ ] predefined campaign templates
- [ ] live cancellation
- [ ] pause mechanics
- [ ] real pricing/taxes
- [ ] click tracking
- [ ] Not Responded threshold
- [ ] attribution
- [ ] comparison normalization
- [ ] recurring/trigger/API contracts
- [ ] final branch/team visibility hierarchy

## S. Technical validation
- [ ] typecheck
- [ ] build
- [ ] lint or documented unavailable
- [ ] representative visual verification
- [ ] no shared-module regression
- [ ] Figma capture manifest

Final:
- [ ] PASS
