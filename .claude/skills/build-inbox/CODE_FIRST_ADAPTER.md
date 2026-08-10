# Inbox — Code-First React Adapter

This file translates the Inbox screen/flow specification into deterministic React routes and UI states for the existing single-app WhatsApp CRM prototype.

## 1. Route philosophy

Inbox is a workspace. Do **not** create 24 unrelated routes/pages.

Use:

- one main workspace route;
- one Inbox Analytics route;
- query/state parameters for selected conversation, search, filters, overlays, bulk mode, roles, and system states.

Preserve the existing project's global scope query/context conventions. Inspect `src/app/use-scoped-href.ts`, `src/app/use-screen-state.ts`, `src/app/workspace-context.tsx`, `src/routes/AppRoutes.tsx`, and current module patterns before adding parallel mechanisms.

## 2. Primary routes

```text
/inbox
/inbox/analytics
```

If the repository already uses a different canonical route shape, keep the existing public route and map the deterministic states below onto it.

## 3. Core workspace state contract

Representative URL-state examples:

```text
/inbox?view=mine
/inbox?view=needs-reply
/inbox?view=unassigned
/inbox?view=unread
/inbox?view=pending
/inbox?view=overdue
/inbox?view=resolved
/inbox?view=spam
```

Quick-view values should include:

```text
all
open
mine
unassigned
unread
needs-reply
pending
overdue
resolved
spam
```

### Selected conversation — S02

Desktop S02 is not a separate unrelated page. Represent it as the selected workspace state:

```text
/inbox?conversation=conv_rajesh_001
```

Mobile may render this same state as a full page according to viewport; do not needlessly create a separate product route unless the existing router requires one.

## 4. Search — S03

Contact search:

```text
/inbox?searchMode=contacts&q=rajesh
```

Message search:

```text
/inbox?searchMode=messages&q=quotation
```

Message-result deep focus:

```text
/inbox?conversation=conv_rajesh_001&focusMessage=msg_quotation_004&searchMode=messages&q=quotation
```

No result:

```text
/inbox?searchMode=messages&q=does-not-exist&state=search-empty
```

## 5. Sort

Use a deterministic sort parameter:

```text
sort=newest
sort=oldest
sort=window-expiring
sort=window-most-time
```

Filtering and sorting are independent.

## 6. Overlay/state mapping

Use the following canonical query keys unless the existing project's screen-state helper has an established equivalent.

### Drawers

```text
/inbox?drawer=filters
/inbox?conversation=conv_rajesh_001&drawer=customer
/inbox?conversation=conv_unknown_001&drawer=save-customer
/inbox?conversation=conv_rajesh_001&drawer=template-picker
/inbox?conversation=conv_rajesh_001&drawer=attachments
/inbox?conversation=conv_rajesh_001&drawer=activity
/inbox?conversation=conv_rajesh_001&drawer=ai-tasks
```

### Popovers

```text
/inbox?conversation=conv_rajesh_001&popover=assign
/inbox?conversation=conv_rajesh_001&popover=status
/inbox?conversation=conv_rajesh_001&popover=labels
/inbox?conversation=conv_rajesh_001&popover=quick-replies
/inbox?conversation=conv_rajesh_001&popover=message-status&message=msg_out_004
/inbox?conversation=conv_rajesh_001&popover=message-failure&message=msg_failed_001
```

S05 may adapt from popover to modal if the eligible-user list is large. S04/S08/S11/S13 adapt to sheets/drawers on smaller screens.

### Modals

```text
/inbox?modal=new-chat
/inbox?conversation=conv_rajesh_001&modal=follow-up
/inbox?conversation=conv_spam_candidate&modal=spam
/inbox?conversation=conv_rajesh_001&modal=forward&message=msg_in_003
/inbox?conversation=conv_bot_001&modal=handoff
/inbox/analytics?modal=export
```

### Bulk mode — S15

```text
/inbox?mode=bulk
/inbox?mode=bulk&selected=conv_001,conv_002,conv_003
```

For deterministic demo state, selection may be encoded in query state or initialized from fixed mock data; do not require production persistence.

## 7. Screen-ID mapping

