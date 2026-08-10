**DASHBOARD MODULE**

Claude → Figma Generation Specification

*Optimised source of truth for one Claude session using Figma MCP /
code-to-canvas workflows*

Derived from: Dashboard Module — UX Navigation, Screen Architecture &
Workflow Specification

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>EXECUTION GOAL<br />
</strong>Generate a high-fidelity, connected Dashboard module inside the
common WhatsApp CRM shell with maximum component reuse, minimal
redundant frames, explicit role/state variants, and complete prototype
navigation. The Dashboard surfaces problems; the owning CRM module
resolves them.</th>
</tr>
</thead>
<tbody>
</tbody>
</table>

# 1. How Claude Must Use This Specification

1.  Use this document as the generation authority for the Dashboard
    module. Do not redesign the product architecture or invent
    additional Dashboard submodules.

2.  Build in the batches in Section 14. Complete each batch before
    proceeding to the next, and reuse everything already created.

3.  Create native editable Figma layers with Auto Layout, components and
    variants wherever possible. Avoid flattened screenshots or detached
    copies.

4.  Preserve the persistent global CRM left navigation. Dashboard is a
    top-level module and the default landing module.

5.  Do not duplicate Inbox, Contacts, Calling, Campaigns, Orders,
    Payments, Team, Automation, Reports, Settings or Billing workflows
    inside Dashboard. Dashboard summarises and deep-links.

6.  Use realistic sample data that demonstrates hierarchy, alerts,
    comparisons and edge cases. Do not use lorem ipsum.

7.  Where this document defines a prototype assumption, use it
    consistently. Do not silently introduce a different product rule.

8.  At the end of each batch, audit the created surfaces against the IDs
    and requirements assigned to that batch and fix omissions before
    stopping.

# 2. Product Context and Dashboard Boundary

Dashboard is the operational control centre of a multi-module WhatsApp
CRM. It must answer five questions immediately:

- What needs my attention right now?

- What is happening in the business?

- Is WhatsApp / CRM setup and infrastructure healthy?

- How are the team and customer workflows performing?

- What should I do next?

Global CRM navigation must remain visible on normal Dashboard surfaces:
**Dashboard, Contacts, Inbox, Calling, Templates, Campaigns, Journeys /
Automation, Catalogue & Orders, Team & Access, AI Assistance / Agents,
Reports, Settings / Administration.**

Boundary rule: **Dashboard surfaces the problem. The owning module
resolves it.**

- Inbox owns conversation resolution and live messaging.

- Contacts owns customer identity, lead/customer lists and Customer 360.

- Calling owns call/follow-up worklists and detailed calling operations.

- Campaigns owns campaign creation, recipient management and performance
  drill-down.

- Journeys / Automation owns automation design and run repair.

- Catalogue & Orders owns product, order and fulfilment operations.

- Team & Access owns team/user/role/workload administration.

- Settings owns WhatsApp account setup, integrations and Dashboard
  defaults.

- Billing owns plans, invoices, wallet/credits and usage breakdown.

- Reports owns advanced historical reporting, scheduled reports and
  exports beyond the current Dashboard context.

# 3. Prototype Assumptions — Use These Defaults

For Figma generation only, accept the source document’s recommended
defaults so Claude is not blocked by unresolved product decisions. These
are prototype assumptions, not final backend policy.

