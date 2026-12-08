import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import test from 'node:test';
const exec = promisify(execFile);
const root = resolve('.');

test('installed knowledge checker accepts linked current evidence and rejects broken contracts', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'tdpd-knowledge-'));
  try {
    await exec(process.execPath, ['bin/tdpd.js', 'init', '--adapter', 'universal', '--target', dir]);
    const example = JSON.parse(await readFile('examples/knowledge-evidence.synthetic.json', 'utf8'));
    const file = join(dir, 'evidence.json');
    const check = async data => {
      await writeFile(file, JSON.stringify(data));
      return exec(process.execPath, [join(dir, '.tdpd/bin/check-knowledge-evidence.js'), file]);
    };
    assert.match((await check(example)).stdout, /SYNTHETIC.*Not proof/);
    const cases = [
      e => { e.decisions[0].why = ''; },
      e => { e.decisions[0].alternatives[0].rejectedBecause = ''; },
      e => { e.decisions[0].revisit = ''; },
      e => { e.decisions[0].approvedBy = ''; },
      e => { e.handoffs[0].acknowledgedRevision = 'old'; },
      e => { e.handoffs[0].openBlockingFindings = ['F-1']; },
      e => { e.claims[0].status = 'stale'; },
      e => { e.claims[0].revision = 'previous-candidate'; },
      e => { e.claims[0].sources[0].version = 'old'; },
      e => { e.claims[0].reviewTrigger = ''; },
      e => { e.memoryReview.searchStatus = 'error'; },
      e => { e.memoryReview.records[0].disposition = 'unknown'; },
      e => { e.memoryReview.records[0].approvedBy = ''; },
      e => { e.adapters[0].capabilities[0].status = 'instruction_only'; },
      e => { e.adapters[0].capabilities[0].evidence = []; },
      e => { e.claims.push(structuredClone(e.claims[0])); },
      e => { e.decisions[0].scenarios = []; },
      e => { e.claims = []; },
      e => { e.claims[0].required = 'false'; }
    ];
    for (const mutate of cases) {
      const evidence = structuredClone(example);
      mutate(evidence);
      await assert.rejects(check(evidence), /Evidence rejected/);
    }
    const unneeded = structuredClone(example);
    unneeded.adapters[0].capabilities[0].required = false;
    unneeded.adapters[0].capabilities[0].status = 'unverified';
    unneeded.adapters[0].capabilities[0].evidence = [];
    await check(unneeded);
    const inactive = structuredClone(example);
    inactive.claims[0].required = false;
    inactive.claims[0].status = 'retracted';
    await check(inactive);
    const empty = structuredClone(example);
    empty.memoryReview.records = [];
    empty.memoryReview.emptyRationale = 'No relevant records found in the named stores.';
    await check(empty);
    const solo = structuredClone(example);
    solo.handoffs = [];
    solo.notApplicable = {handoffs: {reason: 'No delegated continuation in this work unit.', owner: 'Example owner', evidence: ['synthetic://work-unit']}};
    await check(solo);
    solo.notApplicable.handoffs.owner = '';
    await assert.rejects(check(solo), /Evidence rejected/);
    await writeFile(file, '{invalid');
    await assert.rejects(exec(process.execPath, [join(dir, '.tdpd/bin/check-knowledge-evidence.js'), file]), /not valid JSON/);
  } finally { await rm(dir, {recursive: true, force: true}); }
});

test('every adapter and standalone layer installs the knowledge contract and audit detects its removal', async () => {
  for (const adapter of ['codex', 'claude-code', 'cline', 'cursor', 'windsurf', 'github-copilot', 'universal']) {
    const dir = await mkdtemp(join(tmpdir(), 'tdpd-015-'));
    try {
      await exec(process.execPath, ['bin/tdpd.js', 'init', '--adapter', adapter, '--target', dir]);
      for (const path of ['core/KNOWLEDGE_CONTINUITY.md', 'templates/knowledge-evidence.json', 'templates/adapter-capabilities.md']) {
        assert.ok((await readFile(join(dir, '.tdpd', path), 'utf8')).length > 30);
      }
      await exec(process.execPath, ['bin/tdpd.js', 'start', '--mode', 'manual', '--layer', 'design-requirements', '--target', dir]);
      await exec(process.execPath, ['bin/tdpd.js', 'audit', '--layer', 'design-requirements', '--target', dir]);
      await rm(join(dir, '.tdpd/core/KNOWLEDGE_CONTINUITY.md'));
      await assert.rejects(exec(process.execPath, ['bin/tdpd.js', 'audit', '--layer', 'design-requirements', '--target', dir]), /KNOWLEDGE_CONTINUITY/);
    } finally { await rm(dir, {recursive: true, force: true}); }
  }
});
