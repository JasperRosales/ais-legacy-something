# Project Context

This AIS Integrated System is split into three connected backend services:

1. **Auth System** manages user registration, login, JWT cookie authentication, and protected user endpoints.
2. **Adapter Layer** is the bridge between modern services and the legacy student API (`ais-simulated-legacy`), translating the app's student payload into the legacy format.
3. **Student Portal** is the client-facing API for student profile operations and forwards requests to the Adapter Layer.

## High-level flow

For student profile operations:

`Student Portal -> Adapter Layer -> Legacy API`

For account/auth operations:

`Client -> Auth System`

## Why this structure

- The **Student Portal** stays simple and focused on portal-facing endpoints.
- The **Adapter Layer** isolates legacy data mapping and external API communication.
- The **Auth System** keeps authentication concerns separate and reusable.

This separation makes the system easier to maintain, test, and evolve as either portal or legacy requirements change.
