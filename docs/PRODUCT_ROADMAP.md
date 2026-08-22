# Product Roadmap

| Field | Value |
| --- | --- |
| Version | 1.0 |
| Updated | 2026-08-21 |
| Product owner | Product Lead |
| Planning horizon | 12 months; priorities may change with evidence, trust risks, and user research |

## Product thesis

WinSignal is the trust-first place to discover Windows utilities: people should be able to understand what a tool does, whether it fits their setup, what it costs, what evidence supports the claim, and what trade-offs to expect—quickly and without marketing pressure.

## Principles and non-negotiables

- Evidence, currency, and disclosure are product features, not back-office tasks.
- A useful small catalog is better than a large unverified catalog.
- Ranking and recommendations remain commercially independent.
- Privacy-preserving defaults and accessible interaction apply to every phase.
- Automation can accelerate research but cannot publish unreviewed material claims.

## Success measures

Measure a mix of usefulness and trust: successful discovery rate, search reformulation/zero-result rate, outbound-click satisfaction, return discovery rate, correction volume and resolution SLA, percentage of claims with current evidence, stale-content rate, accessibility defect rate, optional-analytics opt-in rate, and time-to-publish a fully reviewed listing. Do not optimize click-through rate at the expense of disclosure, accuracy, or user choice.

## Phase 0 — Foundations (weeks 0–2)

**Goal:** establish a credible, shippable trust baseline.

- Responsive directory shell with navigation, category taxonomy, search, filter/sort primitives, and clear empty/error states.
- Canonical listing schema: publisher, official URL, price/license, compatibility, review date, evidence, risks, disclosures, tags, alternatives, and status.
- Editorial review queue and audit trail aligned with the policy and checklist.
- Consent-aware analytics foundation, error handling, security configuration, accessibility baseline, CI, preview deployments, and release gate records.
- Seed catalog of carefully reviewed utilities across common jobs: productivity, system tools, files, media, security/privacy, developer tools, and accessibility.

**Exit:** core discovery and listing paths are accessible, a representative catalog is fully reviewed, and all hard launch gates pass.

## Phase 1 — Trust-first discovery MVP (weeks 3–6)

**Goal:** make comparison and decision-making faster than generic search.

- Fast full-text search with categories, task, price, license, compatibility, maintenance, offline/account, and privacy-related filters.
- Listing cards with source links, evidence/review dates, limitations, official download handoff, and relationship disclosure.
- Side-by-side comparison for two to four tools with normalized dimensions and “unknown/not verified” states.
- Editorial collections such as “best for a specific job,” always showing criteria, alternatives, and methodology.
- Correction report flow, publisher update route, broken-link report, and transparent entry-change history.
- Saved/shareable lists stored locally first; accounts remain optional and gated by privacy review.

**Exit:** users can find, evaluate, compare, and report an issue without an account; content freshness and correction SLAs are observable.

## Phase 2 — Depth, personalization, and community signals (months 2–4)

**Goal:** improve relevance without creating a tracking business.

- Intent-guided discovery (“I need to…”) and plain-language feature explanations.
- Preference controls stored locally or with explicit account consent: Windows version, budget, open-source preference, offline-first, portable apps, accessibility needs, and privacy posture.
- Compatibility matrix, version/release monitoring, changelog summaries with source dates, and stale-content alerts for reviewers.
- Curated alternatives, migration notes, import/export compatibility, and benchmark/test notes where reproducible.
- Structured community feedback with moderation, abuse controls, and a clear distinction between reports and verified facts.
- Publisher claim/update portal with evidence submission, conflict disclosure, and no ability to alter editorial ranking.

**Exit:** relevance improves from explicit preferences, material changes are detected quickly, and user/publisher input is moderated and attributable.

## Phase 3 — Research platform and integrations (months 4–8)

**Goal:** scale quality without weakening editorial judgment.

- Research workspace for source capture, claim extraction, review assignment, freshness queue, and correction tracking.
- Assisted summarization with source citations, confidence flags, human approval, and prohibited-claim guardrails.
- Public methodology pages, comparison criteria, changelog/history, and aggregate transparency metrics.
- Optional browser extension or Windows companion only after a separate security/privacy review; never collect installed-app data by default.
- Shareable workspaces, team recommendations, and export formats only with permission-aware account controls.
- API or data export for approved public metadata, rate limits, attribution, and abuse protection.

**Exit:** reviewers can maintain more high-quality listings per week, and all automation remains traceable to source evidence and human approval.

## Phase 4 — Ecosystem and sustainable operations (months 8–12)

**Goal:** become durable infrastructure for trustworthy software discovery.

- Multilingual content with localized evidence and disclosure review—not machine translation alone.
- Accessibility and specialized-use-case collections informed by expert review.
- Independent methodology audits, partner disclosures, public correction statistics, and periodic trust report.
- Clearly separated, tightly labelled sustainable revenue options such as compliant affiliate links or sponsorships, subject to editorial firewalls.
- Regional privacy controls, data portability/deletion tooling, reliability objectives, and an incident/status communication program.

**Exit:** revenue and growth do not alter organic editorial outcomes; governance, privacy, and operational metrics demonstrate sustained trust.

## Deliberately deferred

Do not ship behavioral ad targeting, opaque “AI scores,” unmoderated reviews, pay-to-rank listings, downloadable executables, invasive device scanning, or account-required core discovery. Revisit only through a documented product, privacy, and trust review.

## Prioritization rule

Prioritize work that reduces decision uncertainty for users or increases evidence quality, accessibility, privacy, and operational reliability. A feature must state its user outcome, trust impact, data impact, accessibility acceptance criteria, maintenance owner, and rollback plan before implementation begins.
