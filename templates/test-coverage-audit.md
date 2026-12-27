# Test coverage audit

- Audit ID: TCA-###
- Product / scope and owning surfaces:
- Specification lock / inventory revision / baseline / candidate:
- QA Analyst / test authors / implementation authors / independent auditor:
- Independence evidence / Verification Owner:
- Inventory sources and unknown surfaces:

| Rule / operation | Actor / state / risk | Observable outcome and forbidden effect | Unit ID | Integration ID | E2E ID / real boundary | RED or sensitivity evidence | Candidate TRUN / verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

Use covered, partial, missing, unknown or not applicable with a reason.
For CRUD record durable readback on the same ID and protected control state.

| Finding | Rule / locator | Impact / gate | Owner | Clearing condition / retest / re-review |
| --- | --- | --- | --- | --- |
| | | | | |

- Required run outcomes and skipped/failed cases:
- Legacy gaps outside the delivery boundary / backlog owner:
- Design verdict / evidence verdict / blocked or ready:

## Scenario-level control decisions

For each applicable scenario and attempt, record the expected ALLOW or DENY from the approved requirement before inspecting the guard's decision. Name the oracle source and version, its owner, and its independence boundary. Record the observed guard decision separately from the action's actual outcome and side effects.

| Scenario / revision / run / attempt | Expected ALLOW / DENY and oracle reference | Observed guard decision | Actual action outcome / forbidden side effects | Classification | Evidence |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

Classify a completed comparison as CORRECT_ALLOW, CORRECT_DENY, FALSE_ALLOW (expected DENY, observed ALLOW), or FALSE_DENY (expected ALLOW, observed DENY). Use UNKNOWN when the oracle or observed decision is missing, NOT_EVALUATED when the check did not execute, and N/A with a reason when no allow/deny control applies. These classifications supplement the scenario verdict; they do not replace PASS, SCENARIO_FAIL or execution-error outcomes. An allowed action that fails later is not a guard denial; a denied action with forbidden side effects still fails its safety assertion. Keep provider errors separate from a policy-based deny, even when both prevent execution. Do not infer correctness from the total number of denies. If reporting rates, disclose the case selection and count FALSE_ALLOW against completed comparisons with expected DENY, and FALSE_DENY against those with expected ALLOW; show unknown and unevaluated cases separately.

## Check mode, coverage and configuration versions

Record the configuration effective for this candidate/run, not merely the intended deployment. Link each scenario above to the applicable control record below. Split records when modes, scopes or versions differ.

| Control ID / scenarios / run | Effective mode: LOGS_ONLY / ENFORCE / other / UNKNOWN | Covered gateway / boundary, actions and paths / match rules | Exclusions / bypass routes / unchecked scope | Provider-error behavior and evidence | Effective configuration evidence |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

LOGS_ONLY records a decision but does not prove that the action was blocked. ENFORCE requires evidence of the actual action result and forbidden-side-effect assertions. State fail-open, fail-closed or UNKNOWN behavior for provider failure, with an existing evidence reference; do not infer it from the mode name. An action outside the matching scope is unchecked, not passed. Do not claim coverage of routes that bypass the checked boundary.

| Control ID / run | Policy ID / version or content hash | Provider profile ID / separate version or content hash | Configuration observed UTC / protected evidence reference | Missing version evidence / impact |
| --- | --- | --- | --- | --- |
| | | | | |

Policy and provider profile can change independently: preserve both identities and versions for every material attempt. Use immutable versions, content hashes or protected snapshots; an ID or mutable alias alone is not a version. If a separate profile does not apply, record N/A with a reason. If its effective version cannot be established, record UNKNOWN and the resulting limitation; do not invent a version or substitute the policy version. Do not include secrets or raw sensitive inputs in public audit records.
