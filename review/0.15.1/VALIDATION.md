# TDPD 0.15.1 — validation boundary

Owner authorized merge/release on29December2026 after PR7 template changes.
Scope: templates/test-coverage-audit.md, README/release notes, matching package
and Codex plugin versions, and the schema-check script's expected release literal.
No runtime logic/state schema changed. The validation script is version-aligned
but was not executed in this release.

Manual diff and metadata inspection, plus git diff --check. No fresh tests,
builds, scenario runs or workflow dispatches under the owner's no-new-runs rule.
Historical43/43 results from0.15.0 are not evidence for this patch.

Initial PR7 independent agent and GitHub Codex reviews covered1b0975c only.
Cancellation addition976cebf and release metadata require current-candidate
document review; that verdict will be recorded in the PR before merge. Neither
document review nor publishing a tag certifies real controls or accepts UAT.

Project installations, Seturon, Harness and production are outside this release.
No automatic installation/update, hooks, schedulers or publisher activation.
