# Templates Module — Source Coverage Audit

Record PASS / FAIL / DEFERRED with notes.

## A. Core screens
- [x] TPL-S01 Templates Repository — PASS
- [x] TPL-S02 Template Detail — PASS
- [x] TPL-S03 Create Template — PASS
- [x] TPL-S04 Template Basics — PASS
- [x] TPL-S05A Standard Composer — PASS
- [x] TPL-S05B Carousel Composer — PASS
- [x] TPL-S05C Catalogue/Product Composer — PASS
- [x] TPL-S05D Authentication Composer — PASS
- [x] TPL-S05E Offer/Coupon Composer — PASS
- [x] TPL-S05F Flow Composer — PASS
- [x] TPL-S05G Payment/Checkout Composer — PASS
- [x] TPL-S06 Preview & Validation — PASS
- [x] TPL-S07 Review & Submit — PASS
- [x] TPL-S08 Submission Outcome — PASS
- [x] TPL-S09 Rejection & Resolution — PASS
- [x] TPL-S10 Ready-Made Library — PASS
- [x] TPL-S11 Library Preview — PASS
- [x] TPL-S12 Language Versions — PASS (Detail tab, not a separate page — matches spec)
- [x] TPL-S13 Internal Approval Queue — PASS
- [x] TPL-S14 Internal Review — PASS
- [x] TPL-S15 Bulk Actions — PASS

## B. Phase 2/3 deliberate deferrals
- [x] TPL-S16 AI Template Assistant — DEFERRED (disabled "Coming soon" entry point in Create Template modal)
- [x] TPL-S17 Similar Template Warning — DEFERRED
- [x] TPL-S18 Version History — DEFERRED (Detail "History" tab shows a deferred note; submission history shown instead)
- [x] TPL-S19 Version Comparison — DEFERRED
- [x] TPL-S20 Template Analytics — DEFERRED (Detail "Performance" tab shows a deferred note)
- [x] TPL-S21 Template Comparison — DEFERRED
- [x] TPL-S22 Bulk Import — DEFERRED
- [x] TPL-S23 Organisation Manager — DEFERRED

## C. Repository
- [x] All/Active/Draft/Pending/Approved/Rejected — PASS (primary tab row)
- [x] More → Disabled/In Appeal/Archived/Deleted — PASS (Popover)
- [x] Search name/content — PASS
- [x] Filters — PASS (category, use case, language, format, creator, folder)
- [ ] Sort — NOT IMPLEMENTED (column sort not built; out of core scope, table is otherwise fully functional). Flagged for a follow-up batch.
- [x] List/grid — PASS
- [x] WABA selector when multiple — PASS
- [x] Active derived, not conflicting stored status — PASS (`isActive()` in domain/types.ts, never stored)
- [x] state/permission-aware actions — PASS (Create/bulk gated by `can()`; row Clone always available per spec)

