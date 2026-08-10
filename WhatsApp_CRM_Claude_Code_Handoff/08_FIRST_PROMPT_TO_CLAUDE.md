# First Prompt to Paste into Claude Code

Read `CLAUDE.md` and files `00_START_HERE.md` through `07_FIGMA_CAPTURE_WORKFLOW.md` before modifying the project.

We are building ONE React + TypeScript WhatsApp CRM prototype. The purpose is to generate high-fidelity, deterministic interactive routes quickly and later capture approved routes into Figma. Do not build screens directly in Figma as the primary workflow.

For this first step only:
1. Inspect the existing repository and report the current stack, routing, styling approach and reusable components.
2. Create or normalise the global CRM application shell and placeholder routes listed in `05_ROUTE_AND_STATE_CONVENTIONS.md`.
3. Establish the shared design tokens/components required by `04_SHARED_COMPONENTS_AND_DOMAIN_MODEL.md` without overbuilding components that are not yet needed.
4. Use deterministic mock workspace/user/WhatsApp-number/contact data.
5. Do NOT implement Contacts or Dashboard product screens yet.
6. Run the project build/type-check and fix errors.
7. Return a concise implementation report: files created/changed, routes available, component inventory, and any true blocker.

Do not ask me for module details yet. After this global foundation is complete, I will give you the Contacts Batch 0 prompt.
