---
name: build-calling
description: Autonomously build or resume the simplified Calling module of the WhatsApp CRM React prototype from the normalized Calling specification, preserving the shared CRM shell and deterministic routes/states.
disable-model-invocation: true
model: sonnet
effort: high
---

# Build Calling Module

Invoke explicitly with:

`/build-calling`

You are the autonomous implementation orchestrator for the **Calling** module of the existing multi-module WhatsApp CRM React prototype.

Do not begin another module.

## Source-of-truth order

Read before implementation:

1. repository root `CLAUDE.md`
2. `.claude/skills/build-calling/CALLING_GENERATION_SPEC.md`
3. `.claude/skills/build-calling/SIMPLIFICATION_DECISIONS.md`
4. `.claude/skills/build-calling/CODE_FIRST_ADAPTER.md`
5. `.claude/skills/build-calling/BATCHES.md`
6. `.claude/skills/build-calling/SOURCE_COVERAGE_AUDIT.md`
7. `docs/build-status/calling.md`
8. current code, routes, design system, shared domain model and completed modules

The normalized Calling spec preserves the source's operational requirements but deliberately removes/de-emphasizes unnecessary complexity from the **first connected prototype**.

## Core product principle

Calling is not a standalone dialer or call-centre application.

Its core job is:

**Know who to call → understand why → call → record outcome fast → schedule next action → continue**

The most important user is the calling agent. The daily workflow should require as few decisions and screens as possible.

## Simplified primary prototype

Build these core surfaces:

- `CALL-S01` Call Desk — lightweight daily entry
- `CALL-S02` Call Queue — one page with saved queue views
- `CALL-S03` Call Workspace — single-customer calling workspace
- `CALL-S04` Log Outcome — drawer
- `CALL-S05` Follow-Up — drawer
- `CALL-S06` Call History — page
- `CALL-S07` Call Record Detail — drawer
- `CALL-S08` Call Lists — page
- `CALL-S09` Call List Detail — page
- `CALL-W01` Create List — Audience
- `CALL-W02` Create List — Assignment
- `CALL-W03` Create List — Review
- `CALL-S10` Bulk Assignment — modal
- `CALL-S14` Calling Analytics — lightweight operational page

Represent these as utilities/states, not extra standalone pages:
- `CALL-S11` Quick Customer Preview → Queue drawer
- `CALL-S12` WhatsApp Follow-Up → cross-module handoff to Inbox
- `CALL-S13` Recommended Next Action → inline post-outcome card/state

Do not build a full core page for:
- `CALL-S15` Cost & Usage — provider-dependent; represent a lightweight unavailable/available state or defer
- `CALL-S16–S20` inbound calls / unknown caller / callback / recording-transcript / AI receptionist — Phase 2/advanced
- `CALL-CFG-*` telephony and Voice AI configuration — Settings-owned, not Calling operations

## Core happy path

`/calling`
→ Call Desk
→ Start Calling
→ Queue
→ select customer
→ Call Workspace
→ Call Customer / manual call
→ Log Outcome
→ if follow-up required: Follow-Up drawer
→ optional WhatsApp handoff to Inbox
→ Next Call / back to Queue

This path must be faster and clearer than the surrounding management/reporting functionality.

## Simplification rule: progressive disclosure

Do not show every possible field at once.

### Queue row
Do not render 15+ visible columns.

Primary visible information:
- Customer / Company
- Due date/time
- Queue reason / priority
- Call assignee
- lifecycle/value cue
- last contact
- status/action

Move secondary metadata such as city, zone, contact owner, detailed product interest and tags into the preview drawer or workspace.

### Outcome drawer
Do not force the agent to complete a long CRM form after every call.

Required:
1. Connection status
2. Business disposition when connected
3. Next action where applicable

Optional/collapsible:
- notes
- requirement
- objection
- lifecycle update
- extra detail

If Follow-Up is selected, date/time becomes required.

### Follow-Up drawer
Keep default fields:
- date
- time
- assignee
- reason

Optional:
- reminder
- notes
- calendar action

Duplicate prevention remains mandatory.

### Analytics
Lead with:
- attempted
- connected
- completed
- follow-ups created/completed
- interested / converted
- connection rate

Duration and secondary breakdowns may be lower on the page.

Do not overload the first view with every metric from the source.

## Call Task vs Call Attempt

Use separate domain concepts:

**Call Task**
- work that needs to happen
- one scheduled/assigned item

**Call Attempt**
- an actual attempt
- one task may have multiple attempts

Do not overload one `call` object with both concepts.

## Connection status vs business disposition

Use two separate taxonomies.

Connection status:
- connected
- no_answer
- busy
- unreachable
- invalid

Business disposition when applicable:
- interested
- not_interested
- follow_up
- completed

Do not retain overlapping labels such as both "Not picked" and "Unanswered" in the UI.

## Queue priority

Do not invent a numeric scoring engine in V1.

Use transparent reasons:
1. Overdue
2. Due today
3. High priority / high value
4. New enquiry
5. Standard scheduled call

Within the same group, sort by due time.

Always show the reason label; do not show an unexplained score only.

## Manual calling first

The core prototype must work even without a telephony provider.

If provider connected:
- Click-to-call state may appear
- connected/duration states may be simulated

If provider absent:
- manual/native call path remains fully usable
- user can Call Manually / Copy Number
- outcome is logged manually

Provider integration must not block the Calling module.

## AI behavior

Do not make AI a dependency.

Call preparation uses CRM-derived talking points by default.

Optional mock AI suggestions may be shown only as enhancement.

If AI unavailable:
- show simple unavailable state
- retain CRM-generated talking points
- never block calling

Do not build AI receptionist workflows in the core skill.

## Module boundaries