| **Decision area**           | **Prototype rule**                                                                                                                                                         |
|-----------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Role presets                | Owner, Manager and Agent presets. Team Lead uses Manager-like scope; Admin uses Owner-like operational layout with permission-gated sensitive widgets.                     |
| Saved views                 | Personal views plus Admin-published role views.                                                                                                                            |
| Default date                | Today for operational widgets; selected period / comparison for trend widgets.                                                                                             |
| Combined-number metrics     | Aggregate additive measures; rates display a clearly defined weighted/aggregate treatment. Never simply sum rates.                                                         |
| Number mapping              | A WhatsApp number maps to one operational unit initially; architecture can expand later.                                                                                   |
| SLA                         | Configurable business-hours SLA. Do not hard-code a numeric SLA in the design.                                                                                             |
| High-value customer         | Configurable rule; show label/filter without hard-coded threshold.                                                                                                         |
| Stalled lead                | Stage-specific inactivity threshold; show descriptive label, not fixed rule.                                                                                               |
| Campaign attribution        | Do not show ROI/conversion attribution unless explicitly defined. In prototype, use delivery/read/reply/click metrics and label conversions as configurable where present. |
| Campaign spend              | Clearly label cost basis/components where shown.                                                                                                                           |
| Team presence               | CRM activity/presence based; do not imply true device presence.                                                                                                            |
| Inactive / overloaded staff | Configurable thresholds.                                                                                                                                                   |
| Low stock                   | Configurable by product/category.                                                                                                                                          |
| Delayed order               | Stage-specific SLA.                                                                                                                                                        |
| Payment destination         | Use a Payments destination placeholder and annotate that final module placement may be Payments or Orders \> Payments.                                                     |
| Alert dismissal             | Operational alerts may be dismissed; critical infrastructure alerts persist until resolved.                                                                                |
| AI insights                 | Plan/permission gated.                                                                                                                                                     |
| AI evidence                 | Always expose supporting metrics / affected records in insight detail.                                                                                                     |
| Data freshness              | Near-real-time operational data with visible “Last updated” timestamp and refresh state.                                                                                   |
| Optional commerce           | Hide commerce widgets when module is disabled unless an enablement CTA is explicitly relevant and permitted.                                                               |
| Scheduled reports           | Configured in Reports; Dashboard may surface status only.                                                                                                                  |
| Channels                    | WhatsApp-first. Hide unsupported channel filters.                                                                                                                          |
| Response-window logic       | Presentation only; do not encode platform rule calculations in Dashboard UI copy.                                                                                          |
| Billing visibility          | Owner/Admin by default; hidden for roles without permission.                                                                                                               |

# 4. Required Figma File Architecture

| **Figma page**                     | **Contents**                                                                                  |
|------------------------------------|-----------------------------------------------------------------------------------------------|
| 00 — Dashboard Foundations         | Shared CRM shell + Dashboard component library + variables + data display primitives.         |
| 01 — Dashboard Core                | DASH-S01 Owner/Admin default + representative conditional states.                             |
| 02 — Attention & Account Health    | DASH-S02 to DASH-S06.                                                                         |
| 03 — Dashboard Controls & Overlays | DASH-S07 to DASH-S16.                                                                         |
| 04 — Role & State Variants         | Manager, Agent and major widget/system states.                                                |
| 05 — Prototype Destinations        | Lightweight external-module placeholder frames used only for connected prototype transitions. |
| 06 — Prototype Map & QA            | Flow map / coverage notes if useful; do not clutter production pages.                         |

Do not create separate pages such as “Campaign Dashboard”, “Calling
Dashboard”, “Orders Dashboard”, “Team Dashboard” or “Payment Dashboard”.
Those are widgets inside DASH-S01 and drill into their owning modules.

# 5. Surface Taxonomy — Do Not Turn Every ID into a Full Page

| **ID**   | **Surface**               | **Implementation rule**                                                 |
|----------|---------------------------|-------------------------------------------------------------------------|
| DASH-S01 | Dashboard Overview        | Full page; primary Dashboard frame.                                     |
| DASH-S02 | Alerts & Attention Centre | Full page; secondary Dashboard-owned page.                              |
| DASH-S03 | Alert Detail              | Right-side drawer variant.                                              |
| DASH-S04 | Setup Checklist           | Right-side drawer variant.                                              |
| DASH-S05 | WhatsApp Number Health    | Right-side drawer variant.                                              |
| DASH-S06 | Number Health Comparison  | Wide drawer / expanded panel variant.                                   |
| DASH-S07 | Dashboard Filter          | Desktop popover; responsive drawer/bottom-sheet variant if represented. |
| DASH-S08 | Saved Views               | Popover.                                                                |
| DASH-S09 | Customise Dashboard       | In-page edit mode variant of DASH-S01; not an unrelated page.           |
| DASH-S10 | Quick Actions             | Popover / launcher.                                                     |
| DASH-S11 | Recent Activity           | Right-side drawer.                                                      |
| DASH-S12 | AI Management Summary     | Right-side drawer.                                                      |
| DASH-S13 | AI Insight Detail         | Right-side drawer.                                                      |
| DASH-S14 | Export Dashboard          | Modal.                                                                  |
| DASH-S15 | Reassign Pending Work     | Modal.                                                                  |
| DASH-S16 | Guided Tour               | Coach-mark overlay / walkthrough state.                                 |

