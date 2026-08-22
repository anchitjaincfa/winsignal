# Privacy and Analytics Baseline

| Field | Value |
| --- | --- |
| Version | 1.0 |
| Effective date | 2026-08-21 |
| Policy owner | Privacy Steward |
| Review cadence | Every 90 days and before adding a vendor, identifier, advertising feature, or account flow |
| Next scheduled review | 2026-11-19 |

## Product baseline

WinSignal is a discovery product, not a surveillance product. The default experience must work without an account and without optional analytics. We collect the minimum information needed to operate, secure, and improve the service; we do not sell personal data or use it for cross-site behavioral advertising.

This document is the product and engineering baseline. Before public launch, counsel must turn it into the user-facing privacy notice applicable to the launch jurisdictions and processors.

## Data classes and permitted use

| Class | Examples | Allowed purpose | Default retention |
| --- | --- | --- | --- |
| Essential service data | security logs, abuse signals, consent choice, coarse operational metrics | delivery, fraud prevention, incident response, reliability | 30 days unless an active incident requires longer |
| Optional product analytics | page category, filter use, result engagement, anonymous experiment variant | improve discovery and usability | 90 days in raw form; aggregated afterwards |
| User-submitted feedback | correction report, support message, optional contact detail | respond, investigate, maintain quality | 24 months after resolution |
| Account data, if introduced | email, authentication identifier, saved lists | provide the opted-in account feature | while account is active, then delete or de-identify within 30 days unless law requires retention |

Do not collect passwords, payment-card data, precise location, contact lists, clipboard contents, installed application inventories, device serial numbers, or Windows system diagnostics unless a separately approved feature makes that collection necessary and obtains explicit, informed consent.

## Consent and choices

Essential processing may run only when necessary for the service, security, or a valid legal obligation. Optional analytics, experiments that identify or track a person, marketing communications, and non-essential cookies/SDKs are off until the person makes an affirmative choice where consent is required.

The consent control must be easy to find, explain each purpose in plain language, allow reject-all as easily as accept-all, and remember the choice without creating a new marketing identifier. Users can withdraw consent at any time; withdrawal stops future optional collection and does not affect essential service operation. Honor legally applicable universal opt-out signals and regional requirements before launch.

## Analytics implementation rules

- Prefer first-party, privacy-preserving measurement with event allowlists and aggregate reporting.
- Do not send search text, full URLs containing parameters, email addresses, user-generated free text, IP addresses, or persistent advertising identifiers to analytics.
- Truncate or anonymize network identifiers at collection where feasible; never use them to build profiles.
- Use short-lived, pseudonymous session identifiers only when needed for a consented product function; rotate them regularly.
- No analytics event may contain more information than its documented schema permits. The Privacy Steward approves each new event, property, destination, and retention period before release.
- Disable optional analytics in development and review environments unless explicit test consent is enabled.

## Third parties and transfers

Every processor, analytics destination, error-reporting service, CDN, and embedded widget requires a vendor record covering purpose, data fields, region/transfer, retention, contract status, and deletion process. Do not add pixels, session replay, ad networks, or an AI API that retains prompts without a written privacy review.

Vendor access is least-privilege, time-bound where possible, and reviewed at least annually. A vendor change is a release gate, not a routine configuration change.

## Security, access, and deletion

Encrypt data in transit and at rest where supported; restrict production data to authorized roles; log administrative access; and use separate production and test data. Never place user feedback or identifiers in source control, screenshots, public issues, demo fixtures, or analytics dashboards without access controls.

Requests for access, deletion, correction, or export are handled by the Privacy Steward through the support channel shown in the product. Verify the requester proportionately, acknowledge within 5 business days, and complete or explain the outcome within 30 days unless a stricter law applies. Deletion requests cover active systems and are propagated to processors according to their contractual process.

## Incident response and changes

A suspected privacy incident is escalated immediately to the Privacy Steward and security owner. Preserve evidence, limit access, assess scope, and notify affected people/regulators when required. Do not wait for a scheduled review.

Material changes to purposes, recipients, identifiers, retention, or rights require an updated version/date, documented privacy review, user notice where required, and renewed consent when the change needs it. Historical versions of the public notice remain accessible.
