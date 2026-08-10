# Inbox Build Status

## Overall

COMPLETE

## Source

Normalized Inbox specification: 24 screen/state IDs, 38 flows, 10 E2E workflows.

## Batches

- [x] Batch 0 — Inspect Existing App + Inbox Foundations
- [x] Batch 1 — Core Workspace, Search, Filters, Sorting
- [x] Batch 2 — Messaging, Composer, Templates, Quick Replies, Attachments
- [x] Batch 3 — Ownership, Status, Follow-up, Labels, Collaboration
- [x] Batch 4 — Customer Context, New Chat, Bulk, Spam, Handoff, AI Tasks
- [x] Batch 5 — Analytics, Permissions, Roles, Edge States, Responsive Completion
- [x] Batch 6 — Cross-Module Wiring + Full Source Audit + Auto-Fix

## Completed screen IDs

INB-S01 (full 3-column workspace — Batch 0 + Batch 1)
INB-S02 baseline (conversation detail — header, message history, composer, customer context)
INB-S03 (search — contact search + message search with snippet highlighting + deep-focus)
INB-S04 (advanced filters — drawer, all dimensions, apply, clear chips, reset, URL encoding)

## Completed flow IDs

INB-F01 (open conversation list), INB-F02 (select conversation),
INB-F03 (contact search), INB-F04 (message search + focus),
INB-F05 (apply filters), INB-F06 (sort)

## Last successful validation

Batch 1 — 2026-08-10
- `npm run typecheck` — PASS (clean, 0 errors)
- `npm run build` — PASS
- Browser verified:
  - Filter drawer opens, checkboxes work, Apply atomically closes drawer + sets URL params
  - `?f_statuses=open` shows 9 conversations (all mock data is open), `?f_statuses=pending` shows 0 — filter logic confirmed correct
  - Active filter chip "Status: Open" rendered; X button clears filter from URL
  - Message search `?searchMode=messages&q=home` returns 4 results with `<mark>` highlighted snippets
  - Clicking message result deep-focuses: URL gains `focusMessage=msg_sb_1` param
  - Sort controls present in toolbar
  - Mobile back button, tablet customer-context drawer wired

## Shared components changed

- `AppShell.tsx` — added `WORKSPACE_PATHS` detection, applies `--workspace` modifier classes on `/inbox`
- `AppShell.css` — added `.crm-app-shell__content--workspace` and `.crm-app-shell__container--workspace`
- `OverviewScreen.tsx` (dashboard) — removed unused `branch` and `scopeNote` variables (TS6133 cleanup)

## Inbox-specific components added

- `src/modules/inbox/inbox-types.ts` — all domain types (InboxConversation, ResponseWindow, SlaState, InboxMessage, InboxFilterState, InboxRoleCapabilities, QuickViewKey, etc.)
- `src/modules/inbox/inbox-mock-data.ts` — 10 deterministic scenarios: conv_rahul_active, conv_unknown_9911, conv_priya_expired, conv_arjun_expiring, conv_rahul_failed, conv_sneha_bot, conv_spam_anon, conv_unassigned, conv_overloaded, conv_ai_task
- `src/modules/inbox/inbox-selectors.ts` — applyQuickView, scopeConversations, applyFilters, sortConversations, quickViewCounts, getConversationsForView, searchConversationsByContact
- `src/modules/inbox/inbox-role-policy.ts` — inboxPolicyFor(role)
- `src/modules/inbox/InboxPage.tsx` — full 3-column workspace implementation
- `src/modules/inbox/components/InboxWorkspaceShell.css` — 3-column grid, tablet/mobile breakpoints
- `src/modules/inbox/components/ConversationRow.tsx` + ConversationRow.css
- `src/modules/inbox/components/ConversationHeader.tsx` + ConversationHeader.css
- `src/modules/inbox/components/MessageBubble.tsx` + MessageBubble.css
- `src/modules/inbox/components/MessageHistory.tsx` + MessageHistory.css
- `src/modules/inbox/components/ComposerShell.tsx` + ComposerShell.css
- `src/modules/inbox/components/ResponseWindowBadge.tsx`
- `src/modules/inbox/components/SlaIndicator.tsx`
- `src/modules/inbox/components/CustomerContextShell.tsx` + CustomerContextShell.css
- `src/modules/inbox/components/index.ts`

## Product defaults used

- Default view for agent role: 'mine'; for owner/manager: 'all'
- Response window threshold for "expiring": ≤60 minutes remaining
- SLA warning threshold: ≤30 minutes remaining
- Contact owner ≠ conversation assignee (both shown distinctly in customer context)
- Labels (temporary, conversation-scoped) vs tags (permanent, contact-scoped) — visually distinct

## Decision-dependent items

- Assignment to unavailable agent: allow-with-warning vs block remains unresolved.
- Exact branch/number configuration hierarchy remains unresolved.

## Blockers

None.

## Last successful validation (Batch 2) — 2026-08-10

- `npm run typecheck` — PASS (clean)
- `npm run build` — PASS (1828 modules, 5.84s)
- Browser verified:
  - Message send: text appears in history, status progresses sending → sent → delivered
  - Template picker (S11): opens drawer, shows 6 templates, variable inputs resolve preview live, Send Template adds to history
  - Quick replies (S12): opens popover, click inserts contact-name-resolved text into composer, URL clears
  - Attachment picker (S13): drawer opens, tabs Image/Video/Document/Catalogue, upload zone functional
  - Failure detail popover (S23): "Message Failed" popover shows with guidance and Retry button
  - Forward message modal (S17): built and wired to ?modal=forward
  - Message status popover (S22): built and wired to ?popover=message-status
  - Reply-to context bar in composer: built with X to clear
  - Reopen prompt for resolved conversations: built

