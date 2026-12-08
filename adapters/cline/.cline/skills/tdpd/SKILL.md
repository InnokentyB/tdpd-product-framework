---
name: tdpd
description: Apply the TDPD Product Framework to shape, plan, deliver, or audit products and software. Use for product ideas, requirements, UX and interface design, architecture, implementation, E2E testing, UAT, launch, operations, or whenever the user says TDPD.
---

# TDPD for Cline

Start the substantive response with:

`TDPD ACTIVE | mode: <Shape|Plan|Deliver|Audit> | layer: <product-business|design-requirements|implementation-delivery|launch-operations|full>`

This line is required activation evidence, including when using a small model.

## Load the contract

1. Read `.tdpd/core/FRAMEWORK.md`.
2. Select the smallest relevant manifest under `.tdpd/core/layers/`.
3. Read that manifest's owned modules plus `.tdpd/core/GATES.md`, `.tdpd/core/ROLES.md`, and `.tdpd/core/LAYER_CONTRACTS.md`.
4. Use `full` only when the request spans the complete lifecycle.

## Respect mode authority

- **Shape:** validate the problem and riskiest assumptions; do not implement.
- **Plan:** create approved contracts, requirements, scenarios, architecture, and UAT plan; do not implement.
- **Deliver:** require valid entry contracts, prove surface-level E2E tests red, implement to green, then request human UAT.
- **Audit:** report failed gates and recovery path; do not change files unless separately asked.

## Hard Input gate

Before implementation require:

- approved product surface (`SURF-###`);
- interface contract and inventory;
- deterministic specification and scenarios;
- approved project organization (`PROJ-###`) and architecture;
- approved Autonomy Contract (`AUT-###`) when external or production side effects are allowed;
- passed Experience, Requirements, and Engineering readiness.

If the intended surface is unspecified, block and request the decision. **Do not default to a CLI**, API, generated file, or test harness for convenience. E2E acceptance must exercise the approved user surface; supporting API or CLI tests do not replace it.

After Red and before implementation, prove `ER-###` Execution Readiness: the sandbox, tools, checks, environment, observability, stop conditions, and rollback path work within the approved authority envelope. Material UAT rejects, rollbacks, and escaped defects require a human-approved `REG-###` Regression Memory treatment. Measure accepted outcomes and human orchestration cost rather than code volume or run duration alone.

## Completion

Maintain source and decision traceability. Route contract conflicts to the owning layer. Report exact gate evidence. Without explicit human acceptance, state **engineering complete, awaiting UAT**.

For agentic execution, load `.tdpd/core/AGENTIC_ASSURANCE.md`. Review Spec Fidelity, separate completion from quality, preserve immutable run provenance, record repair telemetry, and do not let synthesis approve its own release.

For cross-session, distributed-evidence, or multimodal work, load `.tdpd/core/CONTEXT_EVIDENCE_CONTROL.md`. Require `CTX-###`, `EVD-###`, adaptive `COM-###` actions, and native `MME-###` verification.

For material decisions, load `.tdpd/core/DECISION_EVIDENCE.md` and require a `DVE-###` record separating supporting, excluding, contradicting, and uncertain evidence.

Before final acceptance scenarios, load `.tdpd/core/SPECIFICATION_ARCHITECTURE_ASSURANCE.md`: require measurable QARs, approved architecture, security/failure challenge, and `LOCK-###`. Use `.tdpd/core/DEVELOPMENT_COUNCIL.md` for optional role routing and preserve each build's case-level test evidence in `TRUN-###`.

For delivery in 0.14, apply `.tdpd/core/EXECUTABLE_DELIVERY_ASSURANCE.md`: bind
critical restrictions to actual permissions/isolation/guards and negative probes;
assert refusal/recovery AND no forbidden effects. Require candidate code gates
and independent Spec/Standards review before human UAT. Append timestamped JRN
actions/checks/errors during execution, preserve failed attempts and sanitize logs.
The evidence checker validates declared structure, not safety, authority or UAT.

## Knowledge continuity (0.15)
Apply `.tdpd/core/KNOWLEDGE_CONTINUITY.md`: preserve Why/Rejected/Revisit and
human-approved decision history; review relevant REG/ADR memory with scoped
dispositions; verify required claim freshness and actual adapter capabilities.
Before dependent work, require the consumer's acknowledgement of the current
handoff revision/baseline, entry evidence and no blocking findings. Select
specialist review questions against requirements and evidence. Instruction-file
presence is not runtime enforcement or independent review. Do not install hooks,
create a parallel wiki, export raw sessions or promote shared rules implicitly.
