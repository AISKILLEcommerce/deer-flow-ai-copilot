# deer-flow-ai-copilot

Generate DeerFlow-style multi-agent task packs, role prompts, and runbooks from a single business request.

`deer-flow-ai-copilot` is a narrow standalone utility inspired by [bytedance/deer-flow](https://github.com/bytedance/deer-flow). Instead of shipping a full agent runtime, it focuses on one high-value layer: turning a messy request into a structured execution pack that founder-operators and builders can review before implementation starts.

## What It Generates

- `task-pack.json`
- `runbook.md`
- `prompts/orchestrator.md`
- `prompts/subagents/*.md`

The output is designed to answer:
- what the objective is
- which roles should participate
- what each role must hand off
- where the review gates and risk checks are

## Why This Exists

Most AI-copilot projects fail early because the request is too broad, roles are vague, and nobody writes the handoff rules down. This tool makes the planning layer explicit before people start wiring models, tools, and runtime infrastructure together.

## Supported Domains

- `ai-copilot`
- `customer-support`
- `ecommerce-selection`
- `listing-optimization`
- `finance-dashboard`
- `research-summary`
- `data-conversion`
- `ci-cd-enhancement`
- `monitoring-dashboard`
- `deployment-tool`

## Quick Start

```bash
npm install
node src/cli.js init \
  --task "Launch a support copilot for Shopify stores that triages tickets and drafts bilingual replies" \
  --domain customer-support \
  --out ./examples/shopify-support-pack \
  --force
```

## Example Commands

```bash
node src/cli.js --list-domains

node src/cli.js init \
  --task "Build an AI copilot that reviews marketplace listings before launch" \
  --domain listing-optimization \
  --constraints "Keep v1 narrow, require human sign-off before publishing" \
  --out ./examples/listing-review-pack \
  --force
```

## Output Structure

```text
examples/shopify-support-pack/
  task-pack.json
  runbook.md
  prompts/
    orchestrator.md
    subagents/
      researcher.md
      builder.md
      reviewer.md
      support-strategist.md
```

## Repository Layout

- `src/cli.js`: command-line entrypoint
- `src/generator.js`: task-pack and prompt generation logic
- `src/domains.js`: domain templates and inference rules
- `tests/`: Node test coverage
- `docs/command-reference.md`: usage notes
- `UPSTREAM.md`: source inspiration and scope boundary

## Validation

```bash
npm test
```

## Upstream Inspiration

This repository is inspired by DeerFlow's multi-agent framing, but it does **not** package the DeerFlow runtime. See [UPSTREAM.md](./UPSTREAM.md).

## License

MIT
