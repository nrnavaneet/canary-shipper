# Architecture

Canary Shipper coordinates progressive rollouts using a small control loop. It integrates with Kubernetes/Helm providers and runs health gating between steps.

## Components
- **Controller**: Orchestrates preflight checks, canary steps, promotions, and rollback hooks.
- **Canary Runner**: Drives stepwise rollout and evaluates health between steps.
- **Providers**: Implement apply/diff/rollback for Kubernetes and Helm.
- **Config Loader**: Parses YAML config and validates environment/provider settings.
- **Metrics/Logging**: Lightweight utilities to emit structured logs and counters (sink is pluggable).

## Flow (happy path)
1. Load config (YAML) via `config.ts`, select environment/provider.
2. Controller validates config and preflight (basic drift/tag checks).
3. Canary Runner applies the canary slice, waits for health, then promotes batches.
4. On success, rollout completes; on degradation, rollback hooks trigger provider rollback.

## Gaps / Future Work
- Canary step health gating needs concrete checks beyond the current TODO in `canary-runner.ts`.
- Rollback policy for partial promotions is stubbed in `controller.ts`.
- Helm rollback/status parity with Kubernetes is incomplete; see `helm-provider.ts`.
- Metrics sink is a placeholder; connect to Prometheus/OpenTelemetry as needed.



