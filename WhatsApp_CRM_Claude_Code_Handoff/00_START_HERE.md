# WhatsApp CRM — Claude Code Handoff Pack

## Purpose
This repository pack is the control layer for building one high-fidelity React prototype of the multi-module WhatsApp CRM and later capturing approved screens into Figma.

## Current source status
- **Contacts** — READY: normalized screen architecture exists.
- **Dashboard** — READY: normalized screen architecture exists.
- **Onboarding, Inbox, Calling, Templates, Campaigns, Team & Access, Bots & Automation, Catalogue & Orders, AI Assistance** — SOURCE AVAILABLE, SCREEN ARCHITECTURE PENDING.

Do not implement a pending module from its raw source brief alone. A raw capability list is not a screen architecture.

## Recommended execution sequence
1. Put this entire folder at the root of the React prototype repository.
2. Keep `CLAUDE.md` at repository root so Claude Code reads the project guardrails.
3. Give Claude the prompt in `08_FIRST_PROMPT_TO_CLAUDE.md`.
4. Build the global shell/foundations once.
5. Build **Contacts module-wise**, batch-by-batch.
6. QA and freeze Contacts.
7. Build **Dashboard module-wise**, batch-by-batch.
8. Do not start another module until its screen architecture specification has been normalized.
9. After each approved batch, optionally capture the deterministic routes into Figma using Code to Canvas.

## Key principle
Claude should know the whole product architecture, but should receive detailed implementation instructions for **one module at a time**.
