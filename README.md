# TDPD Product Framework

A platform-independent product framework with four connected but independently adoptable layers.

**Test-Driven Product Development (TDPD) is an original method by Innokenty Bodrov.** User scenarios become executable end-to-end tests before production implementation. A delivery is complete only after those tests pass and a responsible human accepts the result through UAT.

**Version 0.15.0.** Use the immutable `v0.15.0` release tag.
See [Changelog](CHANGELOG.md), [Release Notes](RELEASE_NOTES.md) and
[0.14 migration](MIGRATION_0.14.md).

## 0.15 release scope

[Knowledge Continuity](core/KNOWLEDGE_CONTINUITY.md) preserves decision
Why/Rejected/Revisit, acknowledged current-candidate handoffs, source-versioned
claims, scoped regression-memory reuse and observed adapter capabilities.
All seven instruction adapters reference the contract. The installer distributes
the templates and optional read-only `check-knowledge-evidence.js`; its result
is declared structural consistency, never runtime enforcement or human UAT.
See [0.15 migration](MIGRATION_0.15.md) for opt-in adoption and rollback.

## 0.14 release scope
The 0.14 release adds an [independent test coverage audit](core/TEST_COVERAGE_AUDIT.md) at Red and Green and [promotion hypotheses](core/PROMOTION.md) from Opportunity through GTM and Outcome. The CLI audit checks installed files and run-state structure. Project reviewers and project CI own delivery decisions and evidence.

Executable restrictions (`CTRL`), negative/abuse boundary assertions (`NEG`),
current-candidate code gates and independent review (`CRV`), contemporaneous
action/error/recovery journals (`JRN`). Read
[Executable Delivery Assurance](core/EXECUTABLE_DELIVERY_ASSURANCE.md).
The six TDPD steps, human architecture input and human UAT output are unchanged.

The new read-only `bin/check-delivery-evidence.js` rejects structurally incomplete,
stale or contradictory declared evidence. It does **not** provide a sandbox,
authenticate artifacts, enforce project permissions, execute tests or accept UAT.
`examples/delivery-evidence.synthetic.json` demonstrates format only.

Review this checkout without touching any product:

```bash
docker compose -f compose.verify.yaml run --rm --build checks
docker compose -f compose.verify.yaml run --rm --build schema-checks
```

