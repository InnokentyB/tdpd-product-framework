#!/usr/bin/env node
// Declared consistency only: no execution, network access or evidence dereferencing.
import { readFile } from 'node:fs/promises';
const obj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const text = x => typeof x === 'string' && x.trim().length > 0;
const list = x => Array.isArray(x) && x.length > 0 && x.every(text);
const time = x => text(x) && /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(x) && Number.isFinite(Date.parse(x));
function validate(e) {
  const issues = [];
  const need = (ok, message) => { if (!ok) issues.push(message); };
  if (!obj(e)) return ['root must be an object'];
  need(e.schemaVersion === 1, 'unsupported schemaVersion');
  need(text(e.task) && text(e.revision) && text(e.baseline), 'missing task/revision/baseline');
  need(list(e.requirements) && list(e.scenarios), 'requirement/scenario inventory required');
  for (const key of ['decisions', 'handoffs', 'claims', 'adapters']) {
    const na = e.notApplicable?.[key];
    const exempt = obj(na) && text(na.reason) && text(na.owner) && list(na.evidence);
    need(Array.isArray(e[key]) && (e[key].length > 0 || exempt) && e[key].every(obj), key + ' records required or owned N/A with evidence');
    need(!na || (exempt && Array.isArray(e[key]) && e[key].length === 0), 'N/A conflicts with applicable records');
  }
  need(obj(e.memoryReview), 'memory review required');
  if (issues.length) return issues;
  const seen = new Set();
  for (const items of [e.decisions, e.handoffs, e.claims, e.adapters]) for (const i of items) {
    need(text(i.id) && !seen.has(i.id), 'missing/duplicate record ID'); seen.add(i.id);
  }
  const links = i => list(i.requirements) && i.requirements.every(r => e.requirements.includes(r))
    && list(i.scenarios) && i.scenarios.every(s => e.scenarios.includes(s));
  for (const d of e.decisions) {
    need(links(d) && text(d.why) && text(d.revisit), 'decision reasons/traceability/revisit missing');
    need(d.status === 'accepted' && text(d.approvedBy) && time(d.approvedAt), 'decision approval required');
    need(Array.isArray(d.alternatives) && d.alternatives.length > 0 && d.alternatives.every(a =>
      obj(a) && text(a.option) && text(a.rejectedBecause)), 'alternative rejection reasons required');
    need(list(d.evidence), 'decision evidence required');
  }
  for (const h of e.handoffs) {
    need(['accepted', 'accepted-with-constraints'].includes(h.status), 'handoff not accepted');
    need(text(h.producer) && text(h.consumer) && time(h.acknowledgedAt), 'handoff receipt required');
    need(h.revision === e.revision && h.acknowledgedRevision === e.revision
      && h.baseline === e.baseline && h.acknowledgedBaseline === e.baseline, 'stale handoff');
    need(Array.isArray(h.openBlockingFindings) && h.openBlockingFindings.length === 0, 'blocking handoff findings');
    need(Array.isArray(h.missingRequiredEvidence) && h.missingRequiredEvidence.length === 0, 'missing handoff evidence');
    need(list(h.artifacts) && list(h.entryEvidence) && text(h.nextPermittedAction), 'handoff continuation incomplete');
  }
  for (const c of e.claims) {
    need(typeof c.required === 'boolean' && links(c) && text(c.statement)
      && text(c.owner) && time(c.checkedAt) && text(c.reviewTrigger), 'claim contract incomplete');
    need(['current', 'stale', 'unverified', 'retracted', 'superseded'].includes(c.status), 'invalid claim status');
    need(!c.required || (c.status === 'current' && c.revision === e.revision && ['confirmed', 'revised'].includes(c.result)), 'required claim not current');
    need(Array.isArray(c.sources) && c.sources.length > 0 && c.sources.every(s => obj(s)
      && text(s.locator) && text(s.version) && s.version === s.checkedVersion), 'claim source missing/changed');
    need(list(c.evidence), 'claim verification evidence required');
  }
  const m = e.memoryReview;
  need(m.searchStatus === 'success' && text(m.scope) && text(m.query) && time(m.searchedAt), 'memory search incomplete');
  need(Array.isArray(m.records) && m.records.every(obj), 'memory records required');
  if (Array.isArray(m.records)) {
    need(m.records.length > 0 || text(m.emptyRationale), 'empty search rationale required');
    const ids = new Set();
    for (const r of m.records) {
      need(text(r.id) && !ids.has(r.id), 'duplicate/missing memory ID'); ids.add(r.id);
      need(['applied', 'not_applicable', 'superseded'].includes(r.disposition)
        && text(r.rationale), 'memory disposition required');
      if (r.disposition === 'applied') need(list(r.artifacts), 'applied memory links required');
      if (r.disposition === 'superseded') need(text(r.successor), 'memory successor required');
      need(typeof r.promotedToSharedRule === 'boolean', 'memory promotion scope required');
      if (r.promotedToSharedRule) need(text(r.approvedBy) && time(r.approvedAt)
        && text(r.scope) && text(r.version) && text(r.reviewCondition) && list(r.evidence), 'shared rule approval incomplete');
    }
  }
  for (const a of e.adapters) {
    need(text(a.client) && text(a.clientVersion) && text(a.configVersion), 'adapter version required');
    need(Array.isArray(a.capabilities) && a.capabilities.length > 0 && a.capabilities.every(obj), 'adapter capabilities required');
    if (!Array.isArray(a.capabilities)) continue;
    for (const c of a.capabilities) {
      need(obj(c), 'invalid capability'); if (!obj(c)) continue;
      need(text(c.name) && text(c.mechanism) && typeof c.required === 'boolean'
        && ['observed', 'instruction_only', 'unsupported', 'unverified'].includes(c.status), 'invalid capability status');
      if (c.required || c.status === 'observed') need(c.status === 'observed' && c.revision === e.revision
        && time(c.observedAt) && text(c.expected) && text(c.actual) && list(c.evidence), 'required capability not observed/current');
    }
  }
  return issues;
}
try {
  if (process.argv.length !== 3) throw Error('Usage: node check-knowledge-evidence.js <evidence.json>');
  const data = await readFile(process.argv[2]);
  if (data.length > 2 * 1024 * 1024) throw Error('evidence exceeds 2 MiB limit');
  let e; try { e = JSON.parse(data.toString('utf8')); } catch { throw Error('evidence is not valid JSON'); }
  const issues = validate(e);
  if (issues.length) throw Error(issues.join('; '));
  process.stdout.write('Knowledge evidence structural checks passed' + (e.synthetic ? ' (SYNTHETIC)' : '') +
    '. Not proof of truth, runtime enforcement, independent review, release or UAT.\n');
} catch (error) {
  process.stderr.write('Evidence rejected: ' + (error.code ? 'file unavailable' : error.message) + '\n');
  process.exitCode = 1;
}
