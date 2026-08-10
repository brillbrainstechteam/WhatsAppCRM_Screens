# Route and State Conventions

## Global placeholder routes
Create these placeholder routes early so cross-module links never become dead ends:
- `/dashboard`
- `/contacts`
- `/inbox`
- `/calling`
- `/templates`
- `/campaigns`
- `/automation`
- `/catalogue-orders`
- `/team-access`
- `/ai-assistance`
- `/reports`
- `/settings`
- `/billing`

A placeholder should show the module name plus received context; do not design the pending module.

## Cross-module context query keys
Use readable query parameters in the prototype when a richer navigation state object is not necessary:
- `contactId`
- `segmentId`
- `campaignId`
- `orderId`
- `automationId`
- `whatsappNumberId`
- `branchId`
- `teamId`
- `userId`
- `status`
- `dateRange`
- `source`
- `returnTo`

## Back behavior
When a user comes from a filtered list or another module, preserve the return route where practical via `returnTo` or router state.

## Screen capture rule
Each screen ID used for Figma capture must be reachable through a stable URL without relying on hidden internal state.
