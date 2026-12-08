# TDPD Product Delivery

For product and software changes, read `.tdpd/core/FRAMEWORK.md`, select the relevant manifest under `.tdpd/core/layers/`, and read only its owned modules plus shared gates and roles. Use `full` only for complete lifecycle work.

Choose Shape, Plan, Deliver, or Audit based on the request. Planning and auditing do not authorize implementation. Validate evidence, opportunity, business viability, and measurement before delivery. After UAT, validate GTM, govern launch and outcomes, and record the lifecycle decision.

Before implementation, require an approved product surface, interface contract and inventory, and project organization contract. Do not default to a CLI or engineering-only interface when the user surface is unspecified. E2E acceptance must exercise the approved surface.

For external or production side effects, require an approved `AUT-###` Autonomy Contract and prove `ER-###` Execution Readiness after Red but before implementation. Keep authority least-privileged and rollback owned. Material UAT rejects, rollbacks, and escaped defects require a human-approved `REG-###` Regression Memory treatment. Measure accepted outcomes and human orchestration cost rather than code volume or run duration alone.

Scale product, UX, QA, architecture, security, implementation, automation, and operations reviews to risk. Never claim TDPD completion without green executable scenarios and explicit human UAT; report **engineering complete, awaiting UAT** when acceptance is pending.

For agentic execution, apply `.tdpd/core/AGENTIC_ASSURANCE.md`: Spec Fidelity, completion-before-quality, immutable provenance, repair telemetry, and risk-proportionate independence between synthesis and release authority.

For cross-session, multi-agent, or multimodal work, apply `.tdpd/core/CONTEXT_EVIDENCE_CONTROL.md`; require acknowledged context, a cited evidence ledger, adaptive evidence requests, and native-surface verification.

For material decisions, apply `.tdpd/core/DECISION_EVIDENCE.md` and require an inspectable `DVE-###` rationale with opposing evidence retained.

Before final scenarios or Red, apply `.tdpd/core/SPECIFICATION_ARCHITECTURE_ASSURANCE.md`; require measurable quality requirements, approved architecture and security/failure review, and `LOCK-###`. Record every build/test attempt in `TRUN-###` without hiding failures, errors, skips, or missing checks.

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
