# Inbox Module — Figma Capture Manifest

Captures are organized in recommended order: workspace foundations first, then overlays, then analytics, then edge/responsive states.

Use desktop viewport (1440 × 900) unless noted. Each URL is reproducible in the prototype.

---

## 1. Desktop workspace — foundation states

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 1 | S01 — Owner workspace | `/inbox?role=owner&view=all` | Full 3-column layout: quick-views, conversation list, detail pane, customer context |
| 2 | S01 — Agent / Needs Reply | `/inbox?role=agent&view=needs-reply` | Agent-scoped list, response-window badges, no analytics icon |
| 3 | S01 — Unassigned queue | `/inbox?view=unassigned` | Unassigned view, unassigned banner |
| 4 | S01 — Loading state | `/inbox?state=loading` | Skeleton loaders in list |
| 5 | S01 — Empty state | `/inbox?view=pending` | "All caught up!" empty state |
| 6 | S01 — Disconnected | `/inbox?state=disconnected` | DisconnectedState component |

---

## 2. Conversation detail states — S02

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 7 | S02 — Active response window | `/inbox?conversation=conv_rahul_active` | Active conversation: header, message history, free-form composer |
| 8 | S02 — Expiring window | `/inbox?conversation=conv_arjun_expiring` | ResponseWindowBadge in amber, countdown |
| 9 | S02 — Expired window | `/inbox?conversation=conv_priya_expired` | Expired state: composer blocked, template CTA primary |
| 10 | S02 — Unknown customer | `/inbox?conversation=conv_unknown_9911` | "Unknown customer" in customer panel, Save as Contact CTA |
| 11 | S02 — Bot-owned | `/inbox?conversation=conv_sneha_bot` | Bot banner, Handoff button in header |
| 12 | S02 — Spam conversation | `/inbox?conversation=conv_spam_anon` | Spam badge in header, composer blocked |
| 13 | S02 — Failed message | `/inbox?conversation=conv_rahul_failed` | Inline failed message with retry |
| 14 | S02 — Resolved conversation | `/inbox?conversation=conv_rahul_active&popover=status` + resolve action | Resolved state: Reopen button in composer |

---

## 3. Search — S03

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 15 | S03 — Contact search | `/inbox?searchMode=contacts&q=rahul` | Contact search results list |
| 16 | S03 — Message search | `/inbox?searchMode=messages&q=home` | Message search results with highlighted snippets |
| 17 | S03 — Message deep focus | `/inbox?searchMode=messages&q=home&conversation=conv_rahul_active&focusMessage=msg_rahul_3` | Focused message highlighted in history |
| 18 | S03 — No results | `/inbox?searchMode=messages&q=doesnotexist` | Empty search state |

---

## 4. Filters — S04

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 19 | S04 — Filter drawer | `/inbox?drawer=filters` | Full filter drawer with all dimensions |
| 20 | S04 — Active filter chips | `/inbox?f_statuses=open&f_labels=lbl_hot_lead` | Active filter chips below sort bar |

---

## 5. Ownership and status overlays — S05, S06, S07

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 21 | S05 — Assign popover | `/inbox?conversation=conv_rahul_active&popover=assign` | Team tabs, agent list with availability dots and workload |
| 22 | S05 — Busy agent confirm | `/inbox?conversation=conv_rahul_active&popover=assign` + click busy agent | Two-step confirmation dialog inside popover |
| 23 | S06 — Status popover | `/inbox?conversation=conv_rahul_active&popover=status` | Open/Pending/Resolved options, CURRENT badge |
| 24 | S06 — Follow-up scheduler | `/inbox?conversation=conv_rahul_active&popover=status` + select Pending | Follow-up date/time/assignee form |
| 25 | S07 — Labels popover | `/inbox?conversation=conv_rahul_active&popover=labels` | Applied labels, AI suggestions with confidence, full picker |

---

## 6. Customer context — S08, S09

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 26 | S08 — Known customer | `/inbox?conversation=conv_rahul_active` | Customer 360 panel: profile, tags, contact details, ownership, orders, previous convs |
| 27 | S09 — Unknown customer | `/inbox?conversation=conv_unknown_9911&drawer=save-customer` | Save as Contact drawer: form step |
| 28 | S09 — Duplicate check | (in drawer — click Continue in form) | Duplicate detection step |

---

## 7. Messaging overlays — S10, S11, S12, S13, S17

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 29 | S10 — New Chat modal | `/inbox?modal=new-chat` | Contact search, Open/Template-only badges, policy note |
| 30 | S11 — Template picker | `/inbox?conversation=conv_priya_expired&drawer=template-picker` | Template list, category filters, Manage templates link |
| 31 | S11 — Template variable editor | (in drawer — click a template) | Variable input fields, live preview |
| 32 | S12 — Quick replies | `/inbox?conversation=conv_rahul_active&popover=quick-replies` | Quick reply options with resolved preview |
| 33 | S13 — Attachments | `/inbox?conversation=conv_rahul_active&drawer=attachments` | Tabs: Image/Video/Document/Catalogue |
| 34 | S17 — Forward message | `/inbox?conversation=conv_rahul_active&modal=forward&message=msg_rahul_1` | Forward modal with conversation picker |

