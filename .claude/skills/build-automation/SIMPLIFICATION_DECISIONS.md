# Flow Builder / Automation — Simplification Decisions

This file records deliberate simplifications made after evaluating the uploaded v2 requirement.

## 1. Reduced the module to three primary screens

Source contains many functional areas but does not define a screen architecture.

V1 primary surfaces:
- Automation Library
- Starter Gallery
- Flow Builder

Validation, Test Mode, Versions, Activity, Publish, Node Editing and errors are panels/drawers/modals.

Reason:
The module should feel like one builder, not a collection of technical admin pages.

## 2. Resolved the Conditions contradiction

Source says:
- Conditions are in Basic palette.
- Conditions & Routing are Phase 2.

Decision:
Keep only **simple branches** in Core:
- answer option
- reply/no reply
- simple tag/field equality
- fallback

Defer:
- advanced AND/OR
- nested conditions
- prior-activity expressions
- random/split routing

Reason:
Removing all conditions would break basic conversational journeys, while full rule building is too heavy for V1.

## 3. Reduced Core trigger breadth

Source marks a very broad trigger set Core, including Sheets/API/webhooks.

Core UI now prioritizes:
- customer message/keyword
- campaign reply/button
- contact created/tag/stage/field change
- date/relative date

Sheets/API/webhook/ecommerce triggers remain Advanced/use-case placeholders.

Reason:
Integration credentials and setup would otherwise dominate the builder.

## 4. Consolidated message types

Instead of separate visible blocks for text/image/video/audio/document/location/template/product/payment/Flow etc.:

One `Send Message` block with modes.

Catalogue/Product, WhatsApp Flow and Payment appear only when capability exists.

Reason:
The palette must remain understandable.

## 5. Removed hard-coded cost claim from session guidance

Source suggested copy equivalent to "free and uncapped here; templates cost more and may be capped."

Decision:
Keep the behavioral guidance but use policy-safe wording about open-session interactive messaging vs approved-template fallback.

Reason:
Pricing/cap rules can evolve and should not be hard-coded into core UX copy.

## 6. No true blank canvas

New Flow opens Starter Gallery.

Expert option:
`Minimal Flow` with Start → Message → End.

Reason:
Preserves flexibility without reproducing blank-canvas paralysis.

## 7. Ready-made flows reduced to 6 canonical starters

Source requests 5–8.

Decision:
Ship six strong starter use cases plus Minimal Flow.

Reason:
Enough breadth without turning starter selection into another library problem.

## 8. Test Mode is a deterministic simulator in prototype

Source mentions testing with selected WhatsApp numbers.

Prototype:
- simulated contact/number
- path runner
- message previews
- branch responses
- resulting CRM updates

No real WhatsApp test execution.

Reason:
This is a frontend prototype and should not create a production execution engine.

## 9. Versioning kept lightweight

Keep:
- Draft
- Published version
- history list
- rollback

Do not build:
- visual diff engine
- merge/conflict model
- branch-like version management

Reason:
Rollback trust is important; Git-like complexity is not.

## 10. Approval remains optional and minimal

Source says manager approval where configured.

Decision:
Default OFF.
If ON:
- Send for Approval
- Approved / Changes needed simple state

No full approval queue/product in V1 unless later specified.

Reason:
Avoid forcing enterprise governance onto SME teams.

## 11. Audit is not a standalone screen

Activity panel in Builder + Export action.

Reason:
Audit is necessary for governance but not a primary operational destination.

## 12. Analytics fully deferred from Core

Source already marks Analytics & Monitoring Phase 2.

No full flow analytics page in V1.

May show:
- simple status
- latest test/publish
- runtime error indicator

Reason:
Do not spend V1 effort on per-node charts before the builder itself is proven.

## 13. Commerce automation remains Phase 2

Do not build:
- cart calculation
- shipping/discount logic
- COD logic
- checkout automation
- order lifecycle logic

Use product/payment/order references only where needed.

Reason:
These belong to Catalogue & Orders / Commerce capabilities and are explicitly Phase 2.

## 14. AI Agent configuration remains outside Automation

Keep one:
`Hand off to AI Agent`

Do not configure AI behavior here.

Reason:
The source explicitly extracted AI Agents into a separate module.

## 15. Integration credentials stay outside the builder

API/webhook/action blocks may exist.

Credentials and connection setup:
Settings / Integrations.

Reason:
Keeps Advanced palette powerful without making the builder look technical.

## 16. No separate page for each flow state

Draft/Testing/Live/Paused/Inactive are filters/status states of one Automation Library.

Reason:
Lifecycle state does not justify separate navigation.

## What was NOT removed

Still Core:
- drafts
- clone
- pause/resume/archive/delete
- Tested/Not tested trust signal
- visual canvas
- validation
- duplicate-trigger checking
- session-risk checking
- questions/data capture
- simple routing
- delays/no-response
- human handover
- AI Agent handoff
- ready-made flows
- test mode
- publish
- rollback
- safety/error deep-linking
- permissions
- audit/export
