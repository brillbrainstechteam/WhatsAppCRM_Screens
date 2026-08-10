# Product Problem Map

This file captures the primary business problem each module is expected to solve. It is product context, not a screen specification.

| Module | High-level problem | Primary value | Status |
|---|---|---|---|
| Contacts | Customer data is scattered across registers, phones, files and team members. | One clean, searchable and usable customer database. | Core |
| Inbox | Conversations happen on individual phones without clear ownership or shared visibility. | Shared, accountable customer communication. | Core |
| Calling | Calls and follow-ups depend on memory, separate lists and incomplete notes. | Structured call queues, outcomes and follow-up accountability. | Core / Phase 2 |
| Templates | Teams struggle to create compliant, consistent, reusable WhatsApp templates. | Lower drafting effort and fewer template errors/rejections. | Core |
| Campaigns | Bulk communication is poorly targeted, difficult to personalise and not measurable. | Controlled, segmented and trackable outreach. | Core |
| Team & Access | Ownership and access are unclear across employees, teams, branches and numbers. | Responsibility, controlled access and management visibility. | Core |
| Bots & Automation | Repetitive enquiries, data collection, reminders and routing consume employee time. | Automate repeatable work with human handover. | Phase 2 |
| Catalogue & Orders | Product sharing, order confirmation, payment and status updates are disconnected. | Connect WhatsApp product discovery with order/payment workflows. | B2C Core / B2B Optional |
| AI Assistance | Teams spend time reading, drafting, preparing and identifying priorities. | Assist users with summaries, suggestions and prioritisation without removing control. | Phase 2/3 |
| Dashboard | Owners cannot see what needs attention or understand business health without opening many modules. | One operational control centre with drill-down to exact records. | Core |
| Onboarding | Meta/WhatsApp multi-client onboarding is technical, error-prone and difficult to resume/support. | Guided, auditable provider/client/number setup. | Platform Core |

## Cross-cutting problems
- Multi-tenant isolation and branch/number scoping.
- Role-based visibility and sensitive data controls.
- Ownership and handoff across Contacts, Inbox, Calling and Team.
- Consent and messaging eligibility.
- Audit trails for consequential actions.
- Context preservation across module transitions.
- Clear error/empty/loading/restricted/disconnected states.
