# Onboarding — Code-First Adapter

## 1. Route philosophy

First-time setup uses one stable route with deterministic query state.

### Setup Home
`/setup`

Examples:
- `/setup?state=first-use`
- `/setup?state=resume`
- `/setup?state=blocked`
- `/setup?number=wa_001`

### Guided Setup
`/setup/connect`

Use:
- `stage`
- `step`
- `strategy`
- `state`
- `numberId`

Examples:

#### Stage 1
- `/setup/connect?stage=number&step=basics`
- `?stage=number&step=organisation`
- `?stage=number&step=readiness`
- `?stage=number&step=readiness&state=business-app`
- `?stage=number&step=readiness&state=existing-provider`

#### Stage 2
- `?stage=strategy`
- `?stage=strategy&drawer=compare`
- `?stage=strategy&strategy=coexistence&step=acknowledge`
- `?stage=strategy&strategy=migrate-business-app`
- `?stage=strategy&strategy=migrate-provider`
- `?stage=strategy&strategy=new-number`
- `?stage=strategy&state=coexistence-unavailable`

#### Stage 3
- `?stage=meta&step=preflight`
- `?stage=meta&step=external`
- `?stage=meta&step=return&state=completed`
- `?stage=meta&step=return&state=cancelled`
- `?stage=meta&step=return&state=permission-missing`
- `?stage=meta&step=review`
- `?stage=meta&step=verification&state=required`
- `?stage=meta&step=verification&state=complete`
- `?stage=meta&step=progress`
- `?stage=meta&step=progress&state=partial`
- `?stage=meta&step=progress&drawer=issue&issue=webhook`

#### Stage 4
- `?stage=activate&step=plan`
- `?stage=activate&step=payment&state=pending`
- `?stage=activate&step=payment&state=success`
- `?stage=activate&step=payment&state=failed`
- `?stage=activate&step=funding&payer=provider_wallet`
- `?stage=activate&step=funding&payer=direct_meta`
- `?stage=activate&step=team`

#### Stage 5
- `/setup/ready`
- `/setup/ready?state=inbox-ready-outbound-needs-setup`
- `/setup/ready?state=connection-attention`
- `/setup/ready?card=history`
- `/setup/ready?card=rollout`

### Ongoing Number Registry
`/settings/whatsapp`

- `?view=numbers`
- `?state=no-numbers`
- `?state=plan-limit`
- `?state=meta-capacity-limit`

### Number Detail
`/settings/whatsapp/numbers/:numberId`

Tabs:
- `?tab=overview`
- `?tab=connection`
- `?tab=mapping`
- `?tab=history`
- `?tab=usage`
- `?tab=activity`

Disconnect:
- `?modal=number-action`
- `?modal=number-action&intent=fix`
- `?modal=number-action&intent=pause`
- `?modal=number-action&intent=stop-crm`
- `?modal=number-action&intent=deregister`
- `?modal=number-action&intent=move`

### Add Number
`/settings/whatsapp/add-number`

Reuse setup component:
- `?stage=number`
- `?stage=strategy`
- `?stage=meta`
- `?stage=activate`
- `?stage=ready`

### Historical Data
`/settings/history`

- `?numberId=wa_001`
- `?wizard=import&step=upload`
- `?wizard=import&step=validate`
- `?wizard=import&step=map`
- `?wizard=import&step=review`
- `?wizard=import&step=result`
- `?wizard=import&step=result&state=partial`
- `?drawer=manual-summary`

### Billing handoffs
Use existing Billing route if repo has one.
Otherwise deterministic placeholders:
- `/billing`
- `/billing?tab=plan`
- `/billing?tab=messaging-balance`
- `/billing?tab=usage`

### Provider Admin
Use separate shell/route family:
- `/provider`
- `/provider?tab=platform`
- `/provider?tab=clients`
- `/provider/clients/:tenantId?tab=connection`
- `/provider/clients/:tenantId?tab=billing`

## 2. Suggested components

- SetupHome
- SetupProgress
- GuidedSetupShell
- BusinessNumberStep
- OrganisationStep
- NumberReadinessStep
- ConnectionStrategyStep
- ConnectionCompareDrawer
- StrategyAcknowledgement
- MetaPreflight
- MetaExternalStep
- MetaReturnState
- AssetReviewStep
- VerificationStatus
- ConnectionProgress
- SetupIssueDrawer
- PlanActivationStep
- PaymentState
- MessagingFundingStep
- TeamAssignmentStep
- ReadinessSummary
- NumberRegistry
- NumberDetail
- AddNumberFlow
- NumberActionIntentModal
- HistoricalDataCentre
- ProviderAdminShell

Follow repo conventions rather than forcing exact names.

## 3. Domain

```ts
type ConnectionStrategy =
  | 'coexistence'
  | 'migrate_business_app'
  | 'migrate_provider'
  | 'new_number';

type PayerMode =
  | 'provider_wallet'
  | 'direct_meta'
  | 'needs_attention';

type ReadinessState =
  | 'ready'
  | 'needs_attention'
  | 'optional'
  | 'not_applicable';
```

## 4. Readiness resolver

One helper resolves:
- Connection
- Inbox
- Outbound
- Billing
- History

Do not scatter readiness logic across screens.

## 5. Capacity resolver

Inputs:
- connected count
- plan included numbers
- add-on entitlement
- current Meta capacity

Output:
- canAdd
- commercial blocker
- Meta blocker
- user-facing explanation

## 6. Payment / wallet fixtures

Use deterministic:
- pending
- webhook-confirmed success
- failed
- duplicate webhook ignored
- low balance
- no balance
- promo balance

Do not call real gateway.

## 7. Cross-module context

Preserve:
- tenantId
- numberId
- teamId
- branchId/businessUnitId
- wabaId only where technical role may need it
- source
- returnTo

Destinations:
- Inbox
- Dashboard
- Team & Access
- Templates
- Campaigns
- Billing
- Reports
