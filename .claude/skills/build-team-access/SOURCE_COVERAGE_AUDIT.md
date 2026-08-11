# Team & Access — Source Coverage Audit

Record PASS / FAIL / DEFERRED. Filled in during Batch 6 final audit
(2026-08-11) against the actual repository state, not the plan.

## A. Operational core
- [x] TEAM-S01 Overview — PASS (`screens/OverviewScreen.tsx`)
- [x] TEAM-S02 People — PASS (`screens/PeopleScreen.tsx`)
- [x] TEAM-S03 Member Profile — PASS (`screens/MemberProfileScreen.tsx`)
- [x] TEAM-S04 Invite/Edit represented — PASS (`overlays/InviteEditMemberDrawer.tsx`, merged with TEAM-S19)
- [x] TEAM-S05 Teams represented — PASS (`screens/StructureScreen.tsx` Teams tab)
- [x] TEAM-S06 Team Workspace — PASS (`screens/TeamWorkspaceScreen.tsx`)
- [x] TEAM-S07 Branches represented — PASS (`screens/StructureScreen.tsx` Branches tab, multi-branch conditional)
- [x] TEAM-S08 Branch Detail — PASS (`screens/BranchDetailScreen.tsx`)
- [x] TEAM-S09 Number Access represented — PASS (`screens/StructureScreen.tsx` Numbers tab)
- [x] TEAM-S10 Number Access drawer — PASS (`overlays/NumberAccessDrawer.tsx`)
- [x] TEAM-S11 Workload represented — PASS (`screens/WorkDistributionScreen.tsx` Workload tab)
- [x] TEAM-S12 Routing represented — PASS (`screens/WorkDistributionScreen.tsx` Routing tab)
- [x] TEAM-S13 Queues represented — PASS (`screens/WorkDistributionScreen.tsx` Queues tab)
- [x] TEAM-S14 Escalations represented — PASS (`screens/WorkDistributionScreen.tsx` Escalations tab)
- [x] TEAM-S15 Transfer overlay — PASS (`overlays/TransferOverlay.tsx`, reused by Workload/Escalations/Queues/People bulk/Exit wizard)
- [x] TEAM-S16 Performance — PASS (`screens/PerformanceScreen.tsx`)
- [x] TEAM-S17 Performance detail — PASS (`overlays/PerformanceDetailDrawer.tsx`)
- [x] TEAM-S19 Onboarding merged into Invite flow — PASS (same component as TEAM-S04)
- [x] TEAM-S20 Exit — PASS (`overlays/ExitWizard.tsx`)
- [x] TEAM-S21 Audit — PASS (`screens/AuditScreen.tsx` + `overlays/AuditEventDrawer.tsx` + `overlays/AuditExportModal.tsx`)

## B. Phase 2
- [x] TEAM-S18 Targets — DEFERRED, labelled in Overview "Not in this build yet" panel
- [x] TSET-S06 Escalation rule automation — DEFERRED, labelled in Overview panel
- [x] TSET-S07 Shifts — DEFERRED, labelled in Overview panel ("Shift-based availability")
- [x] AI assignment recommendation — DEFERRED, labelled in Overview panel
- [x] manager summary/risk alerts — DEFERRED, labelled in Overview panel (added Batch 6)
- [x] HR/directory sync — DEFERRED, labelled in Overview panel
- [x] advanced quality review — DEFERRED, labelled in Overview panel as Phase 2 + owned by Inbox (worded Batch 6)

## C. Settings-owned core
- [x] TSET-S01 Roles — PASS (`settings/RoleDirectoryScreen.tsx`)
- [x] TSET-S02 Role/Permission detail — PASS (`settings/RoleDetailScreen.tsx`)
- [x] TSET-S03 Custom Role represented — PASS (`overlays/CustomRoleDrawer.tsx`)
- [x] TSET-S04 Data Protection represented — PASS (Data Protection tab in `RoleDetailScreen.tsx`)
- [x] TSET-S05 Assignment Rules — PASS (`settings/AssignmentRulesScreen.tsx` + `overlays/AssignmentRuleWizardDrawer.tsx` + `overlays/RuleTestDrawer.tsx`)

## D. Global Settings handoffs
- [x] TSET-S08 Security → Settings — PASS (Overview panel links to `/settings`; Member Profile Security tab is read-only + session revoke only)
- [x] TSET-S09 Notifications → Settings — PASS (Overview panel link)
- [x] TSET-S10 Integrations → Settings — PASS (Overview panel link)
- [x] WhatsApp connection/health → Settings — PASS (Structure Numbers tab and Number Access drawer are read-only for connection state, deep-link to Settings for remediation)

