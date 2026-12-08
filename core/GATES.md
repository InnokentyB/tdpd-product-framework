# Delivery Gates

Gates are owned by independent layers:

- Product & Business: Context, Problem, Opportunity, Business.
- Design & Requirements: Input.
- Implementation & Delivery: Red, Green, Output/UAT.
- Launch & Operations: GTM, Launch, Outcome.

The full workflow composes them in that order. A standalone layer evaluates only its owned gates against its entry contract.

## Context gate

Require a source map, atomic context pack, review findings, decision log, current `CB-###` Context Baseline, and traceability matrix proportionate to the task. Every factual statement has a readable locator or is marked `NO SOURCE`; material contradictions and gaps are unresolved visibly or closed by an authorized `DL-###` decision. Every material decision has a current `DVE-###` separating supporting, excluding, contradicting, and uncertain evidence. Context readiness is Ready or Partially ready with no critical blocker for the next gate. No artifact required by the next gate may remain `STALE`.

For agentic or cross-session work, also require a role-bounded `CTX-###` Context Package and observable activation acknowledgement. File presence alone does not prove that an agent loaded the method, current decisions, or required sources.

## Problem gate

Require an actor, real job or pain, current workaround, desired outcome, and observable success signal. Record a proportionate `RH-###` Reliance & Harm preflight covering dependency, practical ability to exit, consequence severity and duration, reversibility, and support/recovery. Distinguish the expressed request from the underlying need. If value or the risk classification is unclear, run discovery or a cheap experiment before building.

## Opportunity gate

For a new product, material audience expansion, or acquisition route change, require a sourced `PROM-###` promotion hypothesis before committing the product investment. Record the user job, market, language, search intent where relevant, channel alternatives and a bounded experiment. See [Promotion and discovery](PROMOTION.md).

Require a source-grounded opportunity, alternatives map, ranked assumption register, proportionate experiments with predeclared pass/fail/inconclusive rules, preserved observations, and a human `OPP-DEC-###` decision. For `MATERIAL` or `HIGH` reliance/harm, require direct contextual evidence for load-bearing user assumptions, explicit edge/excluded-user coverage, immediate and delayed consequence analysis, and guardrail signals. Proceeding work has an investment boundary, residual uncertainty, and kill criteria. Stated interest alone does not establish behavioral demand.

## Business gate

Require explicit user, buyer, approver, and operator roles; a source-grounded value exchange; behavioral willingness-to-pay or budget evidence; pricing/billing integrity requirements; ranged unit economics including labor, support, and capacity; and a human `COM-DEC-###` with acquisition/delivery cost boundaries and kill criteria.

## Input gate

For critical constraints, require `CTRL-###` naming protected asset, preventive
mechanism and safe negative verification plan; policy prose alone is insufficient.

Require all three readiness checks:

- **Experience readiness:** an approved `SURF-###` product surface decision, interface contract and inventory, primary journeys, navigation, feedback states, accessibility/responsive expectations, and manual UAT criteria. For `MATERIAL` or `HIGH` reliance/harm, include applicable opt-out, consent/comprehension, cancellation, recovery, support, and escalation paths plus edge-user scenarios.
- **Requirements readiness:** a current Context Baseline, reconciled evidence, deterministic behavior and quality attributes, testable acceptance criteria, explicit non-goals, and traceability from every material rule to a source or authorized decision and acceptance scenario. A previous Green cannot satisfy this check after its baseline changes until impact is reviewed.
- **Specification Lock:** a current approved `LOCK-###` proves goal, functional, quality, architecture, risk, surface, and project readiness. Before approval, scenarios remain exploratory drafts and Red is forbidden.
- **Quality-attribute readiness:** every material `QAR-###` defines its operating/workload conditions, measurable budget, overload/failure/recovery behavior, and pre-release or production verification owner.
- **Evidence pooling readiness:** material role-local claims are published in `EVD-###`; relevant dissent, unheard roles, missing sources, and premature consensus are resolved or explicitly escalated.
- **Decision-evidence readiness:** material `DVE-###` records cover load-bearing selection criteria, retain opposing evidence, and have independent review proportionate to reliance, harm, and reversibility.
- **Multimodal readiness when applicable:** `MME-###` records preserve native artifacts, locators, transformation provenance, untrusted-content boundaries, and native-modality acceptance evidence.
- **Spec Fidelity:** `FID-###` reviews completeness, consistency, unambiguity, and verifiability. Scores are diagnostic; a critical gap blocks Input regardless of an average.
- **Engineering readiness:** approved `ARCH-###`, relevant `ADR-###`, `RISK-###`, architecture fitness functions, and `PROJ-###` project organization covering stack, module boundaries, commands, environments, security/data constraints, CI/deployment, observability, compatibility, failure/recovery, and rollback.
- **Autonomy readiness when applicable:** an approved `AUT-###` Autonomy Contract covering agent identity, allowed and forbidden actions, least-privilege and time-bounded access, blast radius, human approval boundaries, stop signals, rollback, and recovery ownership. Without it, agent execution is limited to an isolated environment with no external or production side effects.

An unspecified product surface blocks the gate. Do not silently choose a CLI, API, generated file, or test harness as the product interface. Acceptance scenarios and E2E tests must exercise the approved user surface; record unresolved ambiguity as a finding, not a silent choice.

## Red gate

Require an independent `TCA-###` test design verdict on the approved inventory and affected existing behavior. Apply the [test coverage audit](TEST_COVERAGE_AUDIT.md) and preserve the observed intended Red failure before implementation.