# 6. Foundation and Component System

Before creating Dashboard screens, Claude must inspect any existing CRM
design system in the Figma file. Reuse existing global shell,
typography, colours, buttons, inputs, badges, tables and icons. Create
Dashboard-specific components only when no suitable shared component
exists.

| **Component family** | **Required components / variants**                                                                                      |
|----------------------|-------------------------------------------------------------------------------------------------------------------------|
| CRM shell            | Global left navigation; workspace/tenant identity; top application chrome; page content container.                      |
| Dashboard header     | Page title; saved view selector; Filters; Last updated; Refresh; Export; Customise; role/context indicators.            |
| Scope controls       | Date range; branch/brand; WhatsApp number; team/employee; comparison period; active filter chips.                       |
| Attention            | Priority summary; severity badge; alert row/card; count + description + owner/entity + CTA; positive/no-action variant. |
| KPI / snapshot       | Metric card with value, period, delta/comparison, optional drill-down affordance; restricted/empty variants.            |
| Domain widget        | Reusable widget shell with title, context, summary metrics, status, mini-list/chart, “View details” / drill-down.       |
| WhatsApp health      | Number identity, brand/branch, connection, verification, quality, limit/capacity, restriction, alert status.            |
| Team workload        | User/team row, open work count, overdue/unassigned count, status/presence indicator, overload/inactive flag.            |
| Campaign summary     | Campaign row/card, sent/delivered/read/replied/failed/click metrics, spend label, alert state.                          |
| Commerce             | Order stage summary, delayed count, payment status, low stock indicator; conditional enabled/disabled handling.         |
| Automation health    | Active/paused/failed automation, stuck customers, integration/webhook status.                                           |
| Charts / trends      | Simple trend line/bar primitives, current vs previous period label, empty/error/loading variants.                       |
| AI insight           | Insight card; change statement; evidence metric; recommendation; action CTA; confidence/explainability affordance.      |
| Activity             | Activity item with actor, entity, module, timestamp, status, open-source-record action.                                 |
| Continue work        | Draft/pending/recently opened work item with module icon, status and resume action.                                     |
| Setup                | Checklist progress card, percentage, completed/blocked/incomplete step variants.                                        |
| Usage warning        | Plan/usage/wallet warning, severity, threshold context, Billing CTA; permission-hidden variant.                         |
| Overlays             | Standard drawer, wide drawer, modal, popover, coach mark, toast/banner.                                                 |
| System states        | Skeleton, error banner, disconnected dependency, restricted, partial data, no-data, filter-empty states.                |

# 7. DASH-S01 — Canonical Main Dashboard Architecture

Build the Dashboard in this hierarchy. Do not create a wall of 30 KPI
cards. Priority first, business summary second, operational-domain
widgets third, trends/insights fourth, secondary information last.

| **Section**                              | **Required content**                                                                                                                                                                                                                                   |
|------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 1\. Header / Workspace Context           | Dashboard title; Saved View selector; Filters; Last updated; Refresh; Export and Customise where permitted.                                                                                                                                            |
| 2\. Personalised Welcome / Quick Actions | “Good morning, \[User\]. Here’s what needs your attention today.” + Quick Actions launcher. Keep compact.                                                                                                                                              |
| 3\. Attention Needed — Highest Priority  | Unread/pending replies; unassigned conversations; overdue follow-ups; delayed orders; payment issues; WhatsApp account/quality problem; campaign failure; automation/system failure. Every item drills into exact filtered records or owning settings. |
| 4\. Setup Checklist — Conditional        | Visible prominently only while workspace setup is incomplete; progress + Continue Setup. Collapse/remove prominence when setup reaches 100%.                                                                                                           |
| 5\. Business Snapshot                    | New leads; open conversations; orders/sales where enabled; payments where permitted. Show selected period and comparison.                                                                                                                              |
| 6\. WhatsApp Health + Inbox              | Connected number health; quality/restrictions/capacity/alerts. Inbox unread, pending reply, unassigned, SLA breach.                                                                                                                                    |
| 7\. Sales & Follow-ups + Campaigns       | Pipeline/stages; calls/follow-ups due; stalled/high-value customers. Campaign delivery/read/reply/failure/click/spend summaries.                                                                                                                       |
| 8\. Orders & Payments + Team             | Fulfilment status; delayed orders; payment collection; workload; overloaded/inactive users; unassigned work. Conditional/permission-dependent.                                                                                                         |
| 9\. Automation / System Health           | Active/paused/failed; customers stuck; disconnected integration/webhook problems.                                                                                                                                                                      |
| 10\. Trends                              | Simple current-vs-previous period trends. Avoid enterprise-report complexity.                                                                                                                                                                          |
| 11\. AI Business Summary                 | What changed; possible drivers; what needs attention; recommended next actions; evidence and links.                                                                                                                                                    |
| 12\. Recent Activity + Continue Work     | Important workspace activity; drafts, pending tasks and recently opened work.                                                                                                                                                                          |
| 13\. Usage / Plan Warning — Conditional  | Only when relevant and permitted; plan/limit/wallet/credit warning with Billing action.                                                                                                                                                                |

