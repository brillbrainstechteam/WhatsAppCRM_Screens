# Templates — Figma Capture Manifest

Deterministic routes for capturing the Templates module (TPL-S01–S15, plus the
shared Approved Template Picker) once this batch has passed QA. Every URL is
reproducible — no click-through sequences required. Scope keys (`role`,
`branchId`, `whatsappNumberId`) and overlay keys (`drawer`, `modal`, `mode`,
`state`) follow CODE_FIRST_ADAPTER.md.

Capture at 1440px desktop.

## 00 — Foundations
1. `/templates` — Owner default, All view (baseline)

## 01 — Repository (TPL-S01)
2. `/templates?view=all`
3. `/templates?view=active`
4. `/templates?view=draft`
5. `/templates?view=pending`
6. `/templates?view=approved`
7. `/templates?view=rejected`
8. `/templates?view=disabled`
9. `/templates?view=in-appeal`
10. `/templates?view=archived`
11. `/templates?view=deleted`
12. `/templates?state=loading` — repository loading skeleton
13. `/templates?state=empty` — forced first-time-empty
14. `/templates?q=zzzznomatch&state=no-results` — search-empty
15. `/templates?state=connection-disconnected`
16. `/templates?state=sync-failure`
17. `/templates?waba=waba_main` / `?waba=waba_service_north` — WABA-scoped views
18. `/templates?modal=create` — TPL-S03 Create Template
19. `/templates?mode=bulk&modal=bulk-action&action=archive&count=5`
20. `/templates?mode=bulk&modal=bulk-action&action=delete&count=2`
21. `/templates?role=agent` / `?role=manager` / `?role=owner` — role variants

## 02 — Template Detail (TPL-S02, S09, S12)
22. `/templates/tmpl_festive_launch` — Approved, favourite, language family with 3 members
23. `/templates/tmpl_payment_reminder` — Draft, internal approval awaiting-review
24. `/templates/tmpl_appointment_reminder` — Pending, internal approval changes-requested
25. `/templates/tmpl_summer_clearance` — Rejected, primary CTA "Fix & Resubmit"
26. `/templates/tmpl_summer_clearance?drawer=rejection&templateId=tmpl_summer_clearance` — TPL-S09 Rejection & Resolution
27. `/templates/tmpl_loyalty_bonus` — In Appeal
28. `/templates/tmpl_old_welcome_flow_gate` — Disabled
29. `/templates/tmpl_diwali_2025_promo` — Archived, primary CTA "Restore"
30. `/templates/tmpl_festive_launch?tab=languages` — TPL-S12 Language Versions
31. `/templates/tmpl_festive_launch?tab=history` — deferred-tab notice
32. `/templates/tmpl_festive_launch?tab=performance` — deferred-tab notice
33. `/templates/does_not_exist` — not-found ErrorState
34. `/templates/tmpl_festive_launch?state=permission-denied`

## 03 — Composer: Basics (TPL-S04)
35. `/templates/new?source=scratch&step=basics` — empty Basics
36. `/templates/new?source=clone&cloneFrom=tmpl_festive_launch&step=basics` — clone, prefilled
37. `/templates/new?source=library&libraryId=lib_payment_reminder&step=basics` — from library
38. `/templates/new?source=language&familyId=family_festive_launch&step=basics` — add language version
39. `/templates/new?source=edit&templateId=tmpl_summer_clearance&step=basics` — fix a rejected template
40. `/templates/new?source=scratch&step=basics&waba=waba_service_north` — format grid with Catalogue/Flow/Payment disabled + reason

## 04 — Composer: Compose (TPL-S05A–S05G)
41. `/templates/new?source=edit&templateId=tmpl_festive_launch&step=compose&format=standard` — Standard, fully populated
42. `/templates/new?source=edit&templateId=tmpl_summer_collection_carousel&step=compose&format=carousel` — Carousel, 3 cards
43. `/templates/new?source=edit&templateId=tmpl_new_collection_catalogue&step=compose&format=catalogue` — Catalogue, connected
44. `/templates/new?source=scratch&step=compose&format=catalogue&waba=waba_service_north` — Catalogue, disconnected dependency state
45. `/templates/new?source=edit&templateId=tmpl_otp_login&step=compose&format=authentication` — Authentication guided UI
46. `/templates/new?source=edit&templateId=tmpl_flash_sale_coupon&step=compose&format=offer` — Offer/Coupon
47. `/templates/new?source=edit&templateId=tmpl_satisfaction_survey_flow&step=compose&format=flow` — Flow, connected
48. `/templates/new?source=scratch&step=compose&format=flow&waba=waba_service_north` — Flow, unavailable dependency state
49. `/templates/new?source=edit&templateId=tmpl_checkout_reminder&step=compose&format=payment` — Payment, available
50. `/templates/new?source=scratch&step=compose&format=payment&waba=waba_service_north` — Payment, unavailable dependency state
51. `/templates/new?source=scratch&step=compose&state=media-processing`
52. `/templates/new?source=scratch&step=compose&state=autosave-failure`
53. `/templates/new?source=scratch&step=compose&state=unsupported-format`
54. `/templates/new?source=scratch&step=compose&modal=unsaved-exit` — Cancel confirmation

## 05 — Composer: Preview, Review, Submission (TPL-S06–S08)
55. `/templates/new?source=edit&templateId=tmpl_festive_launch&step=preview` — clean, no issues
56. `/templates/new?source=scratch&step=preview` — blocking errors (empty draft)
57. `/templates/new?source=edit&templateId=tmpl_festive_launch&step=review&approval=off` — Submit to Meta
58. `/templates/new?source=edit&templateId=tmpl_festive_launch&step=review&approval=required&role=manager` — Approve & Submit to Meta
59. `/templates/new?source=edit&templateId=tmpl_festive_launch&step=review&approval=required&role=agent` — Send for Approval
60. `/templates/new?source=edit&templateId=tmpl_festive_launch&step=review&modal=submission-outcome&result=success`
61. `/templates/new?source=edit&templateId=tmpl_festive_launch&step=review&modal=submission-outcome&result=failure`

## 06 — Ready-Made Library (TPL-S10/S11)
62. `/templates/library`
63. `/templates/library?category=marketing` / `sales` / `service` / `support` / `orders-payments`
64. `/templates/library?q=payment+reminder`
65. `/templates/library?drawer=preview&libraryId=lib_payment_reminder`

## 07 — Internal Approvals (TPL-S13/S14)
66. `/templates/approvals?view=awaiting-review`
67. `/templates/approvals?view=changes-requested`
68. `/templates/approvals?view=approved-internally`
69. `/templates/approvals?view=submitted-meta`
70. `/templates/approvals?drawer=review&templateId=tmpl_payment_reminder`
71. `/templates/approvals?role=agent` — permission-denied

## 08 — Shared Approved Template Picker
72. `/templates/picker?source=inbox&waba=waba_main`
73. `/templates/picker?source=campaigns&waba=waba_main`
74. `/templates/picker?source=journey`

## 09 — Deferred Phase 2/3 surfaces (not captured — entry points only)
- TPL-S16 AI Template Assistant — disabled "Coming soon" row in `?modal=create`
- TPL-S17 Similar Template Warning — not entered anywhere (no dead CTA)
- TPL-S18/S19 Version History/Comparison — Detail `?tab=history` shows a deferred note
- TPL-S20 Template Analytics — Detail `?tab=performance` shows a deferred note
- TPL-S21 Template Comparison — not entered
- TPL-S22 Bulk Import — not entered
- TPL-S23 Organisation Manager — not entered
