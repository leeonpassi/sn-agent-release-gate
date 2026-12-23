# Agent Release Gate Live

Check observed tool use and evidence before recording a release recommendation.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-agent-release-gate/releases/download/live-v1.0.0/x_snc_wf_gate.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Agent Release Gate → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Agent Release Gate

[![Verify](https://github.com/leeonpassi/sn-agent-release-gate/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-agent-release-gate/actions/workflows/check.yml)

Replay agent traces against read-only evidence tools and block forbidden actions, lost coverage and unsupported references.

## Instance integrations

**Version 0.2.1** adds a [native MCP Server Console registration](INTEGRATIONS.md#native-mcp-server-console) for owner-only decision lookups. The scoped ZIP and the instance registration are separate deployment steps. OAuth client validation remains open.

[Integration guide](INTEGRATIONS.md) · [Instance test](instance_test.py) · [Fluent agent and workflow](servicenow/src/fluent/workflow.now.ts)

The **Agent Release Gate Verification** workflow delegates to a read-only AI Agent Studio script tool. Authenticated MCP clients can invoke the scoped evaluator at `/api/x_snc_lp_gate/release_checks/mcp`. The optional Workflow Data Fabric adapter requires a steward-approved projection. No external warehouse, customer data or secret is packaged.

## Try the decision

Open `/x_snc_lp_gate_workbench.do` on your installed instance. The React page evaluates synthetic inputs locally and keeps ten results in memory. It never approves a run. Use [the sample](sample.json) in the workbench or API.

### Try the workbench

Start with **Unauthorized write**. Change the INC2 action to **Look up runbook**. Both actions now pass, making the trace eligible for review. Select **Lost coverage** to see why a valid call still fails the release check when INC1 disappears.

The recommendation updates immediately. Use **Recent comparisons** to revisit an input or **Advanced** to apply custom JSON. **Save simulation** creates a separate ServiceNow snapshot. It never executes the proposed business action.

Run `node tools.mjs` for the standalone line-delimited MCP stdio fixture, or `docker compose run --rm -T decision node tools.mjs`. It supports initialize, ping, tools/list and tools/call for case_evidence and runbook_lookup on INC1 through INC40. The evaluator imports the same lookup directly. The separate scoped Studio assistant runs the same decision logic. Production requires trusted signed baseline traces, authenticated tool transport and independent access policy. No deployment is executed.

## Architecture

```mermaid
flowchart LR
  A[React preview] --> B[Browser policy]
  A -->|Manual submission| C[Scoped request]
  C --> D{Enabled?}
  D -->|No| E[Held]
  D -->|Yes| F[Async REST]
  F --> G[Decision API]
  G --> H[(SQLite WAL)]
  I[Reviewer] -->|Replay and digest check| H
  H --> J[Local outbox]
```

The preview runs locally. Save simulation executes the scoped server policy and persists an instance snapshot. The standalone container has a separate ledger. Read [policy](policy.mjs), [ledger and API](service.mjs), [Fluent records](servicenow/src/fluent/workflow.now.ts) and [operations](OPERATIONS.md). The SDK adapter derives from [Change Review](https://github.com/leeonpassi/sn-change-review).

## Local verification

Use Node 24 and Docker Compose v2. Run from the repository root.

```sh
node --test test.mjs
node init.mjs
docker compose up --build --wait
node smoke.mjs
docker compose down
```

The API binds to 127.0.0.1:8313. Smoke submits sample-v1 and checks the replay. The named volume survives restart. Use a fresh ID for changed input.

## Build the scoped package

```sh
cd servicenow
npm ci
npm run build
npx --no-install now-sdk pack
```

CI publishes the ZIP under Actions artifacts. To install on an authorized development instance, configure a private SDK alias and run `npx --no-install now-sdk install --auth YOUR_ALIAS` from servicenow. Keep generated Fluent keys under version control. Never commit credentials or build outputs.
