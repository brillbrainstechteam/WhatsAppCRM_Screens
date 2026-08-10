# Master CRM Context

## Product
A multi-tenant, multi-module WhatsApp-first CRM for business teams. The product centralises customer identity, conversations, calling, templates, campaigns, automation, commerce, team ownership and AI assistance around connected WhatsApp business numbers.

## Global navigation
1. Dashboard
2. Contacts
3. Inbox
4. Calling
5. Templates
6. Campaigns
7. Journeys / Automation
8. Catalogue & Orders
9. Team & Access
10. AI Assistance / Agents
11. Reports
12. Settings / Administration

Onboarding is a setup workflow and provider/client administration concern rather than a normal day-to-day left-nav operational module.

## Global product rules
- The CRM is multi-tenant. One client's data must never appear in another client's workspace.
- A workspace may have multiple WhatsApp numbers mapped to brands, branches, departments or other operating units.
- Users have role- and scope-based access.
- Customer identity is central. Specialist modules reference Contact ID rather than creating separate customer records.
- Cross-module navigation must preserve context: workspace, branch, number, team/user, date/filter context and record identifiers.
- Operational modules answer “what work should I do now?” Settings governs low-frequency configuration and permissions.

## Module ownership
### Dashboard
Operational control centre. Surfaces business health, work requiring attention and cross-module summaries. It does not reproduce specialist workflows.

### Contacts
Canonical customer/contact identity, classification, consent, source, segmentation, ownership, data quality and Customer 360.

### Inbox
Shared conversation workspace, ownership, reply workflow, labels, notes, handoff, customer context, response-window guidance and conversation analytics.

### Calling
Call queues, call preparation, outcomes, follow-ups, call history, telephony integration and calling analytics.

### Templates
WhatsApp template repository, guided template creation, validation, Meta approval/sync, reusable libraries and template governance.

### Campaigns
Audience selection, personalization, scheduling, send progress, recipient results, performance, follow-up/retargeting and campaign governance.

### Journeys / Automation
Trigger-driven and message-driven workflows, conditions, delays, data collection, actions, human handoff, testing, publishing and monitoring.

### Catalogue & Orders
Product catalogue, product sharing, cart/selection, checkout, payment, order status, returns/refunds, integrations and commerce analytics.

### Team & Access
Users, teams, roles, permissions, WhatsApp-number access, workload/availability, assignment, handover, security and audit.

### AI Assistance / Agents
Summaries, suggestions, lead intelligence, knowledge-grounded assistance, AI agents, human approval/handover, safety, testing and usage controls.

### Reports
Advanced historical, cross-module, scheduled and exportable analytics. Operational modules may have local lightweight reporting.

### Settings / Administration
Workspace configuration, connected numbers, integrations, shared masters, permissions, defaults and other low-frequency administrative setup.

## What not to do
- Do not turn each module into a standalone application.
- Do not duplicate user/team administration inside Contacts or Inbox.
- Do not duplicate campaign building inside Dashboard.
- Do not duplicate Customer 360 data in every module; use shared contact context components and routes.