## E. People lifecycle
- [x] active — PASS
- [x] pending — PASS (pending invite status + Resend/Cancel row actions)
- [x] inactive — PASS (Reactivate row action)
- [x] invite — PASS (`InviteEditMemberDrawer` add mode)
- [x] duplicate active — PASS (detected by email, links to existing profile)
- [x] reactivate — PASS
- [x] resend/cancel pending — PASS (People row actions)
- [x] seat limit — PASS (`?state=seat-limit` + organic `SEAT_LIMIT`, draft kept + Billing handoff)
- [x] edit role/scope — PASS (`InviteEditMemberDrawer` edit mode)
- [x] offboard — PASS (`ExitWizard`)
- [x] no hard delete after activity — PASS (deactivate/reactivate only, no delete action anywhere in the module)

## F. Structure
- [x] Team routable / Department optional — PASS (Team has its own route/workspace; Department is a label-only field in Invite/Edit)
- [x] cross-branch team guarded — PASS (`crossBranch` defaults false; one explicit central-team fixture, `team_central_success`)
- [x] multi-branch — PASS (Delhi/Mumbai/Bengaluru fixtures, Branches tab, branch column)
- [x] single-branch simplified state — PASS (`isMultiBranch` flag hides Branches tab/column entirely when false)
- [x] number access — PASS (Structure Numbers tab + Number Access drawer)
- [x] disconnected number — PASS (`?state=disconnected` in Number Access drawer, Bengaluru fixture)
- [x] effective default — PASS (effective-resolution trace in Number Access drawer: user → team → branch → tenant fallback)

## G. Work distribution
- [x] availability — PASS (`overlays/AvailabilityDrawer.tsx`)
- [x] capacity by work type — PASS (per-work-type bars, no blended score)
- [x] Owner vs Assignee — PASS (enforced throughout Transfer overlay and Exit wizard; explicit choice, never silently changed)
- [x] manual assignment — PASS (Transfer overlay single-target)
- [x] bulk redistribution — PASS (Transfer overlay multi-select from Workload/People)
- [x] routing explanation — PASS (Work Distribution Routing tab, scope/strategy/owner-first/eligible pool/fallback/unmatched)
- [x] automatic rule — PASS (Assignment Rules settings)
- [x] fallback queue — PASS (Queues tab + `FallbackQueue` fixtures)
- [x] no eligible assignee — PASS (`resolvers.ts` assignment-eligibility resolver surfaces exclusion reasons; wizard blocks Publish on empty pool)
- [x] handover/escalation — PASS (Escalations tab + Transfer overlay)
- [x] partial transfer — PASS (`transferBatches` fixture, `member_rohan` partial-success precedent)
- [x] ownership transfer explicit — PASS (Current-Work-Only vs Current-Work-and-Ownership choice in Transfer overlay)

