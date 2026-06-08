# launch-a-support-copilot-for-shopify-stores-that-triages-tic Runbook

## Objective

Launch a support copilot for Shopify stores that triages tickets and drafts bilingual replies

## Domain

- Domain: `customer-support`
- Audience: `founder-operator`
- Complexity: `low`

## Deliverables

- triage rules
- reply drafting prompts
- escalation runbook
- qa checklist

## Constraints

- Keep the first release narrow and testable.
- Expose human approval gates before public release.
- Do not leak customer data in prompts or logs.

## Role Plan

### 1. Orchestrator

Own sequencing, scope control, handoffs, and final acceptance checks.

Outputs: execution order, handoff notes, decision log
Tool hints: planning, memory, artifact review
Handoff to: researcher

### 2. Researcher

Collect the minimum evidence required to support the plan and expose uncertainty.

Outputs: source notes, evidence summary, open questions
Tool hints: web research, source capture, fact extraction
Handoff to: builder

### 3. Builder

Translate the plan into concrete deliverables, implementation notes, or assets.

Outputs: draft deliverables, implementation notes, handoff package
Tool hints: artifact creation, structured writing, file output
Handoff to: reviewer

### 4. Reviewer

Challenge gaps, verify acceptance criteria, and enforce release quality.

Outputs: review findings, quality checklist, release recommendation
Tool hints: checklist review, diff review, risk review
Handoff to: support-strategist

### 5. Support Strategist

Define triage categories, escalation rules, and response quality criteria.

Outputs: triage matrix, sla guardrails, reply style notes
Tool hints: policy review, faq mapping, conversation review
Handoff to: human-owner

## Acceptance Criteria

- Ticket categories are explicit.
- Escalation conditions are human-readable.
- Response quality checks are built into the runbook.
- Each role output can be reviewed without hidden assumptions.
- The final package identifies risks, open questions, and next actions.

## Risk Gates

- PII handling is undefined.
- Escalation criteria are vague.
- Brand voice instructions are missing.