| Screen | React representation |
|---|---|
| S01 | `/inbox` workspace |
| S02 | `/inbox?conversation=:id` central pane / mobile page |
| S03 | `searchMode` + `q` in-page result state |
| S04 | `drawer=filters` |
| S05 | `popover=assign` or adaptive modal |
| S06 | `popover=status`; follow-up may use `modal=follow-up` |
| S07 | `popover=labels` |
| S08 | `drawer=customer` / persistent desktop panel |
| S09 | `drawer=save-customer` |
| S10 | `modal=new-chat` / mobile page behavior |
| S11 | `drawer=template-picker` |
| S12 | `popover=quick-replies` |
| S13 | `drawer=attachments` with media/catalogue tabs or type state |
| S14 | `drawer=activity` |
| S15 | `mode=bulk` |
| S16 | `modal=spam` |
| S17 | `modal=forward` |
| S18 | `modal=handoff` feature-gated |
| S19 | `drawer=ai-tasks` |
| S20 | `/inbox/analytics` |
| S21 | `/inbox/analytics?modal=export` |
| S22 | `popover=message-status&message=:id` |
| S23 | `popover=message-failure&message=:id` and failed inline message state |
| S24 | `state=restricted` with optional action context |

## 8. Deterministic role states

Use the project's existing role mechanism if present. Otherwise allow prototype query role overrides without building production auth.

Representative states:

```text
/inbox?role=owner
/inbox?role=admin
/inbox?role=manager
/inbox?role=lead
/inbox?role=agent
/inbox?role=restricted
```

Do not expose restricted data/counts simply to show a disabled component. Hide sensitive cross-team/full-analytics/export capabilities where the source says users should not know/access them.

## 9. Deterministic system states

Representative states for QA/capture:

```text
/inbox?state=loading
/inbox?state=empty
/inbox?view=unassigned&state=view-empty
/inbox?state=search-empty&searchMode=messages&q=none
/inbox?conversation=conv_rajesh_001&state=history-loading
/inbox?conversation=conv_disconnected&state=disconnected
/inbox?conversation=conv_expiring&state=window-expiring
/inbox?conversation=conv_expired&state=window-expired
/inbox?conversation=conv_unavailable&popover=assign&state=agent-unavailable
/inbox?conversation=conv_rajesh_001&state=simultaneous
/inbox?mode=bulk&state=partial-bulk
/inbox?conversation=conv_spam_001&state=spam
/inbox?conversation=conv_bot_001&state=bot-owned
/inbox?conversation=conv_ai_001&drawer=ai-tasks&state=ai-failed
/inbox?state=restricted&action=export
```

Message-level state examples:

```text
messageState=sending
messageState=sent
messageState=delivered
messageState=read
messageState=failed
```

Prefer actual per-message mock status data over a global messageState parameter when the module structure supports it; query variants exist to make QA/capture deterministic.

## 10. Response-window behavior

Do not calculate WhatsApp policy rules in UI code.

Mock conversation domain data should expose something like:

```ts
responseWindow: {
  status: 'active' | 'expiring' | 'expired'
  remainingMinutes?: number
  canSendFreeform: boolean
}
```

Behavior:

- active → free-form composer available;
- expiring → free-form available + escalating countdown signal;
- expired → free-form disabled + Template CTA primary.

## 11. Suggested module structure

Adapt to the repository rather than forcing this exact tree, but a clean implementation may look like:

```text
src/modules/inbox/
  InboxPage.tsx
  InboxRoutes.tsx                 # only if project structure needs it
  inbox-state.ts
  inbox-permissions.ts
  inbox-selectors.ts
  inbox-types.ts
  mock-data.ts

  components/
    InboxWorkspace.tsx
    InboxHeader.tsx
    QuickViews.tsx
    ConversationList.tsx
    ConversationRow.tsx
    ConversationDetail.tsx
    ConversationHeader.tsx
    MessageHistory.tsx
    MessageBubble.tsx
    MessageStatus.tsx
    Composer.tsx
    ResponseWindowBanner.tsx
    AssigneeControl.tsx
    SlaIndicator.tsx
    ActiveHandlerIndicator.tsx
    CustomerContextPanel.tsx
    InternalNote.tsx
    ConversationEvent.tsx

  overlays/
    FiltersDrawer.tsx
    AssignOverlay.tsx
    StatusFollowupOverlay.tsx
    LabelPicker.tsx
    SaveCustomerDrawer.tsx
    NewChatModal.tsx
    TemplatePicker.tsx
    QuickReplyPicker.tsx
    AttachmentCataloguePicker.tsx
    ActivityDrawer.tsx
    SpamModal.tsx
    ForwardModal.tsx
    HandoffModal.tsx
    AiSuggestedTasksDrawer.tsx
    MessageStatusPopover.tsx
    MessageFailurePopover.tsx

  analytics/
    InboxAnalyticsPage.tsx
    AnalyticsExportModal.tsx

  styles/
    ...
```