## 7.1 Representative Owner/Admin Sample Data

- Attention example: 23 Unassigned chats; 8 overdue follow-ups; 4
  delayed orders; 1 WhatsApp quality warning; Campaign “Festive Launch”
  failed for 17% of recipients.

- Business Snapshot example: 148 new leads, 71 open conversations, 36
  orders, ₹4.8L collected payments for selected period. Use clearly
  sample values.

- WhatsApp Health example: +91 XXXXX 12345 — Delhi — Connected — Quality
  declining — active alert. Affected number identity must always be
  visible in combined mode.

- Team example: 3 overloaded users, 12 unassigned items, 1 inactive
  assignee with pending work.

- Automation example: “Payment Reminder” — 17 customers stuck \>6 hours.

- AI example: “Campaign replies fell 24% vs previous period” with
  supporting reply counts and action “View Campaign”.

# 8. Requirements by Dashboard-Owned Surface

## DASH-S02 — Alerts & Attention Centre

- Alert filters: severity, category/type, number, branch, team, status.

- Rows/cards: severity, issue, affected entity, owner, timestamp,
  status, action.

- Actions: Open; acknowledge; dismiss only where allowed; mark resolved
  only where appropriate; reassign where applicable.

- Critical infrastructure alerts persist until resolved even if visual
  dismissal is attempted.

## DASH-S03 — Alert Detail

- Issue; severity; affected business/number/user; detected time;
  business impact; recommended action; related records.

- Primary CTA opens exact owning-module record/configuration.

- Informational alert must not display a false “Resolve” CTA.

- Close returns to Dashboard preserving filters/view.

## DASH-S04 — Setup Checklist

- Overall progress; connect number; verification; business profile;
  team; permissions; templates; test message.

- Completed steps have checkmarks; blocked steps explain dependency.

- Continue next incomplete step is primary CTA; individual incomplete
  steps are directly openable.

## DASH-S05 — WhatsApp Number Health

- Connection; verification; quality; messaging restriction;
  capacity/limit; response-window information; warnings; branch/brand
  mapping.

- Actions: reconnect/fix/open settings; view affected chats; refresh.

## DASH-S06 — Number Health Comparison

- Compare number, brand/branch, connection, quality, limit/capacity,
  alerts and activity.

- Selecting number opens DASH-S05; affected-number identity always
  visible.

## DASH-S07 — Dashboard Filter

- Date; WhatsApp number(s); branch/brand/department; team member;
  comparison period; supported channel only.

- Cascading filters prevent impossible combinations.

- Apply refreshes S01; Clear/Reset; Cancel preserves previous scope; no
  matching data is valid empty state.

## DASH-S08 — Saved Views

- My Default, Management, Sales, Support, Operations; use role-permitted
  subset.

- Personal views + admin-published role views.

- Apply changes Dashboard; Manage views goes to Settings when
  administrative.

## DASH-S09 — Customise Dashboard

- In-page edit mode, not a separate unrelated visual system.

- Hide/show permitted widgets; reorder; reset.

- Save persists layout; Cancel discards changes; role default
  administration deep-links to Settings.

## DASH-S10 — Quick Actions

- Start chat; create campaign; add/import contact; open calling/add
  follow-up; create automation; catalogue/product; create/view order;
  invite user/assign work where permitted.

- Each action immediately hands off to responsible module.

## DASH-S11 — Recent Activity

- Activity item, actor, entity, module, timestamp, status.

- Open source record is primary action.

## DASH-S12 — AI Management Summary

