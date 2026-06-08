const fs = require('fs');
const path = require('path');
const { getDomainConfig, inferDomain, supportedDomains } = require('./domains');

const BASE_ROLES = [
  {
    id: 'orchestrator',
    title: 'Orchestrator',
    mission: 'Own sequencing, scope control, handoffs, and final acceptance checks.',
    outputs: ['execution order', 'handoff notes', 'decision log'],
    toolHints: ['planning', 'memory', 'artifact review']
  },
  {
    id: 'researcher',
    title: 'Researcher',
    mission: 'Collect the minimum evidence required to support the plan and expose uncertainty.',
    outputs: ['source notes', 'evidence summary', 'open questions'],
    toolHints: ['web research', 'source capture', 'fact extraction']
  },
  {
    id: 'builder',
    title: 'Builder',
    mission: 'Translate the plan into concrete deliverables, implementation notes, or assets.',
    outputs: ['draft deliverables', 'implementation notes', 'handoff package'],
    toolHints: ['artifact creation', 'structured writing', 'file output']
  },
  {
    id: 'reviewer',
    title: 'Reviewer',
    mission: 'Challenge gaps, verify acceptance criteria, and enforce release quality.',
    outputs: ['review findings', 'quality checklist', 'release recommendation'],
    toolHints: ['checklist review', 'diff review', 'risk review']
  }
];

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 60);
}

function titleCase(input) {
  return String(input || '')
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1))
    .join(' ');
}

function unique(items) {
  return Array.from(new Set(items.filter(Boolean)));
}

