# AI Agents Module — Source Coverage Audit

Record PASS / FAIL / DEFERRED.

## A. Primary surfaces
- [ ] AIA-S01 Agents Library
- [ ] AIA-S02 Agent Setup / Detail
- [ ] AIA-S03 Test Lab
- [ ] AIA-S04 Usage & Cost

## B. Mandatory safety foundation
- [ ] answer autonomy
- [ ] sensitive-action approval
- [ ] restricted topics
- [ ] data access
- [ ] sensitive-data masking state
- [ ] safe failure
- [ ] human handover
- [ ] handover summary
- [ ] required integration unavailable → safe stop
- [ ] policy/conflict warning state

## C. Testing
- [ ] sample conversations
- [ ] standard test cases
- [ ] expected behavior
- [ ] source references
- [ ] action history
- [ ] handover visibility
- [ ] approval visibility
- [ ] pass/fail
- [ ] Helpful
- [ ] Incorrect
- [ ] Incomplete
- [ ] correction proposal
- [ ] approved correction review
- [ ] Tested state
- [ ] Changed since test

## D. Knowledge
- [ ] FAQ/manual
- [ ] document/PDF
- [ ] spreadsheet
- [ ] approved website
- [ ] processing
- [ ] ready
- [ ] failed
- [ ] outdated
- [ ] source access scope
- [ ] preview
- [ ] replace
- [ ] remove

## E. Agent setup
- [ ] separate agents by use case
- [ ] role
- [ ] objective
- [ ] responsibilities
- [ ] instructions/rules
- [ ] tone/style
- [ ] languages
- [ ] activate
- [ ] pause
- [ ] deactivate

## F. Version/audit
- [ ] Draft version
- [ ] Active version
- [ ] history
- [ ] rollback
- [ ] re-test after rollback
- [ ] created/edited/tested/activated
- [ ] generated reply/action/source audit
- [ ] human approval
- [ ] human correction

## G. Usage/cost
- [ ] usage by agent
- [ ] period
- [ ] estimated cost
- [ ] alert threshold
- [ ] threshold warning
- [ ] no fake authoritative billing claim
- [ ] granular team/user limits deferred

## H. Activation gating
- [ ] purpose complete
- [ ] knowledge ready
- [ ] safety configured
- [ ] data access reviewed
- [ ] handover configured
- [ ] required tests passed
- [ ] blocking issue links to exact setup section
- [ ] cannot activate with critical blocker

## I. Automation connection
- [ ] shared Agent Picker
- [ ] only eligible/active agents
- [ ] return agentId
- [ ] preserve flowId/nodeId
- [ ] no agent configuration in Automation

## J. Phase 2 deferrals
- [ ] conversation summary — DEFERRED
- [ ] reply suggestions — DEFERRED
- [ ] intent/urgency/sentiment — DEFERRED
- [ ] extracted CRM suggestions — DEFERRED
- [ ] next action — DEFERRED
- [ ] lead qualification/scoring — DEFERRED
- [ ] product recommendation — DEFERRED
- [ ] objection response — DEFERRED
- [ ] quotation drafting — DEFERRED
- [ ] personalised follow-up — DEFERRED
- [ ] support runtime — DEFERRED
- [ ] calling prep/summary — DEFERRED
- [ ] content drafting — DEFERRED
- [ ] flow generation/review — DEFERRED

## K. Phase 3 deferrals
- [ ] daily summary — DEFERRED
- [ ] risk/workload intelligence — DEFERRED
- [ ] opportunity detection — DEFERRED
- [ ] quality/coaching — DEFERRED
- [ ] flow recommendation — DEFERRED
- [ ] granular budgets — DEFERRED

## L. Explicit exclusions
- [ ] no AI Campaign Intelligence
- [ ] no natural-language BI
- [ ] no trigger suggestions
- [ ] no separate call coaching
- [ ] no standalone transcription
- [ ] no standalone Brand Voice
- [ ] no duplicate Automation analytics

## M. Simplification integrity
- [ ] four primary surfaces only
- [ ] Knowledge/Safety/Handover/Versions/Audit are tabs/panels
- [ ] no low-level model controls
- [ ] autonomy preset instead of fake precision slider
- [ ] no automatic retraining from feedback
- [ ] no silent CRM auto-write
- [ ] no unnecessary manager dashboard

## N. Technical
- [ ] typecheck
- [ ] build
- [ ] lint or documented unavailable
- [ ] representative visual verification
- [ ] no shared regressions
- [ ] Figma capture manifest

Final:
- [ ] PASS