- Daily/weekly plain-language business movement; pending work;
  failures/risks; wins; recommendations.

- Each recommendation can open the supporting action/record.

## DASH-S13 — AI Insight Detail

- What changed; possible drivers; affected area; evidence/metrics;
  recommendation.

- Always expose evidence/underlying records. AI is an
  intelligence/navigation layer, not source of truth.

## DASH-S14 — Export Dashboard

- Current filters/view summary; Excel/CSV/PDF; included metrics;
  restricted-metric handling.

- Restricted data omitted automatically. Generate / Cancel.

## DASH-S15 — Reassign Pending Work

- Affected work; current owner; replacement owner; affected count.

- Confirm; open full Team workload manager for complex reassignment.
  Large impact needs confirmation.

## DASH-S16 — Guided Tour

- First-login / Help coach marks.

- Next; Back; Skip; Finish.

- Highlight attention, filters/views, drill-down behaviour and quick
  actions without obscuring the entire Dashboard.

# 9. Role Variants — Build Presets, Not Entirely Separate Designs

| **Role preset**     | **Dashboard emphasis**                                                                                                                                         | **Hide / restrict by default**                                                                                        |
|---------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------|
| Owner / Super Admin | Full business KPIs, revenue/orders/payments, campaign performance/spend, team, WhatsApp health, billing/usage, AI management summary, cross-branch comparison. | Nothing except explicit policy-controlled sensitive metrics.                                                          |
| Admin / Operations  | Pending/unassigned work, account/system problems, delayed operations, campaign failures, workload, setup and integrations.                                     | Sensitive financial/team metrics if permission absent.                                                                |
| Manager / Team Lead | Leads, pipeline, follow-ups, calls, stalled/high-value cohorts, team workload/conversion.                                                                      | Billing; tenant-wide sensitive finance; other branches/teams outside scope.                                           |
| Agent               | Pending replies, own follow-ups, own calls, assigned leads, notifications, recent activity, continue work, quick actions.                                      | Company-wide KPIs, revenue, spend, payments, billing, cross-team metrics, reassignment unless specifically permitted. |

Permission UX: **Hide** when existence of the capability/data should not
be exposed. **Disable** when the user understands the feature but cannot
act in the current context, with an explanation. Use an access-denied
state primarily for stale/deep links or permissions that changed after
load.

# 10. System and Edge-State Generation Rules

Do not duplicate every full Dashboard frame for every state. Create
reusable component variants and apply representative state frames where
they materially affect hierarchy or navigation.

| **State family**                | **Required behaviour**                                                                                 |
|---------------------------------|--------------------------------------------------------------------------------------------------------|
| Whole Dashboard loading         | Skeleton cards/chart areas. Preserve application shell.                                                |
| Refreshing                      | Keep safe existing values visible; show “Updating…” then “Updated just now”.                           |
| Partial Dashboard error         | Banner: some Dashboard data could not be loaded; Retry + continue viewing successful widgets.          |
| Widget loading/data/empty/error | Every important widget supports these core variants.                                                   |
| Restricted                      | No sensitive count leakage. Explain only when capability existence may be disclosed.                   |
| Disconnected dependency         | Show disconnected integration/account message + repair CTA only if permitted.                          |
| Partial data                    | Visually label that data is incomplete; keep available data usable.                                    |
| Filter-empty                    | “No activity matches the selected filters.” + Clear filters / Change date.                             |
| Attention positive state        | If no critical issues exist, show a positive/no-action state; do not make the priority region vanish.  |
| Optional module disabled        | Hide the widget by default; only show enable/configure CTA when intentionally relevant and authorised. |

# 11. Cross-Module Destinations — Use Placeholder Frames, Do Not Build Other Modules

