# Module Build Order and Readiness

## Current recommended order
1. **Global shell / shared foundations** — READY
2. **Contacts** — READY FOR IMPLEMENTATION
3. **Dashboard** — READY FOR IMPLEMENTATION
4. **Inbox** — raw source available; screen architecture pending
5. **Calling** — raw source available; screen architecture pending
6. **Templates** — raw source available; screen architecture pending
7. **Campaigns** — raw source available; screen architecture pending
8. **Team & Access** — raw source available; screen architecture pending
9. **Journeys / Automation** — raw source available; screen architecture pending
10. **Catalogue & Orders** — raw source available; screen architecture pending
11. **AI Assistance / Agents** — raw source available; screen architecture pending
12. **Onboarding / Provider + Client Setup** — raw source available; screen architecture pending
13. **Reports / Settings** — derive as dedicated specifications after operational modules stabilise.

## Why Contacts first
Contacts establishes shared customer identity, Customer 360, ownership, segmentation and data-quality patterns referenced by many later modules.

## Why Dashboard second
Dashboard can then reuse shared contact/role/scope concepts and link to placeholder routes for modules not yet implemented.

## Freeze rule
After a module passes final QA, freeze its approved routes and shared-component contracts. Later modules may extend global components carefully but should not redesign completed modules casually.
