# Command Reference

## Generate a pack

```bash
node src/cli.js init \
  --task "Launch a support copilot for Shopify stores" \
  --domain customer-support \
  --out ./examples/shopify-support-pack \
  --force
```

## List supported domains

```bash
node src/cli.js --list-domains
```

## Output Structure

- `task-pack.json`
- `runbook.md`
- `prompts/orchestrator.md`
- `prompts/subagents/*.md`

## Intended Use

Use this tool before runtime implementation work starts:
- clarify scope
- define roles
- expose handoffs
- lock review gates