Reuse existing Button, Drawer, Modal, DataTable, Tabs, SearchField, Select, Badge, Avatar, StateViews, Toast, etc. Do not recreate global primitives merely to make Inbox visually different.

## 12. Mock domain data

Use stable IDs and realistic CRM data.

Minimum data concepts:

### Conversation

- id
- tenantId
- whatsappNumberId
- customer/contact id or unknown number
- latest message
- unread count
- status
- assignee
- contact owner
- conversation labels
- contact tags
- needs-reply state
- bot/human ownership state
- response-window state
- SLA state
- spam state
- created/updated timestamps

### Message

- id
- conversationId
- direction
- sender type: customer/human/bot/system
- type: text/media/document/template/product/note/event
- text/content
- replyToMessageId
- sent/delivered/read/failed timestamps
- failure reason/code label for prototype
- internal-only flag for notes

### Agent

- id
- team/branch
- availability
- workload count
- permissions/scope

### ConversationLabel

Temporary workflow label, with optional smart-label confidence/reason.

### CustomerContext

High-use Contact details + contact owner + lead stage + tags + prior conversation summary + optional order/product/payment context.

### Shared Task / Follow-up

- id
- title
- contactId
- conversationId
- ownerId
- dueAt
- status
- source: manual | ai-suggested
- evidence message IDs where applicable

### Template / Quick Reply

Mock approved templates must be scoped to active WhatsApp number/account/language/status. Quick replies have category/language/scope.

## 13. Workspace layout rules

### Desktop

Main Inbox should be visually a three-column operational workspace:

```text
Global CRM nav | Conversation List | Conversation Detail | Customer Context
```

The customer panel can collapse at tighter desktop widths.

### Tablet

List + detail. Customer context becomes drawer.

### Mobile

List → detail → customer/actions sequential flow.

Do not turn every desktop overlay into a full-screen desktop page merely because mobile uses a page/sheet.

## 14. Customer/contact integration

Inbox may update only high-use fields permitted by role. Full contact edit, permanent field configuration, taxonomy, and deduplication remain Contacts responsibilities.

When saving an unknown number, mimic Contacts duplicate behavior but do not duplicate the entire Contacts data-quality UX inside Inbox.

Use existing Contact IDs/routes from the repository when available.

## 15. Cross-module links

Before wiring, inspect existing routes and use actual route contracts.

When destination module is still a placeholder, preserve meaningful query context such as:

```text
sourceModule=inbox
conversationId=...
contactId=...
whatsappNumberId=...
branchId=...
teamId=...
returnTo=...
```

Do not build destination functionality.

## 16. Configuration links

The source has a Configuration Sitemap but **does not define a separate CFG-INB screen-ID inventory**. Therefore:

- do not invent a full Inbox Settings sub-application in this skill;
- expose relevant "Manage/Configure" links to existing Settings/Team/Templates/Automation routes;
- if a minimal destination placeholder is required, create only enough to preserve navigation context.

A later Settings/Inbox-Configuration specification can own those screens.

## 17. Phase-2 / AI behavior

Bot-human handoff, smart labels, automation replies, and AI-suggested tasks are important prototype states but must not imply live automation.

Use clear labels such as "AI suggested" / "Automated reply" / "Bot" and deterministic sample evidence.

AI task generation failure never disables normal conversation work.

## 18. Figma capture strategy

After final QA, create `docs/figma/inbox-capture-manifest.md`.

Do not capture every permutation. Capture:

### Desktop priority

- S01 default Owner/Manager workspace;
- Agent/Needs Reply workspace;
- S03 contact search and message search;
- S04 filters;
- S02 active response window;
- S02 expired window + S11;
- S05 assignment;
- S06 follow-up;
- S08 customer panel;
- S09 unknown customer;
- S10 new chat;
- S12 quick replies;
- S13 attachments/catalogue;
- S14 activity;
- S15 bulk + partial success;
- S16 spam;
- S18 handoff feature-gated;
- S19 AI suggested task;
- S20 analytics + S21 export;
- S22/S23 message status/failure;
- S24 restricted;
- disconnected/empty/loading representative states.

### Responsive priority

Capture a limited representative set:

- mobile conversation list;
- mobile conversation detail;
- mobile customer drawer/action view;
- mobile filter/new-chat overlay.

The goal is editable Figma coverage, not redundant state explosion.
