# Shared Components and Domain Model

## Shared domain entities
Keep mock types coherent across modules.

### Workspace / Tenant
- id
- name
- plan
- enabled modules
- branches/business units
- connected WhatsApp numbers

### WhatsApp Number
- id
- display number
- display name
- brand/branch/department mapping
- connection status
- quality/health
- permission scope

### User
- id
- name
- role
- team
- branch
- permitted WhatsApp numbers
- availability

### Contact
- id
- name
- company
- normalized mobile
- email
- city/location
- owner
- stage
- tags
- source
- consent
- sales tier

### Conversation
- id
- contactId
- whatsappNumberId
- assigneeId
- status
- unread count
- reply status
- response-window state

### Call Task
- id
- contactId
- assigneeId
- dueAt
- status/outcome
- priority

### Template
- id
- name
- category
- language
- approval status
- structure

### Segment
- id
- name
- type: dynamic | snapshot
- scope
- conditions
- count

### Campaign
- id
- name
- whatsappNumberId
- templateId
- audience/segment IDs
- status
- schedule
- performance summary

### Automation
- id
- name
- status
- trigger
- nodes/steps
- owner/scope

### Product / Order / Payment
Shared commerce entities referenced by Catalogue & Orders, Contacts, Inbox and Dashboard.

## Shared component ownership
Global components live outside module folders. Module folders may compose them and add thin module-specific variants.

### Application chrome
- AppShell
- GlobalSidebar
- WorkspaceIdentity
- TopBar
- Notifications affordance

### Page and data controls
- PageHeader
- ScopeBar
- SearchField
- FilterChipRow
- FilterPopover/Drawer
- DataTable
- SelectionToolbar
- Pagination

### Overlays
- Drawer
- WideDrawer
- Modal
- ConfirmDialog
- Popover
- Toast
- Banner

### Status primitives
- StatusBadge
- SeverityBadge
- PermissionRestricted
- LoadingSkeleton
- EmptyState
- ErrorState
- DisconnectedState
- PartialDataState

## Design-system non-duplication rule
A module may not create `ContactsButton`, `DashboardButton`, `InboxButton`, etc. when the difference is only styling. Create a semantic shared component and use variants/props.