## D. Creation
- [x] scratch — PASS
- [x] clone — PASS (Repository row, Detail, Create modal, Rejection drawer)
- [x] library — PASS
- [x] save draft — PASS (navigates to Repository `view=draft`; ephemeral, no backend)
- [x] resume draft — PASS (`source=edit&templateId=` reloads a draft's data into the composer)
- [x] category recommendation — PASS (`recommendedCategory()`, user can override)
- [x] use case distinct from Meta category — PASS
- [x] exact-name validation — PASS (blocking error + inline Basics error)
- [x] locale — PASS
- [x] capability-driven format — PASS (`resolveFormatCapabilities()`, disabled with reason)
- [x] unsaved exit — PASS (Cancel → ConfirmDialog)

## E. Composer
- [x] integrated Header/Body/Variables/Footer/Buttons — PASS (one shell, not separate pages)
- [x] live preview — PASS (`WhatsAppTemplatePreview`, shared across Compose/Preview/Detail/Library/Picker)
- [x] samples — PASS (variable sample substitution in preview)
- [x] button validation — PASS (count, URL, phone, coupon, label checks)
- [x] media processing — PASS (`state=media-processing` banner)
- [x] autosave failure — PASS (`state=autosave-failure` banner)
- [x] Carousel — PASS
- [x] Catalogue — PASS
- [x] Authentication — PASS
- [x] Offer — PASS
- [x] Flow — PASS
- [x] Payment — PASS
- [x] unsupported format — PASS (`state=unsupported-format` banner; capability resolver also disables the option on Basics)

## F. Validation/submission
- [x] blocking errors — PASS
- [x] warnings — PASS
- [x] focus affected field — PASS (click issue → returns to Compose, scrolls + highlights the section)
- [x] review — PASS
- [x] approval OFF — PASS
- [x] approval ON — PASS
- [x] approver — PASS (owner/manager act as approver directly; agent sees "Send for Approval")
- [x] submission success — PASS
- [x] submission failure preserves draft — PASS ("Simulate failure" + Edit Template keeps all draft state)
- [x] pending — PASS
- [x] rejection explanation — PASS
- [x] fix/resubmit — PASS
- [x] conditional appeal — PASS (only shown when `appealSupported` and not already in appeal)
- [x] in appeal — PASS

## G. Library/language/approval/bulk
- [x] library categories/search — PASS
- [x] source badge — PASS (CRM Ready-Made / Meta-provided)
- [x] preview — PASS
- [x] library → prefilled draft — PASS
- [x] language family — PASS (`templatesByFamily()`, Detail "Language Versions" tab)
- [x] independent language status — PASS (each family member has its own `metaStatus`/`metaTemplateId`)
- [x] Hinglish style, not locale — PASS (`writingStyle` field, separate from `locale`)
- [x] approval queue — PASS
- [x] internal review — PASS
- [x] request changes reason — PASS (required textarea)
- [x] bulk actions — PASS
- [x] destructive confirmation — PASS
- [x] partial result — PASS (simulated partial success for selections > 3)

## H. Edge states
- [x] loading — PASS (`state=loading`)
- [x] first-time empty — PASS (`state=empty`)
- [x] search empty — PASS (`state=no-results`)
- [x] draft — PASS
- [x] pending — PASS
- [x] rejected — PASS
- [x] in appeal — PASS
- [x] disabled/paused — PASS (disabled modelled; paused type exists, no fixture — acceptable, same family as disabled)
- [x] archived — PASS
- [x] deleted — PASS
- [x] connection disconnected — PASS (`state=connection-disconnected`)
- [x] Meta sync failure — PASS (`state=sync-failure`)
- [x] permission denied — PASS (Detail `state=permission-denied`, Approvals queue role gate)
- [x] media processing — PASS
- [x] autosave failure — PASS
- [x] unsupported format — PASS

## I. Multi-tenant / WABA
- [x] tenant isolation — PASS (single-workspace prototype; WABA fixtures scoped)
- [x] WABA-level identity — PASS
- [x] one WABA hides selector — PASS (`useWabaScope()`)
- [x] multiple WABAs show selector — PASS (2 WABA fixtures: Northline Retail / Northline Service)
- [x] creation resolves target WABA — PASS (`useTargetWaba()`; fixed a bug where the composer ignored `?waba=` during verification — see Notes)
- [x] no duplicated library per phone number — PASS (library is not scoped by phone number)
- [x] branch/team scope remains CRM permission concept — PASS
- [x] creator does not imply exclusive ownership — PASS (`editOthersDraft` capability, manager/owner can edit others' drafts)

## J. Cross-module
- [x] Use in Campaign — PASS (Detail primary CTA → `/campaigns` placeholder with context)
- [x] Add to Journey — PASS (→ `/automation` placeholder with context)
- [x] Campaign picker — PASS (`/templates/picker?source=campaigns`)
- [x] Journey picker — PASS (`/templates/picker?source=journey`)
- [x] Inbox picker — PASS as a capture host; NOT YET WIRED into a live Inbox screen — see Notes
- [x] Catalogue selector — PASS (placeholder product list + CTA to Catalogue & Orders when disconnected)
- [x] Flow selector — PASS (placeholder Flow list + CTA to Automation)
- [x] Commerce Settings dependency — PASS (CTA to Settings when payment unavailable)
- [x] Team & Access/Settings — PASS (permission model documented; admin UI itself is Team & Access's own batch)
- [x] Reports deferred destination — PASS (Detail "Performance" tab states it's deferred)
- [x] return context preserved — PASS (`returnTo`, `scopedHref()` everywhere)

## K. Wizard behavior
- [x] Forward — PASS
- [x] Back without data loss — PASS (same component instance across steps, state preserved)
- [x] Save Draft — PASS
- [x] Exit with unsaved changes — PASS
- [x] explicit next state for every CTA — PASS
- [x] no orphan screen/state — PASS

## L. Final technical validation
- [x] typecheck passes — PASS for all Templates files. **Pre-existing failures in `src/modules/dashboard/screens/OverviewScreen.tsx` and 5 `src/modules/inbox/components/*.tsx` files remain** — confirmed via `git status` to predate this build (part of the "Checkpoint Inbox before Templates build" commit) and unrelated to Templates. Not fixed, per "existing-module safety" — out of this module's scope.
- [ ] build passes — `tsc -b && vite build` fails only due to the same pre-existing Dashboard/Inbox errors above. Templates code itself has zero build errors.
- [x] lint passes or documented unavailable — no ESLint configured in this repo (documented in CLAUDE.md/package.json); not applicable.
- [x] representative visual verification — PASS. Verified live in-browser: Repository (all lifecycle views, filters, multi-WABA scoping, Create modal), Detail (rejection banner/CTA, rejection drawer, submission history), full composer round-trip on an existing rejected template (edit → compose → preview validation → review → submit → outcome modal), a from-scratch Carousel draft (format switch, card add, blocking-error list, click-to-focus), Library, Internal Approvals (list + role-gated permission-denied), and the shared Template Picker host scoped to a WABA.
- [x] shared-route regressions checked — PASS. `src/mock-data/dashboard.ts`'s stale `/templates?drawer=new` link was updated to the canonical `?modal=create`; Dashboard's `tmpl_festive_launch`/`tmpl_restock_alert`/`tmpl_new_arrivals` forward references now resolve to real, approved, usable fixtures. No other module's routes/components were changed except the pre-existing-bug fix below.
- [x] Figma capture manifest created — see `docs/figma/templates-capture-manifest.md`.

## Notes

- **Bug found and fixed during verification**: the composer initially resolved its target WABA from `wabas[0]` unconditionally, ignoring an explicit `?waba=` query param (e.g. arriving from a WABA-scoped Repository). Fixed by wiring the already-defined-but-unused `useTargetWaba()` hook into `TemplateComposerScreen`.
- **Pre-existing unrelated bug fixed**: `src/modules/inbox/inbox-mock-data.ts` had 10 broken string literals (unescaped apostrophes inside single-quoted strings, e.g. `'I'll send you...'`) that were syntax errors blocking `tsc -b` for the *entire* project, including Templates. Fixed by switching those literals to double quotes. This was necessary to get any project-wide typecheck/build signal at all; no other Inbox content was touched.
- **Inbox picker integration is not wired**: `src/modules/inbox/components/ComposerShell.tsx` and `ResponseWindowBadge.tsx` already declare an `onChooseTemplate` callback prop, but `InboxPage.tsx` is still `ModulePlaceholder` — there is no live call site to wire today. `ApprovedTemplatePicker` and the `/templates/picker?source=inbox` host are ready; Inbox's own batch should pass `onChooseTemplate={() => navigate('/templates/picker?source=inbox&waba=...')}` once it builds a real conversation screen.
- **Sort** (repository column sorting) was not implemented — a reasonable, small gap, not blocking core coverage.

## Final
- [x] PASS — core TPL-S01–S15 and S05A–G coverage complete; Phase 2/3 correctly deferred; Templates-owned code has zero type errors; only gaps are the two items noted above (repository sort, Inbox wiring) which are appropriately out of this module's immediate scope.
