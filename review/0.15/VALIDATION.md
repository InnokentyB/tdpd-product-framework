# TDPD 0.15 validation — 2026-12-08

Base: 28fbbe9276e1e578c45d1ecf5a2c79741599e483 (main 0.14.0).
Review scope and requirement mapping: [SCOPE.md](SCOPE.md).
Recorded at 2026-12-08T22:24:28Z. Attempt start/end timestamps were not separately
captured; chronological order below is known, exact CI/review wait durations are
UNKNOWN. These are local Docker checks, not GitHub CI.

| Attempt | Check | Result | Evidence |
|---|---|---|---|
| 1 | Intended RED | 41 previous tests pass, 2 new tests fail on absent 0.15 contracts | [red.log](red.log) |
| 2 | First implemented candidate | 43/43 pass, no skipped tests | [green-attempt-1.log](green-attempt-1.log) |
| 3 | Candidate with scoped N/A and exact-revision claim checks | 43/43 pass, no skipped tests | [green-final.log](green-final.log) |
| 4 | Schema/container check | Execution error before validation: uid 65534 could not read source copied with restrictive permissions | [schema-attempt-1.log](schema-attempt-1.log) |
| 5 | Schema/container after COPY ownership fix | PASS: journal schema/11 inherited 0.14 events, example, package/plugin 0.15.0 alignment | [schema-final.log](schema-final.log) |

The inherited journal validation is a compatibility check, not an account of this
release. This table preserves the actual 0.15 attempts and failed execution.
A first unstarted attempt to access Docker was denied by the command environment;
the authorized Docker rerun started the recorded RED. It was not a scenario failure.

## Checked behavior
- Installed checker accepts a deliberately synthetic linked current envelope.
- Rejects absent decision reasons/rejections/revisit/approval, stale or blocked
  handoffs, stale source versions/claims/candidate bindings, failed retrieval,
  missing memory disposition or shared-rule approval, duplicate IDs, missing
  scenario links, and unsupported/unproven required adapter capability evidence.
- Allows explicitly owned task-specific N/A and an explained successful empty
  retrieval; rejects an unowned exemption and malformed JSON.
- All seven adapters install the new contracts. Standalone design-layer audits
  detect a removed shared contract; existing standalone/full-layer tests pass.
- Git diff whitespace check passes. Schema job stays non-root, network-disabled,
  resource-bounded and read-only; only COPY ownership was corrected.

## Review and limits
Author self-review checked failure semantics, applicable/N/A scope, revision and
source bindings, seven-adapter distribution, backward compatibility, source
attribution and privacy. No independent reviewer was run or claimed. Human/native
client UAT, real retrieval completeness and runtime enforcement were not measured.
Those remain project-level obligations before using evidence to approve a product.
The optional checker verifies declared consistency only and does not advance gates.
No project rollout, new hooks/services, raw-session export or production changes.

## Reproduce / operate
Use the reviewed root compose.verify.yaml and Dockerfiles:

    docker compose -p tdpd-015-release -f compose.verify.yaml run --rm --build checks
    docker compose -p tdpd-015-release -f compose.verify.yaml run --rm --build schema-checks

No persistent service or health endpoint; ps -a/logs apply while jobs exist.
Temporary jobs are removed on exit. On interruption use stop/down, never down -v.
Migration and rollback: [MIGRATION_0.15.md](../../MIGRATION_0.15.md).
