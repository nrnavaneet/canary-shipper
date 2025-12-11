# Operations Guide

## Running
- Set `CANARY_CONFIG` to a YAML file defining environments, providers, and rollout policy.
- Use `--dry-run` to simulate without applying changes.
- Set `LOG_LEVEL=debug` for verbose traces during canary evaluation.

## Deploying
- Run as a CLI in your existing CD pipeline or as a small service.
- Keep cluster credentials external (kubeconfig via env/volume); avoid embedding secrets in config.
- Canary steps should be short for faster feedback; tune step durations per env.

## Operational Notes
- Concurrency: Each controller run is single-threaded; multi-run coordination is not built-in.
- Rollbacks: Kubernetes rollback is scaffolded; Helm rollback is stubbed (see provider TODO).
- Canary health: Per-step health evaluation is TODO in `canary-runner.ts`—fill this before relying on automated promotions.
- Metrics: The exporter is a placeholder in `utils/metrics.ts`; replace with a real sink for SLOs.

## Troubleshooting
- Stuck canary: ensure health checks return in time; add timeouts to probes.
- Missing rollbacks: implement the Helm rollback TODO if using Helm targets.
- Silent runs: raise LOG_LEVEL or wire the metrics sink to observe counters.



