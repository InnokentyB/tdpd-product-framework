# Knowledge Continuity — 0.15

Preserve why a decision exists, what was rejected, and when it should be revisited.
This profile strengthens existing Context, Input and Green gates; it adds no
product layer, method step, service, wiki, mandatory agent or automatic rollout.

## Decisions: Why / Rejected / Revisit
For material ADR/DL decisions record linked requirements and observable scenarios,
selection rationale, credible alternatives and each rejection reason, evidence
and source versions, accountable human approval/date, and a concrete revisit
trigger. A rejection applies to the recorded context; it is not a permanent ban.
Accepted decisions are historical records. A changed decision creates a version
or successor with a supersedes link and impact review; never silently rewrite
the original acceptance. Small decisions may use the same fields in the existing
decision log or commit body. Do not duplicate ADR and DVE evidence.

## Verified handoffs
Use the existing HANDOFF/CTX contract. Producer records exact candidate revision,
current baseline, artifact and evidence locators, all attempts, unresolved findings,
partial work, missing evidence, next permitted action and entry conditions.
Consumer records identity, time, loaded revision/baseline and explicit acceptance,
acceptance with non-blocking constraints, or rejection. A receipt acknowledges
context; it does not certify correctness, authorize release, or accept UAT.
A mismatch, missing acknowledgement or blocking finding prevents dependent work.
An accepted handoff becomes stale after a material input/candidate change.
Keep reasons for returns and original failures; never erase them after recovery.

## Current knowledge
Use CB/CTX/EVD/DVE and existing project documentation. For a decision-critical
claim record an ID, statement, source locator and immutable version/hash, owner,
verification method, checked-at time, relevant requirements/scenarios, and change
or time-based review trigger. Record confirmed, revised, retracted or unverified
results; keep supersession history. Changed supporting evidence makes a required
claim stale until impact and verification are reviewed. Optional or irrelevant
historical claims need not block delivery, but must be labelled honestly.
Do not infer truth from a matching source hash: inspect meaning and behavior.
Do not generate an independent wiki or copy raw sessions into Git. Capture only
sanitized operational reasons and approved references; define access, retention,
redaction and deletion ownership for sensitive evidence.

## Memory applied to the task
Before implementation or resumed delegated work, retrieve relevant REG, accepted
decisions and manual checks for affected behavior. Record search scope/query,
time, retrieval result and per-record disposition: applied with artifact links,
not applicable with rationale, or superseded by an approved successor.
Empty retrieval needs a scoped explanation, not a fictional lesson; failed
retrieval is unknown and blocks work that depends on that knowledge.
Keep project scope by default. A proposed lesson becomes a shared rule only
after a named human approves evidence, scope, version and review/retirement
condition. Frequency or a confidence score alone is not approval.

## Adapter capability evidence
Maintain a project-specific matrix using templates/adapter-capabilities.md:
client and version, delivery mechanism, activation, checks, enforcement,
evidence capture and known limits. Distinguish observed, instruction_only,
unsupported and unverified. For every required capability, record a bounded
observed result, candidate/configuration version, time and evidence; validate a
failure/refusal where the claim is preventive. A prompt or hook name does not
prove enforcement. Missing capabilities require an approved verified alternative
or block dependent work. Do not install hooks or broaden permissions implicitly.
The packaged adapters provide instructions; they do not prove native runtime parity.

## Professional review
Reuse ROLES and Development Council. Select specialist questions proportionately:
what exact requirement is examined, what observation would disprove it, what
evidence supports the verdict, and what remains unchecked? No role-file presence,
score, fixed number of revisions or universal coverage percentage passes a gate.
Keep independent TCA/verification and human UAT.

## Gates and machine-check boundary
Context: relevant memory and current required claims are available; CTX activation
is acknowledged. Input: material decisions retain reasons/rejections/revisit and
approval; required adapter capabilities have evidence. Delegated continuation:
consumer accepts the current handoff without blocking findings. Green: recheck
affected claims, decisions and handoffs against the exact candidate.

Run the optional installed read-only checker:
`node .tdpd/bin/check-knowledge-evidence.js <evidence.json>`
It checks declared references, states and consistency only, never follows links,
executes a probe, authenticates humans, proves retrieval completeness, changes
run state, grants permissions, approves release or substitutes for human UAT.
A structurally valid synthetic/fabricated record can pass. Verification owners
must examine underlying artifacts. Legacy runs are not retrospectively certified.

The optional JSON profile accepts an empty decisions/handoffs/claims/adapters
section only with a matching notApplicable entry containing reason, owner and
evidence. Record task-specific scope rather than inventing decisions or handoffs.
An exemption never overrides a required obligation in the approved task contract.
