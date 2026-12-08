# TDPD Quick Start

For 0.14 delivery read `core/EXECUTABLE_DELIVERY_ASSURANCE.md`. Prepare CTRL/NEG,
candidate code gates/independent CRV and a contemporaneous JRN. Use the new
enforcement, abuse-matrix, code-review and journal templates. The optional command
`node .tdpd/bin/check-delivery-evidence.js evidence.json` checks declared structure;
it neither executes checks nor proves sandbox safety or human acceptance.

TDPD works through two complementary interfaces:

1. **Natural-language work** — ask the connected agent to Shape, Plan, Deliver, or Audit a product initiative with TDPD.
2. **Local run tracking** — use the installed CLI to create durable state, inspect gates, and audit framework integrity.

## Start with the agent

Examples:

- `Shape this product idea with TDPD.`
- `Plan this feature in the design-requirements layer. Do not implement it.`
- `Deliver this approved specification through the implementation-delivery layer.`
- `Audit this repository against the launch-operations gates.`

The platform adapter in the project root tells the agent how to load the framework. Planning and auditing do not authorize production changes. Delivery is not complete until executable scenarios are green and a responsible human accepts the result through UAT.

Before delivery, the agent must obtain an explicit product-surface decision and complete the interface and project organization contracts. It must also make quality attributes measurable, document and challenge the architecture, and obtain an approved `LOCK-###` before final scenarios or Red. If the intended surface is unclear, clarify or block the Input gate; do not let implementation convenience silently turn a graphical product into a CLI.

If agent work may change external systems or production state, complete `templates/autonomy-contract.md` before Input passes. Use `templates/quality-attribute-requirements.yaml`, `templates/architecture-plan.md`, `templates/architecture-risk-review.md`, and `templates/specification-lock.yaml` for design assurance. After Red, complete `templates/execution-readiness.md` before implementation begins. Record every build attempt with `templates/test-run-log.yaml`; a missing, skipped, or errored required test is not green. Material UAT rejects, rollbacks, and escaped defects go to `templates/regression-memory.md` instead of disappearing into chat or an unversioned prompt.

## Track a run locally

Run these commands from the installed project's root:

```bash
node ./.tdpd/bin/tdpd.js layers
node ./.tdpd/bin/tdpd.js start --mode manual --layer design-requirements
node ./.tdpd/bin/tdpd.js status
node ./.tdpd/bin/tdpd.js audit --layer design-requirements
```

Omit `--layer` to run the complete lifecycle. A run is not started automatically during installation because selecting its scope is a product decision.

The CLI tracks and validates the process. The agent performs the substantive work and maintains the evidence, decisions, scenarios, delivery records, and handoffs.

## Continue safely across sessions (0.15)
Read [KNOWLEDGE_CONTINUITY.md](KNOWLEDGE_CONTINUITY.md). Fill the existing
ADR/handoff and scoped knowledge-review/adapter-capabilities templates. Required
missing/stale evidence blocks dependent work. Optionally check declared structure:
`node .tdpd/bin/check-knowledge-evidence.js <evidence.json>`.
This does not run tests, authenticate evidence or approve UAT.