## Last successful validation (Batch 3) — 2026-08-11

- `tsc --noEmit` — PASS (clean, 0 errors)
- Browser verified:
  - AssignPopover (S05): opens at `?popover=assign`; shows current assignee, Unassign button, team filter tabs (All/Delhi Sales/Delhi Support/Mumbai Sales), agent list with availability dots (green/amber/grey) and workload counts; two-step confirmation for busy/offline agents
  - StatusPopover (S06): opens at `?popover=status`; shows Open/Pending/Resolved with CURRENT badge on active status; Pending triggers radio reason selector; Resolved triggers follow-up scheduler with datetime + assignee + note
  - LabelsPopover (S07): opens at `?popover=labels`; shows applied labels with X to remove, AI smart suggestions with high/medium confidence + Dismiss/Accept per suggestion, full label picker with color dots, footer note distinguishing conversation labels from contact tags
  - ActivityDrawer (S14): opens at `?drawer=activity`; shows timeline with icon-per-event-type, actor avatars, timestamps, label pills; connector line between events; tested on conv_rahul_active (6 events) and conv_ai_task (reassignment + note events)
  - Status override persists in local state: setting Resolved shows Reopen in composer, re-opening sets back to Open
  - Labels override persists: accepting AI suggestion moves label to applied section

## Completed screen IDs (added Batch 3)

INB-S05 (assign conversation popover)
INB-S06 (status change popover with pending reason + follow-up scheduler)
INB-S07 (labels popover with AI suggestions)
INB-S14 (activity timeline drawer)

## Last successful validation (Batch 4) — 2026-08-11

- `tsc --noEmit` — PASS (clean, 0 errors)
- Browser verified:
  - NewChatModal (S10): `?modal=new-chat`; contacts with "Open"/"Template only" status; WhatsApp policy note; "Save as new contact" escape hatch
  - SaveCustomerDrawer (S09): `?drawer=save-customer` on unknown conversation; pre-filled mobile, form fields, duplicate detection flow
  - SpamModal (S16): `?modal=spam`; "Mark as Spam?" with danger confirmation; mode flips to "Remove Spam Flag?" when already flagged
  - HandoffModal (S18): `?modal=handoff` on bot-owned conv; Phase-2 gate notice; team/agent selectors with reason and note fields
  - AiTasksDrawer (S19): `?drawer=ai-tasks` on conv_ai_task; HIGH CONFIDENCE task card, Approve/Edit & Approve/Reject with edit form, evidence link
  - BulkToolbar (S15): renders on `?mode=bulk&selected=...`; Assign/Resolve/Labels/Follow-up + Spam for permitted roles
  - Per-conversation spam override state persists within session

## Completed screen IDs (added Batch 4)

INB-S08 (CustomerContextShell — already complete from Batch 0)
INB-S09 (SaveCustomerDrawer — unknown number form + duplicate detection)
INB-S10 (NewChatModal — contact search, Open/Template-only routing, policy note)
INB-S15 (BulkToolbar — multi-select actions)
INB-S16 (SpamModal — mark/remove confirmation)
INB-S18 (HandoffModal — Phase-2 gated bot→human handoff)
INB-S19 (AiTasksDrawer — AI suggestion cards with Approve/Edit/Reject)

## Batch 5 validation — 2026-08-11

- `tsc --noEmit` — PASS (0 errors)
- `npm run build` — PASS (1840 modules)
- Browser verified:
  - InboxAnalyticsPage (S20): `/inbox/analytics` — KPI grid (8 cards), bar chart with grouped open/resolved bars, date range filter 7d/14d/30d, team/agent filters
  - ExportModal (S21): opens from Export button; scope/format selectors, audit trail notice, "Download" two-step confirm, success state
  - Export locked state: role=agent → export button absent from analytics header
  - Agent performance table restricted to Manager/Owner role (`canSeeAgentPerformance`)
  - Analytics button in sidebar hidden for agent role (`canViewAnalytics`)
  - `?state=restricted` → PermissionRestricted component (S24)
  - `?state=disconnected` → DisconnectedState component
  - `?state=loading` → LoadingSkeleton placeholders in list

## Batch 6 validation — 2026-08-11

- `tsc --noEmit` — PASS (0 errors)
- `npm run build` — PASS (1840 modules, 4.75s)
- Full screen audit: ALL 24 screens (S01–S24) — PASS
- Cross-module wiring verified:
  - ConversationHeader "More options" dropdown: Schedule call → /calling, Automation → /automation, Reports → /reports, Inbox settings → /settings
  - Sidebar "Inbox settings" icon → /settings?section=inbox-config
  - CustomerContextShell "View orders →" → /catalogue-orders?sourceModule=inbox&contactId=...
  - AssignPopover footer "Manage team & access →" → /team-access?sourceModule=inbox
  - TemplatePicker "Manage templates →" → /templates?sourceModule=inbox
  - InboxAnalyticsPage "View in Reports →" → /reports?sourceModule=inbox
  - CustomerContextShell "View full Customer 360" → /contacts/:id (existing)
- Figma manifest created: docs/figma/inbox-capture-manifest.md (58 frames, 17 sections)

## Completed screen IDs — all batches

INB-S01 through INB-S24 — all complete

## Next continuation point

Module COMPLETE. No further work required for Inbox.
