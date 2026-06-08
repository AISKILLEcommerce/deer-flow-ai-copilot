const DOMAIN_CONFIGS = {
  'ai-copilot': {
    keywords: ['ai copilot', 'assistant', 'agent', 'workflow', 'reasoning', 'automation'],
    summary: 'AI copilots and agent workflows',
    deliverables: [
      'task-pack.json',
      'runbook.md',
      'role prompts',
      'handoff rules',
      'acceptance checklist'
    ],
    successCriteria: [
      'The workflow has clear stage boundaries.',
      'Every role has explicit outputs and review conditions.',
      'Human approval gates are defined before launch.'
    ],
    riskChecks: [
      'Prompt scope is too broad for the first release.',
      'Tooling assumptions are implicit instead of explicit.',
      'No fallback path exists when a sub-agent fails.'
    ],
    specialistRoles: [
      {
        id: 'workflow-architect',
        title: 'Workflow Architect',
        mission: 'Turn the request into a staged copilot workflow with clear handoffs and checkpoints.',
        outputs: ['workflow map', 'stage goals', 'handoff notes'],
        toolHints: ['planning', 'diagramming', 'artifact review']
      },
      {
        id: 'tooling-planner',
        title: 'Tooling Planner',
        mission: 'Define the minimum tool surface and integration boundaries for the first release.',
        outputs: ['tool inventory', 'integration boundaries', 'dependency warnings'],
        toolHints: ['api inventory', 'sandbox assumptions', 'integration review']
      }
    ]
  },
  'customer-support': {
    keywords: ['support', 'ticket', 'helpdesk', 'customer', 'inbox', 'triage'],
    summary: 'Customer support copilots and ticket workflows',
    deliverables: [
      'triage rules',
      'reply drafting prompts',
      'escalation runbook',
      'qa checklist'
    ],
    successCriteria: [
      'Ticket categories are explicit.',
      'Escalation conditions are human-readable.',
      'Response quality checks are built into the runbook.'
    ],
    riskChecks: [
      'PII handling is undefined.',
      'Escalation criteria are vague.',
      'Brand voice instructions are missing.'
    ],
    specialistRoles: [
      {
        id: 'support-strategist',
        title: 'Support Strategist',
        mission: 'Define triage categories, escalation rules, and response quality criteria.',
        outputs: ['triage matrix', 'sla guardrails', 'reply style notes'],
        toolHints: ['policy review', 'faq mapping', 'conversation review']
      }
    ]
  },
  'ecommerce-selection': {
    keywords: ['ecommerce', 'marketplace', 'shop', 'product research', 'selection', 'sku'],
    summary: 'Ecommerce product research and selection systems',
    deliverables: [
      'selection rubric',
      'competitor scan template',
      'margin checklist',
      'launch decision memo'
    ],
    successCriteria: [
      'Selection criteria are weighted.',
      'Margin assumptions are visible.',
      'Compliance checks are not skipped.'
    ],
    riskChecks: [
      'Demand checks rely on one data source.',
      'Margin math is incomplete.',
      'Compliance screening is missing.'
    ],
    specialistRoles: [
      {
        id: 'market-analyst',
        title: 'Market Analyst',
        mission: 'Translate the request into a measurable product-selection rubric.',
        outputs: ['selection scorecard', 'competitor notes', 'risk flags'],
        toolHints: ['trend scan', 'competitor table', 'margin review']
      }
    ]
  },
  'listing-optimization': {
    keywords: ['listing', 'seo', 'catalog', 'feed', 'title', 'bullet'],
    summary: 'Marketplace listing optimization',
    deliverables: [
      'listing rewrite brief',
      'attribute checklist',
      'content test plan',
      'qa checklist'
    ],
    successCriteria: [
      'Listing outputs map to a clear keyword plan.',
      'Claims are evidence-backed.',
      'Formatting rules are platform-aware.'
    ],
    riskChecks: [
      'Keyword stuffing harms readability.',
      'Platform rules are not reflected in the prompts.',
      'Variant logic is inconsistent.'
    ],
    specialistRoles: [
      {
        id: 'catalog-editor',
        title: 'Catalog Editor',
        mission: 'Structure title, bullets, attributes, and media notes for the target marketplace.',
        outputs: ['listing brief', 'attribute matrix', 'qa notes'],
        toolHints: ['keyword map', 'platform rules', 'catalog review']
      }
    ]
  },
  'finance-dashboard': {
    keywords: ['finance', 'cash flow', 'dashboard', 'pnl', 'accounting', 'reporting'],
    summary: 'Finance dashboards and reporting workflows',
    deliverables: [
      'metric map',
      'data-source plan',
      'variance review checklist',
      'stakeholder summary template'
    ],
    successCriteria: [
      'Metric definitions are explicit.',
      'Data-source ownership is clear.',
      'Exception handling is included.'
    ],
    riskChecks: [
      'Metrics are ambiguous.',
      'Data freshness is undefined.',
      'Variance handling lacks ownership.'
    ],
    specialistRoles: [
      {
        id: 'metrics-analyst',
        title: 'Metrics Analyst',
        mission: 'Define the reporting structure and metric dependencies for the dashboard.',
        outputs: ['metric dictionary', 'source map', 'review cadence'],
        toolHints: ['spreadsheet audit', 'schema review', 'variance review']
      }
    ]
  },
  'research-summary': {
    keywords: ['research', 'summary', 'report', 'insight', 'brief', 'analysis'],
    summary: 'Research summarization and insight extraction',
    deliverables: [
      'research brief',
      'source capture template',
      'insight ladder',
      'decision memo'
    ],
    successCriteria: [
      'The pack separates facts, inferences, and open questions.',
      'Source quality is scored.',
      'Decision outputs are concise and actionable.'
    ],
    riskChecks: [
      'Weak sources get equal weight.',
      'Open questions are hidden inside the summary.',
      'The memo lacks a decision threshold.'
    ],
    specialistRoles: [
      {
        id: 'insight-editor',
        title: 'Insight Editor',
        mission: 'Shape raw findings into a decision-ready summary with explicit uncertainty.',
        outputs: ['insight ladder', 'decision memo', 'open question list'],
        toolHints: ['source scoring', 'evidence synthesis', 'editorial review']
      }
    ]
  },
  'data-conversion': {
    keywords: ['convert', 'parser', 'transform', 'migration', 'etl', 'mapping'],
    summary: 'Data conversion and transformation tasks',
    deliverables: [
      'mapping spec',
      'transform checklist',
      'validation rules',
      'rollback notes'
    ],
    successCriteria: [
      'Input and output schemas are explicit.',
      'Validation rules are machine-checkable.',
      'Rollback conditions are documented.'
    ],
    riskChecks: [
      'Schema assumptions are hidden.',
      'Validation misses edge cases.',
      'Rollback is not defined.'
    ],
    specialistRoles: [
      {
        id: 'schema-mapper',
        title: 'Schema Mapper',
        mission: 'Define field mappings, transformations, and validation rules.',
        outputs: ['mapping table', 'transform notes', 'validation matrix'],
        toolHints: ['schema diff', 'sample records', 'validation scripts']
      }
    ]
  },
  'ci-cd-enhancement': {
    keywords: ['ci', 'cd', 'pipeline', 'release', 'deploy', 'build'],
    summary: 'CI/CD and release automation improvements',
    deliverables: [
      'pipeline design',
      'release checklist',
      'rollback plan',
      'monitoring hooks'
    ],
    successCriteria: [
      'Build and release stages are separated.',
      'Rollback paths are clear.',
      'Observability hooks are included.'
    ],
    riskChecks: [
      'Pipeline secrets are assumed.',
      'Release rollback is untested.',
      'Monitoring hooks are absent.'
    ],
    specialistRoles: [
      {
        id: 'release-engineer',
        title: 'Release Engineer',
        mission: 'Define a safe delivery path with explicit rollback and validation steps.',
        outputs: ['release flow', 'rollback plan', 'validation checklist'],
        toolHints: ['pipeline review', 'artifact promotion', 'environment checks']
      }
    ]
  },
  'monitoring-dashboard': {
    keywords: ['monitoring', 'observability', 'metrics', 'logging', 'alerting', 'uptime'],
    summary: 'Monitoring dashboards and observability workflows',
    deliverables: [
      'metric hierarchy',
      'alert policy notes',
      'operator handoff',
      'incident checklist'
    ],
    successCriteria: [
      'Metric priorities are explicit.',
      'Alert ownership is assigned.',
      'Incident triage steps are included.'
    ],
    riskChecks: [
      'Noise-heavy alerts are accepted by default.',
      'Dashboards lack operator context.',
      'No incident review cadence is defined.'
    ],
    specialistRoles: [
      {
        id: 'observability-lead',
        title: 'Observability Lead',
        mission: 'Prioritize metrics, alerts, and operator context for the monitoring surface.',
        outputs: ['metric priority list', 'alert tuning notes', 'incident checklist'],
        toolHints: ['metric review', 'alert tuning', 'incident analysis']
      }
    ]
  },
  'deployment-tool': {
    keywords: ['deployment', 'docker', 'kubernetes', 'hosting', 'self-host', 'infra'],
    summary: 'Deployment helpers and self-host tooling',
    deliverables: [
      'deployment checklist',
      'environment matrix',
      'rollback playbook',
      'ops handoff'
    ],
    successCriteria: [
      'Environment assumptions are explicit.',
      'Rollback is practical.',
      'Security-sensitive defaults are called out.'
    ],
    riskChecks: [
      'Environment prerequisites are incomplete.',
      'Security defaults are unsafe.',
      'Operator handoff is missing.'
    ],
    specialistRoles: [
      {
        id: 'deployment-operator',
        title: 'Deployment Operator',
        mission: 'Map prerequisites, environment choices, and rollback conditions for the release.',
        outputs: ['environment matrix', 'deployment checklist', 'rollback notes'],
        toolHints: ['docker review', 'infra audit', 'operator handoff']
      }
    ]
  }
};

const FALLBACK_DOMAIN = 'ai-copilot';

function normalize(input) {
  return String(input || '').toLowerCase();
}

function inferDomain(taskText) {
  const text = normalize(taskText);
  let winner = FALLBACK_DOMAIN;
  let bestScore = -1;

  Object.entries(DOMAIN_CONFIGS).forEach(([domain, config]) => {
    let score = 0;
    config.keywords.forEach((keyword) => {
      if (text.includes(keyword)) {
        score += keyword.includes(' ') ? 2 : 1;
      }
    });

    if (score > bestScore) {
      bestScore = score;
      winner = domain;
    }
  });

  return winner;
}

function getDomainConfig(domain) {
  return DOMAIN_CONFIGS[domain] || DOMAIN_CONFIGS[FALLBACK_DOMAIN];
}

module.exports = {
  DOMAIN_CONFIGS,
  FALLBACK_DOMAIN,
  getDomainConfig,
  inferDomain,
  supportedDomains: Object.keys(DOMAIN_CONFIGS)
};
