# Legaluddy prototype

Client-facing static-data prototype for Legaluddy's initial Lucknow launch.

## Included in this milestone

- Responsive web experience for desktop, tablet and mobile browsers
- Structured mock lawyer and legal-service data
- Lawyer search and specialization filtering
- Manual-enquiry and instant-booking demonstrations
- Consultation confirmation states
- Saathi AI-assistant conversation prototype
- India/UP/Lucknow-focused content and court context
- Five-step lawyer onboarding and verification handoff
- Lawyer enquiries, schedule, case matters and finance workspace
- Admin lawyer-verification, operations and payout console

## Prototype routes

- `/` — Client discovery and booking experience
- `/lawyer/onboarding` — Lawyer profile setup
- `/lawyer/dashboard` — Lawyer operations workspace
- `/admin/dashboard` — Legaluddy administration and finance

The mock objects intentionally use stable IDs and API-shaped fields so a future
Laravel API can replace the local data source without redesigning the screens.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Verify

```powershell
npm.cmd run check
```

## Current boundary

This milestone does not transmit or persist data. OTP, real payments, document
uploads, lawyer verification, live AI responses, the Laravel API, MySQL, and the
React Native applications come after the client approves the demonstrated
workflow and visual direction.

## Next milestone

1. Capture client feedback on the user vertical slice.
2. Add the lawyer onboarding/dashboard prototype.
3. Add the internal verification and payout dashboard.
4. Freeze the shared API contract.
5. Scaffold React Native Community CLI applications against the same contract.
