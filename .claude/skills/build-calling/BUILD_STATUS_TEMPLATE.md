# Calling Build Status

## Overall
IN PROGRESS

## Working branch / worktree
- Branch: TBD
- Worktree: TBD

## Batch status
- [ ] Batch 0 — Foundation + domain + routes
- [ ] Batch 1 — Call Desk + Queue
- [ ] Batch 2 — Workspace + Outcome + Follow-Up
- [ ] Batch 3 — History + Record + handoffs
- [ ] Batch 4 — Call Lists + Wizard + Bulk Assignment
- [ ] Batch 5 — Analytics + permissions + provider states
- [ ] Batch 6 — Final audit + Figma capture manifest

## Last completed batch
None

## Next continuation point
Batch 0

## Validation
- Typecheck: NOT RUN
- Build: NOT RUN
- Lint: NOT RUN / NOT CONFIGURED
- Visual verification: NOT RUN

## Core coverage
NOT AUDITED

## Simplifications applied
- Reduced Call Desk card count.
- Queue uses saved views instead of many pages.
- Queue rows are compact; secondary data moved to preview/workspace.
- Outcome uses progressive disclosure.
- Follow-Up defaults to minimal fields.
- S11/S12/S13 are utility/handoff/inline states.
- S15 is provider-dependent/deferred.
- S16–S20 and Calling CFG are deferred from core.

## Prototype defaults
- Call Task and Attempt are separate.
- Connection and business disposition are separate.
- Priority is transparent rule-based.
- Manual calling works without provider.
- Contact Owner != Call Assignee.
- Duplicate follow-ups require conflict resolution.
- Provider is source of truth for cost.

## Shared/cross-module changes
None yet.

## Blockers
None.

## Next-session note
Read this file first, verify repository state, and resume from first unchecked batch.
