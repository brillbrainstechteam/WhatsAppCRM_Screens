# Calling Build Status

## Overall
COMPLETE

## Working branch / worktree
- Branch: calling-build
- Worktree: F:\whatsapp-crm-calling

## Batch status
- [x] Batch 0 — Foundation + domain + routes
- [x] Batch 1 — Call Desk + Queue
- [x] Batch 2 — Workspace + Outcome + Follow-Up
- [x] Batch 3 — History + Record + handoffs
- [x] Batch 4 — Call Lists + Wizard + Bulk Assignment
- [x] Batch 5 — Analytics + permissions + provider states
- [x] Batch 6 — Final audit + Figma capture manifest

## Last completed batch
Batch 6 — Final source audit + Figma capture manifest. Resumed this session from a
build failure: `CallWorkspaceScreen.tsx`'s `JustSaved` interface required a
`followUpTaskId` field that was never populated or read anywhere — a leftover
from a prior edit — which broke `tsc -b`. Removed the dead field; build passes
clean.

Then ran the full source-coverage audit (`SOURCE_COVERAGE_AUDIT.md`, now all
checked except one explicitly deferred item) against the actual repository
state rather than assuming prior-session claims. Found and closed three real
cross-module handoff gaps called out in SKILL.md's "Cross-module navigation"
section that existed nowhere in the code:
- **Contacts Segment → Create Calling List**: `SegmentDetailScreen.tsx` had "View
  contacts", "Export" and "Use in campaign" but no calling handoff. Added a
  "Create Calling List" button using the same `scopedHref`+`navigate` pattern,
  linking to `/calling/lists/new?segmentId=…&returnTo=…` — the wizard already
  supported `segmentId` prefill (Batch 4), it just had no entry point. Verified
  end-to-end with a live browser: segment → wizard opens with Segment mode
  pre-selected, matched contacts and duplicate-active-task conflict shown.
- **Calling Analytics → Reports**: added "Open in Reports" action
  (`/reports?sourceModule=calling&returnTo=/calling/analytics`), matching the
  identical pattern already used by Inbox Analytics. Reports is still a
  `ModulePlaceholder` — this is a documented, intentional placeholder landing,
  not a dead end.
- **Calling Analytics → Team & Access**: added a `calling.view_team`-gated
  "Manage team access" link next to the Agent/Team filters
  (`/team-access?sourceModule=calling&returnTo=/calling/analytics`), same
  placeholder-landing pattern as Team Workload widgets elsewhere.
- **Calling → Settings** (provider configuration): `ProviderDisconnectedBanner`
  gained an optional `actions` slot; Call Desk now shows a
  `calling.configure_provider`-gated (Owner-only) "Configure provider" button
  when no line in scope has a connected provider.

`Campaigns → Calling` is the one N/A item: `CampaignsPage` is still
`ModulePlaceholder` with no audience/list concept for Calling to receive a
handoff from, so there is nothing for Calling to build until the Campaigns
batch exists (explicitly blocked by missing product input, not a FAIL).

Marked `implemented: true` for the `calling` entry in `src/routes/navigation.ts`
— the sidebar was still showing the "not built yet" dot despite the module
being complete.

Wrote `docs/figma/calling-capture-manifest.md` (9 sections, 65 deterministic
routes/states) mirroring the Templates/Inbox/Dashboard manifest structure,
using real fixture IDs from `data/callTasks.ts`, `data/callLists.ts`,
`data/callAttempts.ts` and `mock-data/contacts.ts`.

## Visual verification (this session)
Installed Playwright + Chromium locally (devDependency, reverted via `npm
uninstall playwright` after use — not committed) and drove the running dev
server headlessly. Confirmed with screenshots and `console --errors` checks,
zero console errors on any route:
- `/calling` (Call Desk, provider banner + KPI strip)
- `/calling/queue` (saved views, compact rows, priority reasons)
- `/calling/task/task_001` (Call Workspace — snapshot, why-calling, talking
  points, AI suggestion, sticky actions)
- `/calling/history`
- `/calling/lists`
- `/calling/lists/new`
- `/calling/analytics` (including the new "Open in Reports" / "Manage team
  access" actions)
- `/contacts/segments` → segment detail → "Create Calling List" →
  `/calling/lists/new?segmentId=segment_high_value_delhi&returnTo=…` with
  Segment mode pre-selected and the matched contact shown — full handoff
  round-trip confirmed live, not just by reading the code.

## Next continuation point
None — core Calling build is complete. Remaining items are the deliberately
deferred ones listed below and in the capture manifest §09, plus the
Campaigns→Calling handoff once the Campaigns module exists.

## Validation
- Typecheck: PASS (tsc -b --noEmit, via `tsc -b && vite build`)
- Build: PASS (tsc -b && vite build)
- Lint: NOT CONFIGURED (no lint script in this repo)
- Visual verification: DONE this session (Playwright/Chromium against the dev
  server — see above)

## Core coverage
All of S01–S10, S14, the W01–W03 wizard, and the S11/S12/S13
drawer/handoff/inline states are built and audited (`SOURCE_COVERAGE_AUDIT.md`
sections A–L all checked). Domain correctness (Task vs Attempt, connection vs
disposition, Contact Owner vs Call Assignee, duplicate-follow-up handling,
list completion semantics, provider cost source of truth) holds throughout.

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
- `src/design-system/Banner.tsx`'s `ProviderDisconnectedBanner` gained an
  optional `actions` slot (additive, backward-compatible — existing callers
  with no `actions` prop are unaffected).
- `src/modules/contacts/screens/SegmentDetailScreen.tsx` gained one additional
  header action button ("Create Calling List"), following the exact same
  `scopedHref`+`navigate` handoff pattern as the pre-existing "Use in
  campaign" button beside it. No other Contacts behavior touched.
- `src/routes/navigation.ts` — `calling` entry flipped to `implemented: true`.

## Blockers
None. `Campaigns → Calling` cross-module handoff is deferred until the
Campaigns module is built (placeholder today) — documented, not a blocker for
Calling's own completion.

## Next-session note
Calling is COMPLETE. If resumed, only re-verify `npm run build` still passes
before touching anything — do not restart batches. Any further Calling work
should be scoped to genuinely new product input (e.g. once Campaigns exists
and needs a `Campaigns → Calling` handoff).