| **Placeholder**                   | **Owning module**                | **Context carried from Dashboard**                                            |
|-----------------------------------|----------------------------------|-------------------------------------------------------------------------------|
| INB-LIST / INB-CONV               | Inbox                            | Unread, pending reply, unassigned, SLA breach; conversation view.             |
| CON-LIST / CON-360                | Contacts                         | Active/stalled/high-value cohort; selected Customer 360.                      |
| CALL-LIST                         | Calling                          | Calls due / overdue follow-up / ownership scope.                              |
| CAM-LIST / CAM-DETAIL / CAM-BUILD | Campaigns                        | Campaign status/ID/recipient cohort; new campaign.                            |
| AUTO-LIST / AUTO-DETAIL           | Journeys / Automation            | Automation/run ID and failure context.                                        |
| ORD-LIST / ORD-DETAIL             | Catalogue & Orders               | Order status/stage/delay; selected order.                                     |
| PAY-LIST                          | Payments placeholder             | Payment status; final product location may be Payments or Orders \> Payments. |
| TEAM-WORK                         | Team & Access                    | Branch/team/user/workload filters; complex reassignment.                      |
| SET-WA                            | Settings / WhatsApp Accounts     | Affected WhatsApp number ID.                                                  |
| SET-TEAM                          | Team / Permissions               | Setup step, user/role/permission context.                                     |
| SET-DASH                          | Settings / Dashboard Preferences | Saved/default views and widget preferences.                                   |
| BILL-USAGE                        | Billing                          | Workspace/plan/wallet/usage context.                                          |
| REPORTS                           | Reports                          | Current Dashboard filter context.                                             |
| SUPPORT                           | Help / Support                   | Error and source context where applicable.                                    |

Use a consistent prototype context annotation: tenant/workspace,
branch(es), WhatsApp number(s), team, employee where relevant, date
range, comparison period, source widget, and record/status-specific
context. Back behaviour should preserve the destination module’s
received filter context and keep Dashboard accessible in global
navigation.

# 12. Prototype Wiring Matrix

| **Source action**        | **First destination**   | **Next destination / behaviour**                  |
|--------------------------|-------------------------|---------------------------------------------------|
| Attention alert          | DASH-S03                | Exact owning module / record / setting            |
| View All Alerts          | DASH-S02                | Alert list + detail + owning module               |
| Setup progress           | DASH-S04                | SET-WA / SET-TEAM / Templates / Inbox test action |
| WhatsApp health          | DASH-S05                | SET-WA / INB-LIST                                 |
| Compare numbers          | DASH-S06                | DASH-S05 / SET-WA                                 |
| Inbox metric             | INB-LIST                | INB-CONV                                          |
| Sales/pipeline metric    | CON-LIST                | CON-360                                           |
| Calling/follow-up metric | CALL-LIST               | Calling workflow                                  |
| Campaign metric          | CAM-DETAIL              | Campaign recipients / affected cohort             |
| New Campaign             | CAM-BUILD               | Campaign flow                                     |
| Order metric             | ORD-LIST                | ORD-DETAIL                                        |
| Payment metric           | PAY-LIST                | Payment/order/customer context placeholder        |
| Low stock                | Catalogue filtered view | Catalogue workflow                                |
| Team workload            | TEAM-WORK               | DASH-S15 or full workload management              |
| Automation failure       | AUTO-LIST / AUTO-DETAIL | Automation workflow                               |
| AI summary/insight       | DASH-S12 / DASH-S13     | Recommended owning module / record                |
| Usage warning            | BILL-USAGE              | Billing workflow                                  |
| Export                   | DASH-S14                | Generated state / close                           |
| Customise                | DASH-S09                | Updated DASH-S01 / SET-DASH                       |
| Quick Actions            | DASH-S10                | Responsible module                                |
| Recent activity          | DASH-S11                | Source record                                     |

# 13. Visual and Interaction Constraints

- Desktop-first CRM frame. Preserve the common application shell and
  avoid creating a standalone Dashboard app.

- Use Auto Layout for all cards, widget grids, tables/lists, drawers,
  modals and responsive groups.

- Do not overuse colour. Reserve semantic emphasis for
  status/severity/health and primary actions.

- Keep the Attention region visibly dominant but compact enough that the
  business summary remains above or near the first viewport fold on a
  typical desktop frame.

- Prefer mixed widget structures (small metrics + short lists + compact
  trends) rather than repetitive metric cards.

- Each widget must show its scope or inherit it clearly from the
  Dashboard header. When multiple WhatsApp numbers are combined,
  affected-number identity remains visible in alerts and health issues.

- Drill-down affordances must be obvious: clickable metric, row, card,
  “View details”, or CTA. Do not make users guess which summary is
  interactive.

- Use plain-language labels for operational problems and AI summaries.
  Avoid engineering terminology unless the affected user needs it.

- Create one coherent iconography and spacing system. Do not redesign
  shared buttons/inputs/navigation per batch.

