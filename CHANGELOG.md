# Changelog

TDPD / Test-Driven Product Development is an original method by Innokenty Bodrov.
Detailed historical notes are in [RELEASE_NOTES.md](RELEASE_NOTES.md).

## 0.15.1 — 2026-12-29

- Extend the audit template with per-scenario false allow/deny, effective check
  mode and scope, and independently versioned policy/provider profiles.
- Record cancellation scope, child/background work, in-flight disposition,
  retry/reconnect/new-ID revival prevention and independently observed effects.
- Documentation/template patch; no runtime or state-schema behavior change.
- No fresh tests or scenario runs, per owner instruction. Static review only;
  historical 0.15.0 test results are not validation of this patch.
- Opt-in adoption; no project rollout, production changes or safety certification.

## 0.15.0 — 2026-12-08

### Added
- Knowledge Continuity within existing Context/Input/Green gates: decision
  Why/Rejected/Revisit with human approval and contextual rejection history.
- Consumer receipts tied to candidate revision/baseline, entry evidence,
  blocking findings, missing evidence and next permitted action.
- Source-versioned knowledge review, change triggers and scoped memory
  retrieval/dispositions; shared rules require explicit human approval.
- Project-specific adapter capability matrix separating observed behavior from
  instruction-only, unsupported and unverified capabilities.
- Proportionate professional-review questions using existing roles.
- Installed dependency-free read-only knowledge-evidence checker, synthetic
  example, negative contract cases and seven-adapter installation/audit checks.

### Compatibility and limits
- Additive templates and shared audit files; run-state schemaVersion 1 is unchanged.
- Opt-in project upgrades only. No hooks, services, wiki, raw-session export,
  client-runtime certification, automatic rule promotion or production changes.
- Structural checks do not prove source truth, complete retrieval, actual
  enforcement, reviewer identity, release acceptance or human UAT.
- See [migration/rollback](MIGRATION_0.15.md) and [validation](review/0.15/VALIDATION.md).

## 0.14.0 — 2026-11-15

Release tag: `v0.14.0`. Project upgrades are opt-in.

### Added
- Independent test coverage audit (`TCA`) for test design and exact-candidate evidence across unit, service integration and user-surface E2E.
- Promotion hypotheses (`PROM`) connecting jobs, market, search intent, channel alternatives, content, qualified action and activation across Opportunity, GTM and Outcome.

- Executable Delivery Assurance: critical restrictions map protected assets to
  permission/isolation/guard mechanisms and safe negative probes (`CTRL`).
- Spec-derived negative/abuse boundary coverage (`NEG`), checking refusal/recovery
  AND absence of forbidden writes, dispatch, debits or disclosure.
- Independent candidate Spec/Standards review (`CRV`), code gates, concrete findings
  and fix/retest/re-review before human UAT.
- Timestamped implementation journals (`JRN`), JSON Schema and synthetic examples:
  task/spec/base/actor/scope, actions, decisions, checks, failures and recovery.
- Dependency-free read-only delivery-evidence checker with installed-flow and
  negative regression tests; it verifies declared consistency, not authenticity.
- Bounded non-root Docker Compose jobs for Node and schema validation.

### Changed

- Gates, layer contracts, role cards, all tool adapters and assurance templates.
- Optional additive deliveryAssurance state; existing schemaVersion 1 remains
  readable. Installed CLI now has an explicit ESM package boundary.
- Installation audit output explicitly separates file/state checks from product
  GREEN, enforcement verification, release and UAT.

### Verification and limits

- 39/39 Node tests passed, no skipped tests; current candidate schema and ten-event
  journal passed; Codex/Cline skill validation passed.
- Independent scoped review cleared material findings; RED and failed schema
  attempts remain visible in [review evidence](review/VALIDATION.md).
- No native-client pilot, production certification, automatic capture integration
  or human UAT. Prompts/tests are not technical prevention or absolute safety.
- No live-skill changes, fleet installation or production workload activation.

See [migration/rollback and compatibility](MIGRATION_0.14.md).

## 0.13.0 — 2026-10-10

Added approved Specification Lock, measurable quality attributes, architecture
planning, security/failure challenge, development role profiles and per-build
scenario-level test evidence. See [detailed release notes](RELEASE_NOTES.md#0130).
