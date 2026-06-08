const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { inferDomain } = require('../src/domains');
const { buildTaskPack, writeTaskPack } = require('../src/generator');

test('inferDomain chooses customer-support for support-heavy requests', () => {
  const domain = inferDomain('Launch a helpdesk copilot that triages tickets and drafts replies.');
  assert.equal(domain, 'customer-support');
});

test('buildTaskPack creates a structured pack with roles and constraints', () => {
  const pack = buildTaskPack({
    task: 'Build an AI copilot for marketplace listing QA.',
    domain: 'listing-optimization',
    constraints: 'Keep the first release narrow, require human QA'
  });

  assert.equal(pack.domain, 'listing-optimization');
  assert.equal(pack.roles[0].id, 'orchestrator');
  assert.ok(pack.constraints.length >= 2);
  assert.ok(pack.deliverables.includes('qa checklist'));
});

test('writeTaskPack emits task pack, runbook, and prompts', () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'deer-flow-ai-copilot-'));
  const pack = buildTaskPack({
    task: 'Design a support copilot for Shopify stores.',
    domain: 'customer-support',
    projectName: 'support-pack'
  });

  const files = writeTaskPack(pack, tempRoot, { force: true });

  assert.ok(files.some((filePath) => filePath.endsWith('task-pack.json')));
  assert.ok(fs.existsSync(path.join(tempRoot, 'runbook.md')));
  assert.ok(fs.existsSync(path.join(tempRoot, 'prompts', 'orchestrator.md')));
  assert.ok(fs.existsSync(path.join(tempRoot, 'prompts', 'subagents', 'support-strategist.md')));
});
