# Canary Shipper

Canary Shipper coordinates progressive rollouts (canary and batch) for Kubernetes and Helm workloads. It adds preflight checks, rollout pacing, and rollback hooks while staying lightweight enough to drop into existing pipelines.

## Why
- Ship changes gradually with guardrails instead of all-or-nothing deploys.
- Detect regressions early via health signals and automated rollback triggers.
- Keep configuration portable across clusters and release types.

## Features
- Progressive rollout: canary then batch promotion with configurable steps.
- Preflight checks: config validation, image/tag validation, and basic drift detection.
- Providers: Kubernetes and Helm hooks with a shared interface.
- Observability: structured logging and a minimal metrics facade.
- Safety rails: stop conditions on health degradation; rollback hooks.

## Project Structure
```
canary-shipper/
  configs/
    sample.yaml
  docs/
    ARCHITECTURE.md
    OPERATIONS.md
  src/
    core/
      controller.ts
      canary-runner.ts
    providers/
      kubernetes-provider.ts
      helm-provider.ts
    utils/
      logger.ts
      metrics.ts
    config.ts
    index.ts
    types.ts
  package.json
  tsconfig.json
```

## Getting Started
1) Install deps: `npm install`
2) Set `CANARY_CONFIG=/path/to/config.yaml`
3) Run a dry run: `npm start -- --env staging --revision abc123 --dry-run`
4) Run a canary rollout: `npm start -- --env prod --revision def456`

## Testing
```
npm test
```

## License
MIT



