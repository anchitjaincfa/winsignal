# Launch QA and Release Gates

A release is ready only when every applicable gate has an owner, evidence, and recorded outcome. “Known issue” is not a waiver for security, privacy, trust, data integrity, or a user-blocking defect.

## Release roles

| Role | Accountability |
| --- | --- |
| Release Lead | owns go/no-go, release notes, rollout, and rollback decision |
| Engineering Lead | owns build health, performance, reliability, and remediation |
| Editorial & Trust Lead | owns content quality, disclosures, freshness, and safety escalation |
| Privacy Steward | approves telemetry, vendors, consent, and user-data handling |
| Design/Accessibility Lead | owns interaction quality and accessibility verification |

One person may fill multiple roles in an early team, but a high-risk gate must be independently reviewed whenever practical.

## Hard launch blockers

The Release Lead must block release for any unresolved item below:

- Critical/high security vulnerability, exposed secret, unsafe dependency, or unreviewed production credential.
- Collection or disclosure of personal data without the approved purpose, consent, retention, or vendor review.
- Missing or misleading sponsorship/affiliate disclosure, unsupported material claim, or credible unresolved harmful-distribution report.
- Broken primary discovery, listing, comparison, report-correction, consent, or accessibility-critical flow.
- Data corruption, incorrect price/license/compatibility information in featured content, or inability to roll back.
- Failing required automated checks, unless a documented time-bound exception is approved by the accountable owner and does not cover a blocker above.

## Pre-release checklist

### Build and operations

- [ ] Protected branch is green; dependency, type, lint, test, and link/content checks pass.
- [ ] Production configuration is reviewed; secrets are set in the hosting provider and never committed.
- [ ] Error monitoring, uptime checks, rate limiting, backups/export where applicable, and incident contact path are active.
- [ ] Performance is checked on a representative low-end Windows-capable browser/network profile.
- [ ] Rollback target, migration plan, feature flags, and owner-on-call are documented.

### Product and accessibility

- [ ] Core flows work with keyboard only, visible focus, sensible headings/landmarks, sufficient contrast, and screen-reader labels.
- [ ] Mobile and desktop layouts are tested in current major browsers; empty, loading, error, and offline states are understandable.
- [ ] Search, filters, sorting, comparison, outbound links, save/share (if enabled), and correction reporting have clear feedback.
- [ ] No user-facing text is placeholder, misleading, or inaccessible through color alone.

### Trust, content, and legal

- [ ] Featured and newly edited listings complete [Data Review Checklist](DATA_REVIEW_CHECKLIST.md).
- [ ] Evidence dates and review dates are visible where promised; stale claims are removed, suppressed, or labelled.
- [ ] Commercial relationships are disclosed next to affected content and do not affect editorial rank.
- [ ] Terms, privacy notice, cookie/consent interface, correction route, and accessibility feedback route are reachable.
- [ ] Brand, screenshots, quotations, and third-party content have use rights or are removed.

### Privacy and security

- [ ] Telemetry payloads were inspected against [Privacy and Analytics Baseline](PRIVACY_AND_ANALYTICS.md); optional analytics is off without consent.
- [ ] Production logs, error reports, analytics, and URLs do not expose PII, secrets, free text, or sensitive query parameters.
- [ ] Authentication and authorization boundaries are tested if accounts/admin tools exist.
- [ ] Security headers, HTTPS, dependency scanning, and abuse protections are verified proportionately to the feature.

## Release decision record

For each production release, store the commit/deployment ID, date/time, scope, owners, test evidence, content review sample, telemetry changes, migrations, rollout percentage, rollback target, known non-blocking issues, and explicit go/no-go approver. Link incident tickets and post-release findings to this record.

## Rollout and monitoring

Launch behind a feature flag or staged traffic split when feasible. Monitor error rate, latency, broken outbound links, search zero-result rate, consent behavior, correction reports, and trust/safety reports during the first 24 hours. Recheck featured listings and commercial disclosures after deploy.

Trigger rollback or disable the affected feature when a hard blocker appears, error budget materially degrades, incorrect high-impact content is discovered, or privacy/safety behavior differs from approval. Communicate status internally immediately; publish user-facing status or correction notes when impact is material.

## Post-release gate

Within 2 business days, the Release Lead confirms stable metrics, resolves/assigns follow-ups, captures deviations, and closes the release record. Repeated gate failures require a root-cause review and an update to automation, checklist, or ownership—not just another manual reminder.