- No embedded long wizards in Dashboard. Launch responsible module
  workflows instead.

# 14. Sequential Build Batches for One Claude Session

| **Batch**                                 | **Deliverable**                                                                                                                                                                                         |
|-------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| BATCH 0 — Inspect + Foundations           | Inspect existing Figma shell/design system. Create/reuse shared Dashboard primitives and component variants. Do not build final screens yet.                                                            |
| BATCH 1 — Main Dashboard                  | Create DASH-S01 Owner/Admin default with all required hierarchy and realistic sample data. Also create one setup-incomplete variant and one positive/no-critical-alert variant using shared components. |
| BATCH 2 — Attention + WhatsApp Health     | Create DASH-S02 to DASH-S06 using the drawer/page systems established earlier. Wire key attention and number-health interactions back to S01 and to placeholder destinations.                           |
| BATCH 3 — Controls + Secondary Overlays   | Create DASH-S07 to DASH-S16: filters, saved views, customise mode, quick actions, activity, AI drawers, export, reassignment, guided tour.                                                              |
| BATCH 4 — Role + State Variants           | Create Manager and Agent presets plus reusable loading/empty/error/restricted/disconnected/partial-data variants. Do not clone every page for every state.                                              |
| BATCH 5 — Prototype Destinations + Wiring | Create minimal external destination placeholder frames and wire all cross-module drill-downs with preserved context. Do not design the other modules.                                                   |
| BATCH 6 — Final QA + Auto-fix             | Audit every DASH-S ID, DASH-F flow, edge state, role rule, scope rule and major source requirement. Produce PASS/FAIL, automatically fix every FAIL, and leave no orphan CTA or surface.                |

# 15. Final Requirement Coverage Checklist

**☐** Global CRM left navigation persists and Dashboard is highlighted
as the top-level module.

**☐** DASH-S01 contains the required hierarchy without becoming a wall
of KPI cards.

**☐** DASH-S02 through DASH-S16 exist in the correct surface type.

**☐** Attention items, WhatsApp health, Inbox, sales/calling, campaigns,
commerce, team, automation, AI, usage and activity areas have clear
actions.

**☐** Every drill-down leads to the correct Dashboard surface or
external-module placeholder.

**☐** Filters cascade logically and preserve access boundaries.

**☐** Combined-number alerts identify the affected number.

**☐** Owner/Admin, Manager/Lead and Agent experiences are visibly
differentiated by content and permissions, not by inconsistent design
systems.

**☐** Every important widget supports Loading, Data, Empty, Error,
Restricted, Disconnected and Partial-data patterns as relevant.

**☐** Partial widget failure never blanks the whole Dashboard.

**☐** Critical infrastructure alerts cannot be visually dismissed into
invisibility.

**☐** AI summary/insight always provides evidence and links to source
records.

**☐** Optional modules and sensitive metrics are hidden/restricted
appropriately.

**☐** Export respects current filters/view and restricted data.

**☐** Customise is an edit mode of Dashboard and uses component reuse.

**☐** No complex workflow is reimplemented inside Dashboard.

**☐** All prototype back/close/cancel behaviours preserve context.

**☐** No orphan buttons, overlays or destination placeholders remain.

# 16. Explicit Do-Not-Do Rules

- Do not create separate Campaign/Calling/Orders/Team/Payments
  dashboards inside the Dashboard module.

- Do not turn every overlay ID into a standalone full page.

- Do not invent hard-coded thresholds for SLA, high value, stalled lead,
  low stock, overloaded team member or delayed order.

- Do not expose revenue, payments, billing, spend or sensitive employee
  metrics to roles that should not see them.

- Do not show generic health alerts without the affected WhatsApp number
  when multiple numbers are in scope.

- Do not show AI recommendations without evidence or a route to
  underlying records.

- Do not create a Dashboard wizard for WhatsApp setup, campaign
  creation, imports or automation building.

- Do not silently redesign components created in earlier batches.

- Do not stop the final QA batch while any required screen, CTA, state
  or flow remains FAIL.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>FINAL GENERATION PRINCIPLE<br />
</strong>Build one coherent operational control centre. Reuse components
aggressively. Surface only what the current role can act on or
understand. Preserve scope and context. Dashboard identifies the next
action; specialist modules complete the work.</th>
</tr>
</thead>
<tbody>
</tbody>
</table>