Apply `NEG-###`: derive negative/abuse cases from the locked spec and an independent
boundary model. Cover applicable malformed input, foreign rights, skipped stages,
stale approvals, replay/races, bypass and interruption/recovery. Assert correct
refusal/recovery AND absence of forbidden durable/dispatch/debit effects.

Require a current `LOCK-###` and executable user scenarios that fail for the intended missing behavior. Infrastructure, fixture, selector, credential, or environment failures do not count. Include applicable QAR, architecture-fitness, security, failure, recovery, and native-modality scenarios. Identify synthesis, oracle, verification, merge, and release authorities in `VER-###`; the actor that synthesizes or weakens an oracle cannot approve its own release from that evidence alone.

## Execution Readiness preflight (Red → implementation)

Exercise the applicable permission/isolation/guard mechanisms with bounded probes.
Start `JRN-###` before implementation, with capture/redaction policy and ownership.

Before an agent begins implementation, require an `ER-###` record proving that the approved sandbox, tool/API/CLI/MCP access, credentials policy, test fixtures, test/staging environment, observability, stop signals, retry/idempotency behavior, and rollback path work. Exercise a safe failure or recovery path where practical. This preflight does not add a top-level gate or prove product correctness; it controls whether autonomous implementation may start.

## Green gate

Require an independent `TCA-###` evidence verdict on the exact candidate. Verify applicable unit, service integration and user-surface E2E coverage, including real CRUD where supported. Missing or invalid required coverage blocks Green.

Require the exact candidate's formatter/lint/types, coding/module/security/
architecture checks and independent strict `CRV-###` review (Spec and Standards
verdicts). Material findings block readiness until fixed, retested and re-reviewed.
Reconcile negative assertions and contemporaneous `JRN-###` with TRUN; retain
failed attempts. A read-only evidence checker validates declared structure only.
See [EXECUTABLE_DELIVERY_ASSURANCE.md](EXECUTABLE_DELIVERY_ASSURANCE.md).

Require target e2e tests and proportionate broader checks to pass. Every build has a `TRUN-###` recording required suites and individual pass/fail/error/skip outcomes, diagnostics, environment, durations, linked scenarios/rules/QARs/risks, failure disposition, and retest lineage. Counts reconcile and no required test is hidden by summary. Separate completion, quality eligibility, verification, and acceptance. Clear authorization, verification-independence, architecture-fitness, security, data-integrity, migration, payment, destructive-operation, recovery, and rollback vetoes.

## Output gate

Require human UAT against the original problem in realistic use. Without this, report **engineering complete, awaiting UAT**. Every material rejection, accepted-with-follow-up gap, rollback, or escaped defect must link to a `REG-###` Regression Memory decision: add or update a scenario/test, adopt a human-approved versioned rule, or retain an explicitly owned manual check.

## GTM gate

For the applicable `PROM-###`, link plans and publishable claims to the job and evidence. Prove the observable path to a qualified action or first value and verify measurement before launch.

Require an explicit initial segment, positioning, offer, channel, observable sales/decision stages, contracting/billing readiness when applicable, onboarding to a defined activation event, support ownership, measurement from reach through activation, capacity boundaries, and pause/rollback/kill triggers.

## Launch gate

Require accepted UAT, validated decision-critical instrumentation, bounded audience/exposure, operational and support owners, monitoring, communications, applicable privacy/legal/billing/migration readiness, rollback triggers and path, and a scheduled outcome review. A responsible human can locate governing specifications, operate the system, diagnose representative failures, and execute rollback; green but opaque delivery is an operational risk.

## Outcome gate

Reconcile applicable promotion observations against the `PROM-###` thresholds. Record visibility, qualified interest, commitment and activation separately, with attribution limits and a decision.

Require production observations compared with a frozen measurement contract, visible data-quality and attribution limitations, guardrail and operational evidence, and a human `LIFE-DEC-###` decision to Iterate, Scale, Hold, Roll back, or Sunset. Return learning to the earliest affected gate.

## Traceability

Use stable IDs for non-trivial work:

`CB/CTX → S/MME → F/C/G/A/R/EVD/COM → DL/DVE → PROB/RH → OPP/ASM/EXP/OBS/PROM/OPP-DEC → BIZ/PRICE-EXP/COM-DEC → MEAS → SURF/UI → RULE/QAR → ARCH/ADR/RISK/FIT → PROJ/AUT/FID/LOCK → SCN → UNIT/INT/E2E/MANUAL/TCA → ER → WORK/HANDOFF/RUN/TRUN/VER → UAT/REG → GTM → LAUNCH → OUT-OBS/OUT-REV → LIFE-DEC`

Every material rule maps to a scenario or explicit manual check. Every test maps to user value or a necessary safety constraint.

Delivery adds `requirement → decision → action(JRN) → change/revision → check → result`;
link CTRL/NEG/CRV, current findings and handoff/UAT state. No link alone proves
artifact authenticity, absence of a bypass or completeness of capture.

## Knowledge continuity profile — 0.15

Apply [KNOWLEDGE_CONTINUITY.md](KNOWLEDGE_CONTINUITY.md) proportionately within
existing gates. Context requires a scoped memory review, current required claims
and CTX activation. Input requires material Why/Rejected/Revisit decisions with
human approval and observed required adapter capabilities. Dependent delegated
work requires the consumer's current revision/baseline receipt with no blocking
findings or missing required evidence. Green rechecks affected knowledge against
the candidate. Optional structural checks never authenticate evidence or pass UAT.