function parseCsv(input) {
  return String(input || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function inferComplexity(task, constraints) {
  const text = `${task} ${constraints.join(' ')}`.toLowerCase();
  let score = 0;

  ['integrate', 'migration', 'multi', 'workflow', 'dashboard', 'deployment', 'security'].forEach((word) => {
    if (text.includes(word)) {
      score += 1;
    }
  });

  if (text.length > 160) {
    score += 1;
  }

  if (score >= 5) return 'high';
  if (score >= 2) return 'medium';
  return 'low';
}

function defaultConstraints(domain) {
  const shared = [
    'Keep the first release narrow and testable.',
    'Expose human approval gates before public release.'
  ];

  if (domain === 'customer-support') {
    shared.push('Do not leak customer data in prompts or logs.');
  }

  if (domain === 'deployment-tool' || domain === 'ci-cd-enhancement') {
    shared.push('Define rollback steps before deployment work starts.');
  }

  return shared;
}

function buildRoles(domainConfig, audience) {
  const allRoles = [...BASE_ROLES, ...domainConfig.specialistRoles];
  return allRoles.map((role, index) => ({
    ...role,
    order: index + 1,
    audience,
    handoffTo: index === allRoles.length - 1 ? 'human-owner' : allRoles[index + 1].id
  }));
}

function buildAcceptanceCriteria(domainConfig) {
  return unique([
    ...domainConfig.successCriteria,
    'Each role output can be reviewed without hidden assumptions.',
    'The final package identifies risks, open questions, and next actions.'
  ]);
}

function buildRunSequence(roles) {
  return roles.map((role) => ({
    roleId: role.id,
    stage: role.order,
    goal: role.mission,
    primaryOutputs: role.outputs
  }));
}

function buildTaskPack(options) {
  const task = String(options.task || '').trim();
  if (!task) {
    throw new Error('A task description is required.');
  }

  const inferredDomain = inferDomain(task);
  const domain = options.domain || inferredDomain;
  if (!supportedDomains.includes(domain)) {
    throw new Error(`Unsupported domain: ${domain}`);
  }

  const domainConfig = getDomainConfig(domain);
  const audience = options.audience || 'founder-operator';
  const constraints = unique([
    ...defaultConstraints(domain),
    ...parseCsv(options.constraints)
  ]);
  const extraDeliverables = parseCsv(options.deliverables);
  const roles = buildRoles(domainConfig, audience);
  const projectSlug = options.projectSlug || slugify(options.projectName || task);

  return {
    schemaVersion: '0.1.0',
    generatedAt: new Date().toISOString(),
    projectName: options.projectName || projectSlug,
    slug: projectSlug,
    sourceTask: task,
    audience,
    domain,
    inferredDomain,
    domainWasExplicit: Boolean(options.domain),
    objective: options.objective || task,
    complexity: inferComplexity(task, constraints),
    summary: domainConfig.summary,
    constraints,
    deliverables: unique([...domainConfig.deliverables, ...extraDeliverables]),
    acceptanceCriteria: buildAcceptanceCriteria(domainConfig),
    riskChecks: domainConfig.riskChecks,
    roles,
    runSequence: buildRunSequence(roles)
  };
}

function bulletList(items) {
  return items.map((item) => `- ${item}`).join('\n');
}

function renderRunbook(pack) {
  const roleBlocks = pack.roles.map((role) => [
    `### ${role.order}. ${role.title}`,
    '',
    role.mission,
    '',
    `Outputs: ${role.outputs.join(', ')}`,
    `Tool hints: ${role.toolHints.join(', ')}`,
    `Handoff to: ${role.handoffTo}`
  ].join('\n')).join('\n\n');

  return [
    `# ${pack.projectName} Runbook`,
    '',
    '## Objective',
    '',
    pack.objective,
    '',
    '## Domain',
    '',
    `- Domain: \`${pack.domain}\``,
    `- Audience: \`${pack.audience}\``,
    `- Complexity: \`${pack.complexity}\``,
    '',
    '## Deliverables',
    '',
    bulletList(pack.deliverables),
    '',
    '## Constraints',
    '',
    bulletList(pack.constraints),
    '',
    '## Role Plan',
    '',
    roleBlocks,
    '',
    '## Acceptance Criteria',
    '',
    bulletList(pack.acceptanceCriteria),
    '',
    '## Risk Gates',
    '',
    bulletList(pack.riskChecks),
    ''
  ].join('\n');
}

function renderRolePrompt(role, pack) {
  return [
    `# ${role.title}`,
    '',
    '## Mission',
    '',
    role.mission,
    '',
    '## Task Context',
    '',
    `- Project: \`${pack.projectName}\``,
    `- Objective: ${pack.objective}`,
    `- Domain: \`${pack.domain}\``,
    `- Audience: \`${pack.audience}\``,
    '',
    '## Required Outputs',
    '',
    bulletList(role.outputs),
    '',
    '## Constraints',
    '',
    bulletList(pack.constraints),
    '',
    '## Tool Hints',
    '',
    bulletList(role.toolHints),
    '',
    '## Done When',
    '',
    '- Outputs are complete and reviewable.',
    '- Open questions are explicit.',
    `- Handoff to \`${role.handoffTo}\` is clear.`,
    ''
  ].join('\n');
}

function ensureDirectory(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function ensureWritableOutput(outDir, force) {
  if (!fs.existsSync(outDir)) {
    return;
  }

  const entries = fs.readdirSync(outDir).filter((entry) => !entry.startsWith('.git'));
  if (entries.length > 0 && !force) {
    throw new Error(`Output directory is not empty: ${outDir}. Re-run with --force to overwrite generated files.`);
  }
}

function writeFile(targetPath, content) {
  ensureDirectory(path.dirname(targetPath));
  fs.writeFileSync(targetPath, content);
}

function writeTaskPack(pack, outDir, options = {}) {
  const force = Boolean(options.force);
  ensureDirectory(outDir);
  ensureWritableOutput(outDir, force);

  const promptDir = path.join(outDir, 'prompts');
  const subagentDir = path.join(promptDir, 'subagents');
  ensureDirectory(subagentDir);

  const files = [];
  const taskPackPath = path.join(outDir, 'task-pack.json');
  writeFile(taskPackPath, `${JSON.stringify(pack, null, 2)}\n`);
  files.push(taskPackPath);

  const runbookPath = path.join(outDir, 'runbook.md');
  writeFile(runbookPath, `${renderRunbook(pack)}\n`);
  files.push(runbookPath);

  const orchestrator = pack.roles.find((role) => role.id === 'orchestrator') || pack.roles[0];
  const orchestratorPath = path.join(promptDir, 'orchestrator.md');
  writeFile(orchestratorPath, `${renderRolePrompt(orchestrator, pack)}\n`);
  files.push(orchestratorPath);

  pack.roles
    .filter((role) => role.id !== orchestrator.id)
    .forEach((role) => {
      const rolePath = path.join(subagentDir, `${role.id}.md`);
      writeFile(rolePath, `${renderRolePrompt(role, pack)}\n`);
      files.push(rolePath);
    });

  return files;
}

module.exports = {
  buildTaskPack,
  parseCsv,
  renderRolePrompt,
  renderRunbook,
  slugify,
  titleCase,
  writeTaskPack
};
