# Global React Prototype Rules

## Stack
Use the existing project stack if already established. If starting fresh, use:
- React
- TypeScript
- Vite
- React Router
- a lightweight icon library
- CSS variables / design tokens and reusable component styles

Do not introduce a heavy UI framework unless already chosen by the project.

## Prototype objective
The prototype should be sufficiently interactive to:
- review navigation and hierarchy;
- inspect drawers/modals/wizards;
- switch representative filters and role states;
- demonstrate cross-module transitions;
- capture deterministic screens into Figma;
- serve as a reference for later production frontend implementation.

## Data
Use stable mock entities with human-readable IDs. Example IDs:
- `contact_rahul_shah`
- `segment_high_value_delhi`
- `campaign_festive_launch`
- `wa_delhi_sales`
- `user_anita`

Do not randomize screen-critical data on refresh, because Figma captures must remain deterministic.

## Query-state convention
Prefer query parameters for reproducible overlays and variants:
- `?drawer=add-contact`
- `?modal=export`
- `?state=no-results`
- `?role=agent`
- `?scope=delhi`

## Visual QA per batch
Before declaring a batch complete:
1. run type-check/build;
2. visit every new deterministic route;
3. inspect 1440px rendering;
4. verify no clipping/overflow;
5. verify reused components remain consistent;
6. verify primary navigation and Back/Close/Cancel behavior.
