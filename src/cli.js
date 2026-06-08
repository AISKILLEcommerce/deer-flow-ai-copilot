#!/usr/bin/env node

const path = require('path');
const { buildTaskPack, titleCase, writeTaskPack } = require('./generator');
const { supportedDomains } = require('./domains');

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith('--')) {
      continue;
    }

    const key = token.slice(2);
    const next = argv[index + 1];
    if (!next || next.startsWith('--')) {
      args[key] = true;
      continue;
    }

    args[key] = next;
    index += 1;
  }

  return args;
}

function printHelp() {
  console.log(`
deer-flow-ai-copilot

Generate a DeerFlow-style task pack from one business request.

Usage:
  deer-flow-ai-copilot init --task "Launch a support copilot for Shopify stores"
  deer-flow-ai-copilot init --task "Build a research workflow" --domain research-summary --out ./examples/research-pack
  deer-flow-ai-copilot --list-domains

Options:
  --task           Required task description
  --domain         Optional domain override
  --audience       Optional audience label
  --constraints    Optional comma-separated constraints
  --deliverables   Optional comma-separated deliverables
  --objective      Optional explicit objective
  --project-name   Optional repo or package name
  --out            Output directory
  --force          Overwrite generated files in the target directory
  --list-domains   Print supported domains
  --help           Show this help
`);
}

function printDomains() {
  console.log('Supported domains:');
  supportedDomains.forEach((domain) => {
    console.log(`- ${domain}`);
  });
}

function runInit(args) {
  if (!args.task) {
    throw new Error('Missing required --task argument.');
  }

  const pack = buildTaskPack({
    task: args.task,
    domain: args.domain,
    audience: args.audience,
    constraints: args.constraints,
    deliverables: args.deliverables,
    objective: args.objective,
    projectName: args['project-name']
  });

  const outDir = args.out
    ? path.resolve(args.out)
    : path.resolve(process.cwd(), pack.projectName || 'task-pack');

  const written = writeTaskPack(pack, outDir, { force: args.force === true });

  console.log(`Generated pack for ${titleCase(pack.domain)}.`);
  console.log(`Output directory: ${outDir}`);
  written.forEach((filePath) => {
    console.log(`- ${filePath}`);
  });
}

function main() {
  const argv = process.argv.slice(2);
  const command = argv[0] && !argv[0].startsWith('--') ? argv[0] : 'init';
  const args = parseArgs(command === 'init' ? argv : argv.slice(1));

  if (args.help) {
    printHelp();
    return;
  }

  if (args['list-domains']) {
    printDomains();
    return;
  }

  if (command === 'init') {
    runInit(args);
    return;
  }

  throw new Error(`Unsupported command: ${command}`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