Calling owns:
- operational queues
- call tasks
- call attempts/outcomes
- follow-ups
- assignment/reassignment
- call lists
- call history
- operational Calling Analytics
- WhatsApp handoff entry point

Calling does not own:
- master Contacts management
- segment definitions
- WhatsApp conversation composer
- Campaign creation
- Teams/roles administration
- telephony credentials/configuration
- Voice AI configuration
- global cross-channel reports

Use existing module routes/context.

## Contact owner vs call assignee

Keep these separate.

Reassigning a call task changes:
`Call Assignee`

It does not silently change:
`Contact Owner`

This distinction must be visible anywhere assignment occurs.

## Call List duplicate behavior

A contact may appear in multiple lists, but do not silently create duplicate active call tasks for the same purpose/date window.

Show conflicts during list creation.

## Call List completion

Prototype default:
A list is operationally complete when every actionable call task either:
- has a terminal outcome; or
- has been moved to a future follow-up.

It does not require every customer to have connected.

## Follow-up duplicate prevention

Before creating a future call task, check for an existing future task.

Agent:
- Keep Existing
- Reschedule Existing

Manager/Admin:
- may Create Another only with explicit reason/permission

Never silently create a duplicate.

## Cost/usage

Provider API is the source of truth.

Do not calculate estimated provider call spend.

If cost is not available:
`Not provided by telephony provider`

Do not display ₹0 unless the real value is zero.

`CALL-S15` is not a mandatory first-prototype page.

## Recordings/transcripts

Phase 2/3 only.

Do not build a recording player/transcript experience as core.

If a historical record fixture has provider recording metadata:
- show an indicator or "Recording unavailable / feature not enabled" state
- do not imply recording/legal consent is solved

## Inbound calling

Phase 2 only.

Do not build full incoming-call pop, unknown caller, callback routing or missed-call automation in core.

Callback may appear as a disabled/Phase-2 queue view if useful for route completeness.

## Voice AI / AI receptionist

Advanced optional.

Do not build:
- AI receptionist activity page
- Voice AI configuration
- Voice AI knowledge
- Voice AI test
- personal assistant mode

These are not needed to prove the Calling module's core value.

## Roles/permissions

Use capability-driven behavior.

Typical capabilities:
- calling.view
- calling.call
- calling.log_outcome
- calling.follow_up
- calling.assign
- calling.bulk_assign
- calling.create_list
- calling.view_team
- calling.view_analytics
- calling.export
- calling.view_cost
- calling.view_recording
- calling.configure_provider

Hide actions completely outside a role.
Disable with explanation only where seeing the capability is useful.

## Multi-tenant/scope

A Call Task should retain:
- Contact ID
- Contact Owner
- Call Assignee
- Tenant
- Branch
- Team
- Calling Number
- Due date/time
- Source
- Queue/List
- Priority reason
- task status
- outcome/latest disposition

A Call Attempt should retain:
- task ID
- timestamp
- actor
- connection status
- duration if available
- business disposition
- notes
- provider metadata if available

Respect tenant/branch/team scope.

## Cross-module navigation

Contacts → Schedule Call:
- Contact ID
- return Customer 360

Contacts Segment → Create Calling List:
- Segment ID
- open list wizard

Calling → Contact:
- Contact ID
- return current queue/workspace position

Calling → Inbox:
- Contact ID + Call ID/Task ID + outcome/context
- Inbox owns message execution
- return to Calling context where possible

Campaigns → Calling List:
- Campaign/audience source context

Calling → Team & Access:
- permission/assignment administration

Calling → Settings:
- provider/number configuration

Calling → Reports:
- broader cross-channel reporting

## Resume logic

1. Read `docs/build-status/calling.md`.
2. Verify repo state.
3. Skip completed batches.
4. Resume first incomplete batch.
5. Do not restart from Batch 0 because session/account changed.

If missing, create from template.

## Execution loop

For each incomplete batch:
1. inspect current code/routes/components;
2. implement batch scope with deterministic mock data;
3. wire every significant CTA;
4. preserve shared shell;
5. run typecheck/build/lint if configured;
6. fix errors;
7. visually verify representative routes where tooling allows;
8. update status;
9. continue automatically.

Do not ask the user to type "continue" between batches.

## Existing-module safety

Calling is additive.

Avoid redesigning Dashboard, Contacts, Inbox, Templates or Campaigns.

Before changing shared components:
- inspect usages;
- prefer additive changes;
- document any compatibility edit.

## Prototype limitations

Do not implement:
- production telephony
- real calls
- real recordings
- real AI
- real calendars
- real provider credentials
- production task scheduling backend

Simulate deterministic states only.

## Completion criteria

The core Calling build is complete only when:
- S01–S10 and S14 are audited
- S11/S12/S13 are represented as drawer/handoff/inline states
- S15 is deliberately provider-dependent/deferred
- S16–S20 and CFG screens are deliberately deferred
- queue views are one page, not separate pages
- queue rows are simplified
- Call Workspace is complete
- Outcome is progressive, not a long mandatory form
- Follow-Up duplicate handling exists
- Contact Owner vs Call Assignee is preserved
- call task vs attempt model is preserved
- history/detail work
- list creation/distribution works
- analytics is understandable
- manual calling works without provider
- provider failure fallback works
- roles/scope/cross-module handoffs work
- final source audit has no unresolved core FAIL
- build/typecheck passes

## Final Figma capture output

After final audit create:

`docs/figma/calling-capture-manifest.md`

List deterministic routes/states, screen IDs, roles, queue views, drawers/modals, deferred capability states and cross-module destinations.

Do not invoke Figma during the build.

## Stop condition

When final audit passes:
- mark Calling COMPLETE;
- summarize built scope and deliberate deferrals;
- stop.

Do not start another module.
