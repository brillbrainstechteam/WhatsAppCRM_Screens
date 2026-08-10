# Templates Build Status

## Overall
COMPLETE (core). Two documented gaps remain — see "Deferred / follow-up" below.

## Working branch / worktree
- Branch: (working tree, not yet committed by this session)
- Worktree: F:\whatsapp-crm-templates

## Batch status
- [x] Batch 0 — Foundation + domain + route manifest
- [x] Batch 1 — Repository + Template Detail
- [x] Batch 2 — Create + Basics + Standard Composer
- [x] Batch 3 — Advanced Composer Variants
- [x] Batch 4 — Preview + Validation + Submission + Rejection (built together with Batch 2, since Basics→Compose→Preview→Review→Submit is one continuous wizard route family per CODE_FIRST_ADAPTER.md)
- [x] Batch 5 — Library + Languages + Approvals + Bulk
- [x] Batch 6 — Permissions + multi-WABA + edge states + shared picker (picker built and functional as a standalone host + reusable component; NOT wired into Inbox — see Notes)
- [x] Batch 7 — Final audit + Figma capture manifest

## Last completed batch
Batch 7 (final audit)

## Next continuation point
None for core. See "Deferred / follow-up" for optional next steps.

## Validation
- Typecheck: PASS for all Templates code. Pre-existing, unrelated failures remain in `src/modules/dashboard/screens/OverviewScreen.tsx` and 5 files under `src/modules/inbox/components/` (confirmed via `git status` to predate this build — part of the "Checkpoint Inbox before Templates build" commit). Not fixed; out of this module's scope.
- Build (`tsc -b && vite build`): blocked only by the same pre-existing Dashboard/Inbox errors above.
- Lint: NOT CONFIGURED in this repo (no ESLint) — matches CLAUDE.md/package.json.
- Representative visual verification: RUN. Verified live via a dev server on port 5199 (port 5174 was occupied by another session's server): Repository (all 10 lifecycle views, multi-WABA scoping/gating, filters, Create modal), Detail (dynamic CTA per status, rejection banner, Rejection & Resolution drawer, submission history), full edit→compose→preview(validation)→review→submit→outcome round trip on an existing rejected template, a from-scratch Carousel draft (card add, blocking-error list, click-to-focus-section), format-capability gating on the second WABA (Catalogue/Flow/Payment correctly shown Unavailable with reason), Ready-Made Library (browse + preview drawer), Internal Approvals (queue + role-gated permission-denied for Agent), and the shared Template Picker host (correctly scoped to Active templates only, WABA-filtered).

## Core screen coverage
- TPL-S01–TPL-S15: PASS — see `.claude/skills/build-templates/SOURCE_COVERAGE_AUDIT.md` for the full checklist.
- TPL-S05A–TPL-S05G: PASS — all 7 composer variants implemented behind one shared composer shell.

## Phase 2/3
- TPL-S16–TPL-S23: DEFERRED as specified. Entry points shown where useful (Basics "Generate with AI" disabled row; Detail "History"/"Performance" tabs show a deferred note); no dead CTAs.

## Shared component / cross-module changes
- `src/mock-data/dashboard.ts`: fixed a stale link (`/templates?drawer=new` → `/templates?modal=create`) so the Dashboard "Create your first message template" setup step opens the real Create Template modal instead of a non-existent overlay key. `tmpl_festive_launch` / `tmpl_restock_alert` / `tmpl_new_arrivals` (Dashboard's pre-existing forward references in `dashboardCampaigns`) now resolve to real, approved, usable Templates fixtures with matching WABA/branch context.
- `src/routes/AppRoutes.tsx`: swapped the Templates placeholder import for `TemplatesRoutes`.
- `src/routes/navigation.ts`: flipped `templates.implemented` to `true`.
- `src/modules/inbox/inbox-mock-data.ts`: fixed 10 pre-existing broken string literals (unescaped apostrophes inside single-quoted strings) that were syntax errors blocking `tsc -b` for the whole project. No other Inbox content changed. This was necessary to get any project-wide typecheck/build signal; it predates this session (see git history) and is unrelated to Templates functionality.

## Decisions applied
- Active is a derived repository view (`isActive()` in `domain/types.ts`), never a stored/competing status.
- Internal approval supported (Repository → Approvals; Composer Review step `?approval=off|required`); default is Off, per-submission toggle in this prototype (no separate workspace settings screen — that belongs to Settings' own batch).
- Meta template identity is WABA-level (`WhatsAppBusinessAccount` fixtures, new in `modules/templates/data/wabas.ts` — no such entity existed anywhere else in the app).
- No duplicate template library per phone number — templates and the picker are scoped by WABA, never by `WhatsAppNumber`.
- Archive is routine (ephemeral local-state transition on Detail); CRM Delete is permission-controlled (`can(role, 'delete')`, owner-only) soft deletion.
- Hinglish is a writing style field (`writingStyle`), never conflated with `locale`.
- Advanced formats are capability-driven via `resolveFormatCapabilities()` — nothing is hidden/shown by ad-hoc per-component checks.
- Phase 2/3 deferred from core, with a documented entry point where the spec called for one.

## Blockers / unresolved items
None blocking. Two documented, intentionally-scoped gaps:
1. Repository column sort is not implemented (search/filter/lifecycle views are; sort was not core-critical).
2. The shared Approved Template Picker is built and working as a standalone route/component, but not wired into Inbox's `onChooseTemplate` prop — Inbox itself is still `ModulePlaceholder` (no live conversation screen exists to wire it into yet). Wire `ComposerShell`/`ResponseWindowBanner`'s `onChooseTemplate` to `navigate('/templates/picker?source=inbox&waba=...')` once Inbox's own batch builds a real screen.

## Notes for next session
Core module is done and verified. If resuming: (1) consider adding Repository column sort, (2) wire the Inbox picker once Inbox has a live screen, (3) the pre-existing Dashboard/Inbox typecheck errors listed above still block a clean `npm run build` for the whole project — worth a small unrelated cleanup pass if a full production build is needed.