Use only an authorized Docker host (the operator's configured runner). The reviewed
job is Linux amd64, non-root, network-disabled, read-only, resource-bounded and
uses a disposable /tmp. No persistent service, ports, secrets, queues or volumes.
Build/start: the one-off commands above. Completion removes each container. If an
operator interrupts a run, use `docker compose -f compose.verify.yaml stop` or
`down` (never `down -v`). Inspect `docker compose ... ps -a` / `logs checks` while
a job exists; there is no app health endpoint or long-running stack to activate.

## What is included

- `core/FRAMEWORK.md` — four-layer architecture and composition rules.
- `core/layers/` — Product & Business, Design & Requirements, Implementation & Delivery, and Launch & Operations manifests.
- `core/` — independently owned methods plus shared evidence, gates, roles, traceability, orchestration, and recovery.
- `templates/` — reusable product brief, specification, scenario matrix, architecture decision, delivery evidence, and UAT record.
- `adapters/` — instructions for Codex, Claude Code, Cursor, Windsurf, GitHub Copilot, and generic agents.
- `bin/tdpd.js` — dependency-free installer for adding the framework to another project.

## Install into a project

### Install the tagged release

Install the immutable GitHub release tag:

```bash
npx --yes --package=github:InnokentyB/tdpd-product-framework#v0.15.0 tdpd init --adapter codex --target .
```

Replace `codex` with `claude-code`, `cline`, `cursor`, `windsurf`, `github-copilot`, or `universal`. Use `--force` only for a reviewed upgrade of framework-managed files.

### Pinned workshop install from GitHub

Run this command from the root of the project that will use TDPD:

```bash
npx --yes --package=github:InnokentyB/tdpd-product-framework#workshop-v0.3.1 tdpd init --adapter codex --target .
```

Replace `codex` with the adapter for your coding agent:

```text
codex | claude-code | cursor | windsurf | github-copilot | universal
```

Verify the installed framework:

```bash
npx --yes --package=github:InnokentyB/tdpd-product-framework#workshop-v0.3.1 tdpd start --mode manual --target .
npx --yes --package=github:InnokentyB/tdpd-product-framework#workshop-v0.3.1 tdpd status --target .
npx --yes --package=github:InnokentyB/tdpd-product-framework#workshop-v0.3.1 tdpd audit --target .
```

The workshop tag is immutable. Do not replace it with `main` in participant instructions. See [`WORKSHOP.md`](WORKSHOP.md) for the complete participant and organizer checklist.

### Install from a local clone

From this repository:

```bash
node ./bin/tdpd.js init --adapter codex --target /path/to/project
```

Available adapters:

```text
codex | claude-code | cline | cursor | windsurf | github-copilot | universal
```

The installer creates `.tdpd/` with the shared method, templates, quick-start guide, and a project-local CLI, then copies the selected platform adapter. It refuses to overwrite existing files. Use `--force` only after reviewing the reported conflicts.

After installation, no source clone is needed. From the target project run:

```bash
node ./.tdpd/bin/tdpd.js start --mode manual --layer product-business
node ./.tdpd/bin/tdpd.js status
```

Or invoke the framework through the agent in natural language: “Shape this product idea with TDPD.” See `.tdpd/core/QUICKSTART.md` in the installed project.

Run `node ./bin/tdpd.js list` to see supported adapters.

### Cline in VS Code

Install with `--adapter cline`. The adapter adds an always-on workspace rule and a project skill. Invoke `/tdpd` in Cline to force activation. A correctly activated response starts with `TDPD ACTIVE | mode: ... | layer: ...`. Confirm the rule and skill are enabled in Cline's Rules/Skills panel; in a multi-root workspace, open the installed project as the primary workspace folder.

## Select a layer

```bash
node ./bin/tdpd.js layers
node ./bin/tdpd.js start --mode manual --layer design-requirements --target /path/to/project
node ./bin/tdpd.js audit --layer implementation-delivery --target /path/to/project
```

Available layers are `product-business`, `design-requirements`, `implementation-delivery`, and `launch-operations`. Omit `--layer` to compose the complete lifecycle. Layers exchange versioned contracts through `templates/layer-handoff.md` and may consume equivalent artifacts produced by another process.

The Design & Requirements layer blocks implementation until three checks pass:

- **Experience readiness:** the intended product surface and interface are explicit and approved.
- **Requirements readiness:** behavior, quality attributes, scenarios, and traceability are deterministic.
- **Engineering readiness:** project organization, architecture, commands, environments, delivery, and operations are defined.

TDPD 0.13 adds a hard Specification Lock before final scenario drafting. Material quality attributes use `QAR-###` with explicit workload/environment, measurable budgets, overload and recovery behavior, pre-release verification, and production monitoring. `ARCH-###` compares credible architecture candidates against those drivers; `RISK-###` gives Security and Architecture/Failure Skeptic reviews explicit veto and residual-risk ownership. Only an approved current `LOCK-###` authorizes final scenarios and Red.

The optional Development Council profile maps product/specification, UX, QA, architecture, security, failure challenge, execution, automation, verification, and documentation responsibilities to TDPD gates. It works as single-agent, multi-agent, or hybrid execution; agent files never count as evidence by themselves.

Every build or test attempt records an immutable `TRUN-###` with environment, suite and case outcomes, timings, diagnostics, raw report references, linked scenarios/rules/QARs/risks, failure classification, ownership, and retest lineage. Required tests that are missing, skipped, errored, or blocked by infrastructure cannot be summarized as Green.

An agent must never select a CLI, API, or other engineering-only surface merely because the intended interface is missing. E2E acceptance exercises the approved product surface.

For source-heavy work, the Context gate freezes a versioned `CB-###` Context Baseline before the specification is approved. Material decisions also use `DVE-###` Decision Evidence records that separate affirmative support from evidence that only excludes alternatives, contradictory evidence, and unresolved uncertainty. If a material source or decision changes, dependent rules, scenarios, tests, and prior delivery evidence become `STALE`; the run returns to the earliest affected gate instead of carrying a previous Green forward.

Early-gate rigor is also proportional to user reliance and plausible harm. A lightweight `RH-###` preflight classifies the work as `LOW`, `MATERIAL`, or `HIGH`; only the latter two require direct contextual evidence, edge-user and delayed-consequence analysis, recovery paths, and explicit guardrails before Input passes.

For agentic work with external or production side effects, Input also requires an approved `AUT-###` Autonomy Contract. It defines the agent identity, allowed and forbidden actions, least-privilege access, blast radius, approval boundaries, stop signals, rollback, and recovery ownership. Before implementation begins, an `ER-###` Execution Readiness preflight proves that the approved checks, sandbox, environments, observability, and recovery path actually work. These are enforceable conditions inside the existing Input and Red-to-Green flow, not additional top-level gates.

Rejected UAT, rollback, and escaped defects feed a `REG-###` Regression Memory record. Each material failure must become a scenario/test, a human-approved versioned rule, or an explicit decision to keep the check manual. Delivery evidence measures accepted outcomes and human orchestration cost rather than lines of code or PR volume.

## Run a delivery

Start a local, human-controlled run:

```bash
node ./bin/tdpd.js start --mode manual --target /path/to/project
node ./bin/tdpd.js status --target /path/to/project
node ./bin/tdpd.js audit --target /path/to/project
```

Use `--mode orchestrated` when a single controller will delegate isolated work units. This records the execution mode and contracts; it does not pretend to provide an automated daemon, queue, or merge service.

The orchestration design is informed by [Orchestrated Coding](https://github.com/vnovick/orchestrated-coding). See [`PRIOR_ART.md`](PRIOR_ART.md) for the boundary and attribution.

## Suggested prompts

- “Turn this product idea into a TDPD plan.”
- “Deliver this feature through the complete TDPD workflow.”
- “Audit this repository against TDPD gates.”
- “Resume this stalled product from its earliest failed gate.”

## Status model

The complete lifecycle reports eleven gates, but a standalone layer reports only the gates it owns. Cross-layer changes travel as evidence-backed handoffs rather than silent downstream rewrites.

Agentic work also uses the cross-layer Agentic Assurance profile: Spec Fidelity, completion-before-quality, ambiguity/repair telemetry, independent verification, immutable run provenance, human comprehension, and reversible adoption from Assessment through Pilot and Hybrid to TDPD-first. Its metrics are locally calibrated diagnostics, not universal performance thresholds.

TDPD includes cross-layer Context and Evidence Control. A role must acknowledge a bounded `CTX-###` package before acting; distributed claims enter a shared `EVD-###` ledger; `DVE-###` records make the evidential structure of decisions inspectable; a controller selects `challenge`, `clarify`, `seek_evidence`, `route`, or `stop` based on evidence state; and `MME-###` preserves native visual, audio, video, interface, telemetry, and behavioral evidence through acceptance. File presence, evidence volume, agent consensus, and text summaries of non-text evidence are not completion proofs.

## Distribution

The framework is available under the [MIT License](LICENSE). Install a pinned Git tag for reproducible production or workshop use; do not base durable installations on the moving `main` branch.

## Upgrading from 0.12

Re-run the installer with `--force` only after reviewing local changes to framework-managed adapter and `.tdpd/` files:

```bash
git pull --ff-only origin main
node bin/tdpd.js init --adapter <adapter> --target <project> --force
```

Existing initiatives are not automatically considered locked or green. Create `QAR-###`, `ARCH-###`, `RISK-###`, and `LOCK-###` evidence before advancing them, and create a new `TRUN-###` for each subsequent build attempt. Preserve old evidence rather than rewriting it into the new format.
