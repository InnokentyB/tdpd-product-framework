# Migrate to 0.15

Base: 0.14.0 main at 28fbbe9276e1e578c45d1ecf5a2c79741599e483.
Upgrade only the selected project's reviewed framework files. This release does
not authorize fleet installation, hooks, schedulers, production access or runtime
permission changes.

## Prepare and upgrade
1. Save the exact previous framework revision and a recoverable Git snapshot of
   .tdpd and adapter files, including project customizations. Review the diff.
2. On the approved Docker runner use the immutable v0.15.0 source and the existing
   installer command for the project's adapter. Default overwrite refusal remains.
   Use --force only after reviewing collisions; never overwrite project work blindly.
3. Review the new Knowledge Continuity contract and templates. Keep accepted
   ADR/DL history and add human-approved successors where decisions change.
4. Record scoped REG/ADR retrieval, relevant claim versions/review triggers and
   actual client capability evidence. Mark unsupported/unverified honestly.
5. For delegated continuation obtain the consumer's matching revision/CB receipt.
   A single-actor task without a handoff may record owned N/A with evidence.
6. Audit installed files/state, then optionally run
   node .tdpd/bin/check-knowledge-evidence.js <evidence.json> inside Docker.
   Fill templates/knowledge-evidence.json from real evidence; the packaged example
   is explicitly synthetic. Neither check accepts a task or certifies a client.

## Compatibility
Run-state schemaVersion 1 is unchanged. No existing records are rewritten.
Installation audits now require the new shared files; audit the release matching
the installation rather than reporting older installs broken. Existing projects
remain on their pinned version until deliberately upgraded. New obligations apply
to new or resumed affected work, with proportional N/A where justified; never
backfill fictional receipts or claim retrospective certification.

## Rollback
Stop new work units, preserve new evidence and decision history, restore only the
reviewed framework/adapter changes from the pre-upgrade snapshot, and use the old
pinned CLI for its matching installation. Preserve user edits and all REG/TRUN/UAT
records. No database or volume cleanup is involved.

## Verification operations
Build and temporary checks:
docker compose -p tdpd-015-release -f compose.verify.yaml run --rm --build checks
docker compose -p tdpd-015-release -f compose.verify.yaml run --rm --build schema-checks

No persistent service or health endpoint. Check ps -a and logs while jobs exist.
Completion removes temporary containers; interrupt with stop or down, never down -v.
Jobs run Linux amd64, non-root, network-disabled, read-only and resource-bounded.
