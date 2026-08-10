# WhatsApp CRM — React Prototype

One React + TypeScript application covering every CRM module. Routes are
deterministic so approved screens can be captured into Figma later
(see `WhatsApp_CRM_Claude_Code_Handoff/07_FIGMA_CAPTURE_WORKFLOW.md`).

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run typecheck  # type-check only
```

## Structure

```
src/
  app/            session + scope context, root App
  design-system/  tokens and primitives (the only place styling is defined)
  components/     shared application chrome and page composites
  modules/        one folder per CRM module
  mock-data/      deterministic domain fixtures
  routes/         route table and navigation config
```

## Conventions

Scope and overlays live in the URL so any screen can be reopened exactly:

| Query key | Meaning |
|---|---|
| `role` | `owner` \| `manager` \| `agent` — acting role |
| `branchId` | branch scope (`scope=delhi` is accepted as shorthand) |
| `whatsappNumberId` | WhatsApp number scope |
| `state` | screen state variant, e.g. `no-results` |
| `drawer` / `modal` | open overlay |
| `returnTo` | route to return to on Back/Cancel |
| `contactId`, `segmentId`, `campaignId`, `orderId`, `automationId`, `teamId`, `userId`, `status`, `dateRange`, `source` | record context handed between modules |

Mock IDs are human-readable and stable (`contact_rahul_shah`, `wa_delhi_sales`,
`user_anita`). Never randomise screen-critical data — Figma captures must be
reproducible.

## Module status

Only the global shell is built. Every module route renders a placeholder that
states what the module owns and echoes the context it received. Modules are
implemented one batch at a time, starting with Contacts, then Dashboard.