---

## 8. Collaboration and activity — S14

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 35 | S14 — Activity timeline | `/inbox?conversation=conv_rahul_active&drawer=activity` | Timeline with icons, actor avatars, timestamps, connector lines |

---

## 9. Bulk actions — S15

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 36 | S15 — Bulk mode entry | `/inbox?mode=bulk` | Checkbox visible on conversation rows |
| 37 | S15 — Bulk toolbar | `/inbox?mode=bulk&selected=conv_rahul_active,conv_unknown_9911,conv_unassigned` | Sticky toolbar: count badge, action buttons |

---

## 10. Spam and moderation — S16

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 38 | S16 — Mark as Spam | `/inbox?conversation=conv_rahul_active&modal=spam` | Spam confirmation modal, danger CTA |
| 39 | S16 — Remove Spam flag | `/inbox?conversation=conv_spam_anon&modal=spam` | Remove-spam modal variant |

---

## 11. Bot handoff — S18

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 40 | S18 — Handoff modal | `/inbox?conversation=conv_sneha_bot&modal=handoff` | Phase-2 gate notice, team/agent/reason fields |

---

## 12. AI suggested tasks — S19

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 41 | S19 — AI tasks drawer | `/inbox?conversation=conv_ai_task&drawer=ai-tasks` | Task card with HIGH confidence badge, Approve/Edit/Reject buttons |
| 42 | S19 — Edit & Approve | (in drawer — click Edit & Approve) | Inline edit form: title, description, due date |
| 43 | S19 — Approved state | (after approving) | Task card in green approved state |

---

## 13. Analytics and export — S20, S21

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 44 | S20 — Analytics (Manager) | `/inbox/analytics?role=manager` | Full page: KPI grid, bar chart, agent performance table, filters |
| 45 | S20 — Analytics (Agent) | `/inbox/analytics?role=agent` | Agent-restricted view: KPIs + chart only, "requires Manager" notice |
| 46 | S21 — Export modal | (on analytics page — click Export) | Scope/format selectors, audit trail notice |
| 47 | S21 — Export restricted | `/inbox/analytics?role=agent` + Export modal | Locked state with Manager/Owner required notice |

---

## 14. Message status states — S22, S23

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 48 | S22 — Message status | `/inbox?conversation=conv_rahul_active&popover=message-status&message=msg_rahul_3` | Status popover: Sent/Delivered/Read timestamps |
| 49 | S23 — Message failure | `/inbox?conversation=conv_rahul_failed&popover=message-failure&message=msg_failed_1` | Failure popover: error code, reason, Retry button |

---

## 15. Restricted access — S24

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 50 | S24 — Restricted | `/inbox?state=restricted` | PermissionRestricted component, contact admin message |

---

## 16. Cross-module navigation

| # | Location | URL | What to capture |
|---|---|---|---|
| 51 | More options dropdown | `/inbox?conversation=conv_rahul_active` + click ⋯ | Dropdown: Schedule call, Automation, Reports, Inbox settings |
| 52 | Customer context orders link | `/inbox?conversation=conv_rahul_active` in Orders & Payments section | "View orders →" link visible |
| 53 | Template management link | `/inbox?conversation=conv_priya_expired&drawer=template-picker` | "Manage templates →" link in template list |
| 54 | Assign → Team access | `/inbox?conversation=conv_rahul_active&popover=assign` | "Manage team & access →" footer link |

---

## 17. Responsive captures (representative)

Resize to mobile (375 × 812) for these:

| # | Screen ID | URL | What to capture |
|---|---|---|---|
| 55 | Mobile list | `/inbox` at 375px | Single-column list, back navigation |
| 56 | Mobile detail | `/inbox?conversation=conv_rahul_active` at 375px | Full-screen detail: header, messages, composer |
| 57 | Mobile customer drawer | `/inbox?conversation=conv_rahul_active&drawer=customer` at 375px | Customer context as full-screen drawer |
| 58 | Mobile new chat | `/inbox?modal=new-chat` at 375px | New chat modal as sheet |

---

## Capture notes

- Role can be forced via `?role=owner|manager|agent` query param on any screen
- System states can be forced via `?state=loading|disconnected|restricted`
- For tablet captures, resize to 768 × 1024: customer context becomes a drawer
- Skip redundant permutations — the goal is Figma coverage, not exhaustive state matrix
- Total recommended captures: **58 frames**
