# Team & Access Module — Figma Capture Manifest

Captures are organized in recommended order: primary pages first, then
drawers/wizards, then Settings-owned sub-trees, then role/scope/permission
states, then partial-success and edge states.

Use desktop viewport (1440 × 900) unless noted. Every URL is reproducible in
the prototype — role/scope come from the shared shell (`?role=`, `?branchId=`
/ `?scope=`, `?whatsappNumberId=`), module state comes from `?state=` /
`?drawer=` / `?modal=` / `?wizard=` / `?tab=` / `?view=`. Default acting role
is `owner` (Anita Sharma) unless a row specifies otherwise.

Figma is a review/handoff canvas captured from these routes after visual
validation — it was not used to construct the screens (CLAUDE.md §1/§3).

---

## 1. Primary pages — six operational destinations

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 1 | TEAM-S01 — Overview | `/team-access` | KPIs, attention cards, role-gated performance snapshot, "Not in this build yet" Phase-2 panel |
| 2 | TEAM-S01 — Overview, cross-module return | `/team-access?sourceModule=inbox&returnTo=/inbox` | Back breadcrumb/button honouring the Inbox AssignPopover hand-off |
| 3 | TEAM-S02 — People directory | `/team-access/people` | Status/branch/team/role/number filters, search, multi-branch Branch column |
| 4 | TEAM-S02 — People, bulk selection | `/team-access/people` + select rows | Selection bar, "Transfer selected work" bulk action |
| 5 | TEAM-S03 — Member Profile | `/team-access/people/member_vikram` | Overview/Access/Workload/Activity/Security tabs |
| 6 | TEAM-S05-S10 — Structure, Teams tab | `/team-access/structure` | Team/lead/branch/members/workload/coverage/queue-health table |
| 7 | TEAM-S05-S10 — Structure, Branches tab | `/team-access/structure?view=branches` | Branch/manager/teams/users/coverage/workload-flags (multi-branch only) |
| 8 | TEAM-S05-S10 — Structure, Numbers tab | `/team-access/structure?view=numbers` | Read-only connection/quality/messaging + access-grant counts + effective default |
| 9 | TEAM-S06 — Team Workspace | `/team-access/teams/team_delhi_sales` | Overview/Members/Numbers/Workload/Routing/Activity tabs |
| 10 | TEAM-S08 — Branch Detail | `/team-access/branches/branch_delhi` | Overview/Teams/Numbers/Access boundary/Work health/Activity tabs |
| 11 | TEAM-S11-S15 — Work Distribution, Workload | `/team-access/work` | Per-member open/overdue/calls/leads/tasks/follow-ups, capacity bars, attention badge |
| 12 | TEAM-S11-S15 — Work Distribution, Routing | `/team-access/work?view=routing` | Scope/strategy/owner-first/eligible pool/fallback/unmatched summary |
| 13 | TEAM-S11-S15 — Work Distribution, Queues | `/team-access/work?view=queues` | Queue/scope/waiting/oldest/SLA-risk/coverage cards, "Open in Inbox" |
| 14 | TEAM-S11-S15 — Work Distribution, Escalations | `/team-access/work?view=escalations` | Reason/SLA/owner-vs-assignee/handover-note completeness |
| 15 | TEAM-S16-S17 — Performance | `/team-access/performance` | KPI row, by-person/by-team rollup |
| 16 | TEAM-S21 — Audit | `/team-access/audit` | Actor/event-type/branch/number/date filters |

---

