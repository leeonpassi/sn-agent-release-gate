# Agent Release Gate · Now Assist

**AI release manager** — A release owner needs evidence for a rollout discussion. Select a candidate execution and compare up to ten recent outcomes before asking for a risk memo.

[Download the update set](https://github.com/leeonpassi/sn-agent-release-gate/releases/download/agentic-v2.0.0/x_snc_ai_gate.xml) · [SHA-256](https://github.com/leeonpassi/sn-agent-release-gate/releases/download/agentic-v2.0.0/SHA256SUMS)

## Your workflow

Open **Agent Release Gate AI → Agent workspace**. Determine whether recent agent executions justify advancing to a release review. Cite failures and missing coverage without claiming approval. The native AI agent reads evidence from ServiceNow and stores a briefing for human review.

[Install and run](agentic/README.md) · [Agent and tools](agentic/src/fluent/workflow.now.ts) · [Workspace](agentic/src/client/page.js)

**Required data** — Completed agentic workflows. The latest update set uses its own scope and replaces the manual assessment experience for new installations. Earlier versions remain separate.
