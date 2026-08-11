# AI Agents Module — Simplification Decisions

This file records what was intentionally simplified after reviewing the uploaded AI Agents v2 requirement.

## 1. Reduced the module to four primary screens

First prototype:
- Agents Library
- Agent Setup / Detail
- Test Lab
- Usage & Cost

Knowledge, Safety, Handover, Versions and Audit are tabs/steps/panels.

Reason:
These are configuration dimensions of one agent, not separate products.

## 2. Build the safety foundation before Phase-2 intelligence

The source deliberately labels Safety, Handover, Testing, Knowledge and Usage/Cost as mandatory before customer-facing launch.

Decision:
The skill makes those the first-build completion criteria.

Conversation/Sales/Support intelligence remains Phase 2.

Reason:
A polished reply generator without safety/test/handover control would violate the source's own priority structure.

## 3. No low-level AI model controls

Removed from SME UI:
- model picker
- temperature
- token limit
- embeddings
- chunk size
- retrieval score
- vector database settings
- tool schemas

Reason:
None are required by the source's named SME problems and they would make the module look technical.

## 4. Confidence threshold simplified to autonomy presets

Source requires confidence thresholds.

V1 UI:
- Conservative
- Balanced
- More Autonomous

Reason:
A numeric confidence slider creates false precision unless the production agent has a calibrated confidence model.

The underlying prototype may map presets to deterministic thresholds internally.

## 5. Safety + Handover combined into one setup step

Reason:
These are two halves of the same question:
"What should the AI do when it should not continue?"

This reduces navigation and makes the safety escape path visible during setup.

## 6. Knowledge Base is a tab/step, not a standalone knowledge-management app

Keep:
- FAQ/manual
- document/PDF
- spreadsheet
- approved website page
- add/replace/remove/source scope

Do not build production ingestion, embeddings or retrieval tuning.

## 7. Testing remains a dedicated primary surface

Unlike Knowledge/Safety, Test Lab stays a main destination because it is mandatory, repeatable and operationally distinct.

Keep:
- standard tests
- simulator
- expected behavior
- source references
- pass/fail
- feedback
- correction review

## 8. Feedback does not automatically retrain

Source says approved corrections feed back into future responses.

Prototype:
approved correction creates a knowledge/instruction change candidate.

Do not silently retrain/modify the active agent.

Reason:
Safer and auditable.

## 9. Versioning stays lightweight

Keep:
- Draft
- Active version
- history
- rollback

Do not build:
- code diff
- merge/conflicts
- branching model

Rollback requires re-test before reactivation.

## 10. Usage & Cost is simple and mandatory

Keep:
- usage by agent
- estimated cost
- threshold alert

Defer:
- per-user limits
- per-team budgets
- allocation rules

Reason:
Source explicitly makes basic visibility mandatory and granular controls Phase 3.

## 11. Do not build Phase-2 runtime features now

Deferred first-build runtime:
- summaries
- reply suggestions
- language adaptation
- intent/urgency/sentiment
- lead scoring
- product recommendations
- objection suggestions
- quotation drafting
- follow-ups
- support runtime
- call prep/summary
- template drafting
- flow generation/review

They can appear as capability previews/use-case templates only.

## 12. Support Agent stays Phase 2

Although the source moved Support Agent up from Phase 3 to Phase 2, it is still not Mandatory.

Reason:
The trust/control infrastructure should exist before full customer-facing runtime.

## 13. Flow Generation does not become part of Automation's canvas configuration

AI Agents may later generate a draft flow.

Automation remains the destination that owns/edit/publishes that flow.

Reason:
Keeps module ownership clean.

## 14. Automation only gets an Agent Picker

The single bridge:
`Hand off to AI Agent → choose active agent`

No instructions/knowledge/safety config in Automation.

## 15. Brand Voice remains folded into instructions

No separate Brand Voice page/group.

Tone/style/languages live with agent instructions, exactly as source recommends.

## 16. Data extraction is suggestion-first

Future:
AI suggests field updates → human reviews → Contacts saves.

Never silent auto-write.

## 17. Excluded scope remains excluded

Do not reintroduce:
- AI Campaign Intelligence
- natural-language BI
- trigger suggestions
- call coaching as separate product
- standalone call transcription
- standalone Brand Voice
- Automation failure/drop-off analytics

## 18. No separate manager-intelligence dashboard in V1

Daily summaries, workload risk, opportunities, coaching and quality review remain Phase 3.

Reason:
They solve manager intelligence, not the mandatory agent-trust problem.