## 2. Drawers / wizards / overlays

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 17 | TEAM-S04+S19 — Invite member | `/team-access/people?drawer=invite&step=identity` | Guided Identity → Role & Scope → Number Access → Review |
| 18 | TEAM-S04+S19 — Copy approved setup | `/team-access/people?drawer=invite&step=scope` + select "Copy from" | Prefilled, still-editable fields |
| 19 | TEAM-S04+S19 — Edit member | `/team-access/people/member_meera?drawer=edit&memberId=member_meera&step=scope` | Same drawer, edit mode, audit-trail note (`memberId` is required as an explicit query param — the overlay mounts outside the `:memberId` route match, so it can't read `useParams`) |
| 20 | TEAM-S09-S10 — Number Access drawer | `/team-access/structure?view=numbers&drawer=access&numberId=wa_delhi_sales` | Team/user grants, branch fallback, effective-resolution trace |
| 21 | TEAM-S11-availability — Availability change | `/team-access/work?drawer=availability&memberId=member_rohan` | Availability + capacity-by-work-type, keep/hand-over/route-new-only choice |
| 22 | TEAM-S15 — Transfer overlay (single) | `/team-access/work?modal=transfer&memberIds=member_rohan` | Selected-work summary by entity type, Current-Work-Only vs +Ownership choice |
| 23 | TEAM-S15 — Transfer overlay (bulk) | `/team-access/people?modal=transfer&memberIds=member_rohan,member_meera` | Grouped bulk summary |
| 24 | TEAM-S17 — Performance detail | `/team-access/performance?drawer=detail&subject=member_vikram` | Person-level metrics |
| 25 | TEAM-S17 — Performance detail (team rollup) | `/team-access/performance?scope=team&drawer=detail&subject=team_delhi_sales` | Team-level metrics |
| 26 | TEAM-S20 — Exit wizard, Block | `/team-access/people/member_meera?wizard=exit&step=block&memberId=member_meera` | Reason select, explicit "Block access now" confirmation (`memberId` required as an explicit query param, same reason as row 19) |
| 27 | TEAM-S20 — Exit wizard, Dependency Scan | `…&wizard=exit&step=dependencies&memberId=member_meera` | Roles/number access/sessions/owned contacts/conversations/calls/tasks/approvals/campaigns |
| 28 | TEAM-S20 — Exit wizard, Transfer Mapping | `…&wizard=exit&step=transfer&memberId=member_meera` | Only `transferRequired` categories, prefilled `defaultRecipientId` |
| 29 | TEAM-S20 — Exit wizard, Safeguards | `…&wizard=exit&step=safeguards&memberId=member_meera` | "Historical attribution stays unchanged" acknowledgement gate |
| 30 | TEAM-S20 — Exit wizard, Result (partial) | `/team-access/people/member_ritu?wizard=exit&step=result&memberId=member_ritu` | Deterministic partial success, retry affordance, access stays blocked (`member_ritu` is the documented partial-follow-up precedent, same as row 69) |
| 31 | TEAM-audit-event — Audit Event detail | `/team-access/audit?drawer=event&eventId=audit_005` | Masked summary/before-after for sensitive event, below-Owner viewer |
| 32 | TEAM-audit-event — Related events | `/team-access/audit?drawer=event&eventId=audit_006` | `audit_005 ↔ audit_006` walk in either direction |
| 33 | TEAM-audit-export — Export modal (Owner) | `/team-access/audit?modal=export&role=owner` | Export form, "this export is itself audited" note |
| 34 | TEAM-audit-export — Export modal (Manager, denied) | `/team-access/audit?modal=export&role=manager` | `PermissionRestricted` in place of the form |

---

## 3. Settings-owned sub-trees

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 35 | TSET-S01 — Role directory | `/settings/team/roles` | Standard/custom, user count, scope, risk, last changed |
| 36 | TSET-S02 — Role Detail, Module Actions | `/settings/team/roles/role_team_lead` | Grouped progressive-disclosure accordion |
| 37 | TSET-S02 — Role Detail, last-owner protected | `/settings/team/roles/role_owner` | Fully disabled toggles + protection banner |
| 38 | TSET-S02 — Role Detail, stale/concurrent edit | `/settings/team/roles/role_manager?state=stale` | "This role changed since you opened it" banner |
| 39 | TSET-S02 — Change preview, high-risk approval | `/settings/team/roles/role_manager?modal=change-preview&approval=required` | Before/after diff, "Request approval" primary action |
| 40 | TSET-S03 — Custom Role Drawer | `/settings/team/roles?drawer=create&step=purpose` | Name/Purpose → Module Actions → Record Scope → Data Protection → Review |
| 41 | TSET-S05 — Assignment Rules list | `/settings/routing` | Ordered rule list, priority-conflict / no-fallback / fallback-loop-risk badges |
| 42 | TSET-S05 — Assignment Rules, conflict banner | `/settings/routing?state=conflict` | Forced priority-conflict banner |
| 43 | TSET-S05 — Assignment Rules, no-fallback banner | `/settings/routing?state=no-fallback` | Forced no-fallback banner |
| 44 | TSET-S05 — Assignment Rules, loop-risk banner | `/settings/routing?state=loop-risk` | Forced fallback-loop-risk banner (organic fixture: `rule_delhi_support_escalations`) |
| 45 | Assignment Rule wizard, create | `/settings/routing?wizard=create&step=scope` | 7-step Scope → Conditions → Strategy → Capacity → Fallback → Test → Review |
| 46 | Assignment Rule wizard, Test step | `…&wizard=create&step=test` | Matched rule → eligible pool → excluded + reasons → selected destination → fallback trace |
| 47 | Assignment Rule wizard, Publish blocked | `…&wizard=edit&ruleId=rule_mumbai_sales_default&step=review` | No-fallback draft fixture, Publish disabled, Save as draft available |
| 48 | Standalone rule test | `/settings/routing?drawer=test&ruleId=rule_delhi_sales_default` | Read-only simulation reusing the same trace |

---

## 4. Role / scope / permission states

| # | Scenario | URL | What to capture |
|---|---|---|---|
| 49 | Acting as Owner | `/team-access?role=owner` | Full module, all six destinations, Settings links visible |
| 50 | Acting as Manager | `/team-access?role=manager` | Roles/Audit-export/Assignment-Rules owner-only actions disabled with explanation |
| 51 | Acting as Agent (hidden) | `/dashboard?role=agent` | Team & Access absent from sidebar entirely (module-level hide) |
| 52 | Deep link as Manager to owner-only area | `/settings/team/roles?role=manager` | `PermissionRestricted` full-page state |
| 53a | Self-profile view (deep link, own record) | `/team-access/people/member_meera?role=agent` (`member_meera` is `user_meera`, the acting Agent) | Full own-profile view — the module is hidden from an Agent's sidebar entirely, but a direct deep link to their own record still resolves |
| 53b | Restricted profile (deep link, another's record) | `/team-access/people/member_vikram?role=agent` | "Restricted profile" `EmptyState` — an Agent lacks `viewPeople` and this isn't their own record |
| 54 | Multi-branch scope | `/team-access?branchId=branch_delhi` | Branch selector, branch-scoped counts |
| 55 | Privilege escalation guard | `/team-access/people?drawer=invite&step=scope&role=manager` | Owner role absent from Base-role and "Copy approved setup" options, hint text explaining why |
| 56 | Self-lockout guard | `/team-access/people/member_anita?drawer=edit&memberId=member_anita&step=scope&role=owner` + change Base role | Blocking panel: sole active Owner (`member_anita` / `user_anita`) can't demote themself, Continue/Save disabled |
| 57 | Last-owner removal blocked (Exit) | `/team-access/people/member_anita?wizard=exit&step=block&memberId=member_anita` | `ErrorState` refusing to open the wizard |

---

## 5. Partial-success and edge states

| # | Scenario | URL | What to capture |
|---|---|---|---|
| 58 | Loading | `/team-access?state=loading` | Shared skeleton state |
| 59 | No search results | `/team-access/people?state=no-results` | Empty-state with clear-filters affordance |
| 60 | Seat limit | `/team-access/people?drawer=invite&step=review&state=seat-limit` | Draft kept, Billing hand-off |
| 61 | Disconnected number | `/team-access/structure?view=numbers&drawer=access&numberId=wa_bengaluru_service&state=disconnected` | Disconnected warning, remediation deep-link to Settings |
| 62 | Impact-required (remove only access) | `…&state=impact-required` | Blocks removal of a member's only number access without impact review |
| 63 | No coverage team | `/team-access/teams/team_bengaluru_service` | "No coverage" state, zero number access |
| 64 | Overload attention | `/team-access/work?state=overload` | Workload attention badge, filtered view (wired from Overview attention card) |
| 65 | Capacity exceeded | `/team-access/work?modal=transfer&memberIds=member_rohan` (target an over-capacity member) | Eligibility resolver exclusion reason: "At or over capacity for …" |
| 66 | No eligible destination | `/settings/routing?wizard=create&step=review` (empty eligible pool) | Publish blocked, reason listed |
| 67 | Performance data unavailable | `/team-access/performance?state=data-unavailable` | "Not available", never `0` |
| 68 | Partial-success transfer | `/team-access/work?modal=transfer&memberIds=member_rohan` → submit | Success/failed/skipped rows, retry affordance (reuses `transferBatches` fixture) |
| 69 | Partial-success exit result | `/team-access/people/member_ritu?wizard=exit&step=result` | Campaign/workflow dependency needs manual follow-up, access still blocked |
| 70 | Inactive member | `/team-access/people/member_farhan` | Inactive banner + Reactivate |

---

## Prototype assumptions (Section L unresolved decisions)

Annotated as configurable prototype defaults, not final production rules:

- One primary Owner; collaborators separate.
- Team = routable working unit; Department = optional grouping label.
- Cross-branch teams OFF by default; one explicit central-team fixture (`team_central_success`).
- One base Role entity (6 represented roles) + scoped memberships, distinct from the 3-level acting-shell capability model (owner/manager/agent).
- High-risk permission-change approval is optional, triggered only by a high-risk diff.
- Team & Access maps WhatsApp number access; Settings owns connection/credentials/health.
- Ordered assignment rules with an explicit owner-first switch.
- Availability V1 = active employment + number access + manual status + capacity by work type (no Shifts yet).
- Offboarding transfer is mapped per entity type, never blanket.
- Deactivate → Inactive → optional Reactivate; no hard delete.
- Performance distinguishes ownership / assignment / responder attribution.

## Phase 2 / global-Settings deferrals (explicit, not silently missing)

- Targets & goal tracking (TEAM-S18)
- Shift-based availability (TSET-S07)
- Automatic escalation rule builder (TSET-S06)
- AI assignment recommendations
- Manager summaries & risk alerts
- Advanced conversation quality review (stays owned by Inbox)
- HR/Directory sync (TSET-S10)
- Login/2FA/Sessions, Notification defaults, HR & API integrations → global Settings, not duplicated here

All seven are labelled inline in the Overview "Not in this build yet" panel (`/team-access?role=owner`), not just in this document.