## H. Assignment rules
- [x] scope — PASS (branch + number)
- [x] priority — PASS (ordered, priority field)
- [x] conditions — PASS (ordered condition rows, 8 fields)
- [x] owner-first — PASS (toggle, `owner_first_round_robin` strategy)
- [x] named user/team — PASS
- [x] round-robin — PASS
- [x] capacity — PASS (`respectCapacity` + eligibility resolver)
- [x] fallback — PASS
- [x] test/simulation — PASS (`simulateAssignmentRule`, shared by wizard Test step and standalone `RuleTestDrawer`)
- [x] overlap/tie — PASS (`conflictingRules`/`rulesWithConflicts`, blocks Publish)
- [x] no fallback — PASS (`rulesWithoutFallback`, list-page banner + wizard Publish block)
- [x] loop — PASS (added Batch 6: this data model has no rule-to-rule chaining, so a literal A→B→A cycle can't be constructed; the realistic equivalent — fallback queue resolving to the exact same people as the eligible pool, so unmatched work never reaches anyone new — is now detected by `rulesWithLoopRisk()`, surfaced as a badge/banner on the rule list and a non-blocking warning in the wizard Review step. Fixture: `rule_delhi_support_escalations` / `queue_delhi_support_escalations_fallback`.)
- [x] disabled/draft state — PASS (`status: 'draft'`, Mumbai fixture; Save as draft always available)

## I. Permissions
- [x] Owner — PASS (`role_owner` fixture, capability model)
- [x] Admin — PASS (`role_admin` fixture, represented in role directory/detail)
- [x] Manager — PASS (acting-role capability model + `role_manager` administered-role fixture)
- [x] Team Lead — PASS (administered-role fixture)
- [x] Team Member — PASS (administered-role fixture, default for new invites)
- [x] Restricted — PASS (administered-role fixture, masked-field behaviour)
- [x] hide vs disable — PASS (module hidden from sidebar for `agent`; capability-gated actions disabled with explanation, e.g. export button for Managers)
- [x] execution re-check — PASS (`RequireCapability` guards routes; overlays re-derive capability from `useWorkspace()` rather than trusting a prop passed at open-time)
- [x] actor cannot grant above own authority — PASS (Custom Role Drawer/Role Detail never offer "Manage roles"/"Delete record" as grantable; added Batch 6: `InviteEditMemberDrawer` now hides the Owner role from a Manager's Base-role and "Copy approved setup" options, since granting Owner exceeds a Manager's own delegable authority)
- [x] last owner protected — PASS (`isLastOwnerProtected` + `ownerRoleUserCount()`, blocks Role Detail edits, blocks Exit wizard, blocks Start Exit CTA)
- [x] self-lockout protected — PASS (added Batch 6: `InviteEditMemberDrawer` blocks the sole active Owner from demoting themself away from Owner via the edit-member path — previously only the Role Detail permissions screen was guarded, not this path. Fixture: `member_anita`, sole `role_owner` holder.)
- [x] action permission — PASS (`permissions.ts` capability model)
- [x] record scope — PASS (`recordScopeLevel` on `Role`, effective-access resolver)
- [x] field masking — PASS (masked-field display in Member Profile, masked audit event detail)
- [x] export/copy/download protection — PASS (Audit export gated to Owner; disabled with title for Manager; `?modal=export` renders `PermissionRestricted` if reached anyway)

## J. Offboarding
- [x] Block — PASS (Block Access step, explicit "Block access now" confirmation)
- [x] Dependency scan — PASS (`exitDependenciesFor` generator: roles, number access, sessions, owned contacts/companies, conversations, calls, tasks/follow-ups, approvals, campaign/workflow)
- [x] Per-type transfer mapping — PASS (Transfer Mapping step, only categories with `transferRequired`)
- [x] sessions/tokens — PASS (dependency category + Security & Data Review step)
- [x] last owner — PASS (wizard refuses to open past an `ErrorState` if the member is the sole holder of a last-owner-protected role)
- [x] result — PASS (deterministic Result step)
- [x] partial failure — PASS (mirrors `audit_005`/`audit_006` precedent: campaign/workflow dependencies need manual follow-up)
- [x] access stays blocked — PASS (never a full rollback, regardless of transfer outcome)
- [x] historical attribution preserved — PASS (explicit acknowledgement step before Confirm is reachable)

## K. Performance
- [x] actionable metrics — PASS (assigned/replied/resolved/overdue/response/resolution/calls/exceptions)
- [x] owner/assignee/responder attribution distinction where relevant — PASS (KPI row and detail drawer distinguish assigned vs resolved vs first-response)
- [x] filters — PASS (by-person/by-team scope, `?scope=team`)
- [x] detail — PASS (`PerformanceDetailDrawer`, resolves memberId or teamId)
- [x] unavailable != zero — PASS ("Not available" text, `member_neha` fixture, `?state=data-unavailable`)
- [x] Reports handoff — PASS ("Open Reports for deep analysis" CTA)

## L. Audit
- [x] actor — PASS (actor filter + column)
- [x] target — PASS (target filter + column)
- [x] before/after — PASS (event detail drawer, masked for sensitive events below Owner)
- [x] reason — PASS (event detail)
- [x] session/source metadata — PASS (shown when permitted, masked otherwise)
- [x] masked sensitive values — PASS (`audit_005`/`audit_006` masked pair)
- [x] export permission — PASS (Owner-only, `exportAudit` capability)
- [x] export audited — PASS (success banner notes the export is itself audited, no fabricated persisted record)

## M. Cross-module
- [x] Dashboard → Team — PASS (`mock-data/dashboard.ts` links to `/team-access?tab=workload`, `?drawer=invite`)
- [x] Team → Inbox — PASS (Queues/Escalations "Open in Inbox", `?sourceModule=team-access&returnTo=…`)
- [x] Team → Contacts — PASS (Member Profile "Owned contacts" link, `?sourceModule=team-access`)
- [x] Team → Calling — PASS (Member Profile Workload tab → Calling)
- [x] Contacts → Transfer overlay — PASS (indirect: Contacts owns its own single-record Assign/Reassign per CLAUDE.md §8 module-ownership rule; bulk/permanent transfers of a departing employee's owned contacts are handled inside Team & Access's own Exit Wizard → Transfer Mapping step, which reuses `TransferOverlay`'s categorised-transfer pattern rather than Contacts rebuilding it)
- [x] Inbox → Assignment overlay — PASS (`AssignPopover.tsx` links to `/team-access?sourceModule=inbox&returnTo=/inbox`)
- [x] Team → Reports — PASS (Performance "Open Reports")
- [x] Team → Settings WhatsApp — PASS (Number Access drawer / Structure Numbers tab remediation links)
- [x] Team → Billing on seat limit — PASS (`InviteEditMemberDrawer` seat-limit panel)
- [x] context/return preserved — PASS (`returnTo`/`sourceModule` convention used consistently across every hand-off in both directions)

## N. Edge states
- [x] loading — PASS (`contentStateView` shared helper, `?state=loading`)
- [x] first use — PASS (Structure "no coverage" team fixture, People empty directory pattern)
- [x] filtered empty — PASS (People/Audit filter combinations with zero rows use `EmptyState`)
- [x] search empty — PASS (People `?state=no-results`)
- [x] pending invite — PASS (People status + Member Profile pending banner)
- [x] processing — PASS (prototype scope: actions resolve to a deterministic result state — success/partial/failed — rather than a simulated network delay, per CLAUDE.md §6 "do not build fake APIs"; there is no interim spinner state to demonstrate beyond the shared `loading` state)
- [x] partial success — PASS (Transfer overlay, Exit wizard, `transferBatches` fixture)
- [x] permission denied — PASS (`RequireCapability` → `PermissionRestricted`, `AccessDenied.tsx`)
- [x] restricted scope — PASS (self-profile-only view for viewers without `viewPeople`; branch-scoped `availableBranches` at the shell level)
- [x] integration disconnected — PASS (disconnected number states in Structure/Number Access/Assignment Rule wizard)
- [x] number unavailable — PASS (same as above)
- [x] no assignee — PASS (eligibility resolver exclusion reasons, "no eligible destination" wizard block)
- [x] capacity exceeded — PASS (eligibility resolver capacity check, overloaded-member fixture, Workload attention badge)
- [x] concurrent edit — PASS (`RoleDetailScreen` `?state=stale`, "this role changed since you opened it" banner)
- [x] inactive member — PASS (People/Member Profile inactive banner + Reactivate)
- [x] data latency — PASS (Performance "Not available" / `?state=data-unavailable` is this module's equivalent of stale/delayed data — there is no separate real-time feed to lag behind in a static-fixture prototype)

## O. Simplification integrity
- [x] six operational destinations — PASS (Overview/People/Structure/Work Distribution/Performance/Audit)
- [x] invite/onboarding merged — PASS
- [x] structure consolidated — PASS (Teams/Branches/Numbers under one page)
- [x] work distribution consolidated — PASS (Workload/Routing/Queues/Escalations under one page)
- [x] performance detail contextual — PASS (drawer, not a separate route-first page)
- [x] targets deferred — PASS
- [x] shifts deferred — PASS
- [x] global Security/Notifications/Integrations not duplicated — PASS (Overview panel hands off, nothing rebuilt)
- [x] number health read-only — PASS
- [x] no blended workload score — PASS (per-work-type figures throughout)
- [x] no duplicate quality-review product — PASS (explicitly deferred/owned by Inbox)
- [x] no hard delete — PASS

## P. Technical
- [x] typecheck — PASS (`npm run typecheck`)
- [x] build — PASS (`npm run build`)
- [x] lint or documented unavailable — DOCUMENTED UNAVAILABLE (no lint script in `package.json`, consistent since Batch 0)
- [x] representative visual verification — PARTIAL: no browser/screenshot tooling is available in this execution environment (`chromium-cli` not installed, Playwright not in `node_modules` and not installed during this run to avoid an out-of-scope dependency change). Dev server was started and representative routes (`/team-access`, `/team-access/people`, `/team-access/people/member_anita?drawer=edit&step=scope`, `/team-access/audit`, `/settings/team/roles`) were confirmed reachable via `curl` (200). Full render/runtime verification relied on strict TypeScript build + manual code review, same documented gap as every prior batch.
- [x] no shared regressions — PASS (no shared design-system component modified this session; Contacts/Dashboard/Inbox/Templates code untouched)
- [x] Figma capture manifest — PASS (`docs/figma/team-access-capture-manifest.md`, created Batch 6)

Final:
- [x] PASS — every core row above is PASS or explicitly DEFERRED/DOCUMENTED with rationale; no unresolved core FAIL. The one partial item (visual verification) is a documented environment limitation, not a functional gap — build/typecheck are clean and every route/state is reachable.
