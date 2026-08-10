# Campaigns Build Status

## Overall
IN PROGRESS

## Working branch / worktree
- Branch: TBD
- Worktree: TBD

## Batch status
- [ ] Batch 0 — Foundation + domain + route manifest
- [ ] Batch 1 — Campaign list + Campaign Detail
- [ ] Batch 2 — Setup + Template + Draft behavior
- [ ] Batch 3 — Audience + Upload Wizard
- [ ] Batch 4 — Personalisation + Review + Send/Schedule
- [ ] Batch 5 — Scheduled + Live + Recipient Results
- [ ] Batch 6 — Analytics + Spend + Retarget + Retry + Compare
- [ ] Batch 7 — Permissions + scope + cross-module + Phase-2 placeholders
- [ ] Batch 8 — Final audit + Figma capture manifest

## Last completed batch
None

## Next continuation point
Batch 0

## Validation
- Typecheck: NOT RUN
- Build: NOT RUN
- Lint: NOT RUN / NOT CONFIGURED
- Representative visual verification: NOT RUN

## Core coverage
- CAM-S01–S08: NOT AUDITED
- CAM-W01–W04: NOT AUDITED
- CAM-DR01–DR04: NOT AUDITED
- CAM-M01–M08: NOT AUDITED

## Phase 2
- CAM-S09–S11: DEFERRED / PLACEHOLDER by source unless explicitly enabled later.
- Conversion attribution: DEFERRED / PLACEHOLDER unless configured.

## Prototype defaults applied
- Archive is `isArchived`, not campaign delivery status.
- No campaign approval workflow introduced.
- Duplicate prevention is execution/run scoped.
- Scheduled candidate audience is snapshotted; eligibility rechecked at execution.
- Saved Audience creates/reuses Contacts Segment.
- Follow-up creates a new Draft and revalidates.
- Metrics unavailable because of integration limits display “Not available”, not zero.
- Pause/resume is capability-driven.
- Real pricing/tax logic is not invented.

## Shared/cross-module changes
None yet.

## Blockers / unresolved
None recorded yet.

## Notes for next session
Read this file first, verify repository state, and resume from first unchecked batch.
