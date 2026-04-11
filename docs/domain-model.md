# Domain Model Mapping

This document maps the Unity "Handled It" product specification to domain objects in the codebase.

## Core Entities
- `CustomerProfile`
  - Tracks onboarding completion and Exchange opt-in.
- `Situation`
  - Represents active or resolved interventions (home/car incidents).
- `ActivityItem`
  - Recent timeline of "handled" actions.
- `WellbeingCredit`
  - Session allocations and balance display rules.
- `NotificationEvent`
  - Typed events for Action Taken, Heads Up, Wellbeing Nudge, Exchange Insight, and Admin.
- `CommunicationPreferences`
  - Channel toggles, nudge opt-in, and do-not-disturb windows.
- `PolicySummary`
  - Plain-English policy coverage cards.
- `DataControl`
  - Immediate privacy controls (download, delete, pause sharing, leave Exchange).

## Rule Engine Coverage
`src/lib/domain/rules.ts` includes:
- Notification monthly cap checks.
- Four-hour spacing enforcement helper.
- Wellbeing nudge category rotation.
- Nudge suppression for sensitive states.
- Exchange tab visibility gate.
- Assertion helper for the critical "Pricing decisions - Never" statement.

## Repository Boundaries
- Contract: `src/lib/data/repositories/types.ts`
- Mock implementation: `src/lib/data/repositories/mockRepository.ts`
- API placeholder: `src/lib/data/api/clientRepository.ts`
- Selector: `src/lib/data/repositories/index.ts`

This allows frontend flows to remain stable when switching from mock to API-backed data.
