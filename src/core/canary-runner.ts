import { AppConfig, EnvironmentConfig, Provider } from "../types";
import { logger } from "../utils/logger";
import { metrics } from "../utils/metrics";

export class CanaryRunner {
  constructor(
    private readonly config: AppConfig,
    private readonly provider: Provider,
    private readonly env: EnvironmentConfig,
  ) {}

  async execute(revision: string, dryRun: boolean): Promise<void> {
    const rollout = this.env.rollout;
    const steps = this.buildSteps(rollout);

    for (const step of steps) {
      logger.info("Applying step", { env: this.env.name, revision, percent: step });
      metrics.increment("canary.step.start", { env: this.env.name, percent: String(step) });
      if (!dryRun) {
        await this.provider.apply(revision, step);
      }
      // TODO: implement per-step health evaluation before promotion; block or rollback on failure.
      metrics.increment("canary.step.complete", { env: this.env.name, percent: String(step) });
    }
  }

  private buildSteps(rollout: EnvironmentConfig["rollout"]): number[] {
    const steps: number[] = [];
    if (rollout.canaryPercent) steps.push(rollout.canaryPercent);
    const batch = rollout.batchPercent || 0;
    const maxBatches = rollout.maxBatches || 0;
    for (let i = 0; i < maxBatches; i += 1) {
      steps.push(batch);
    }
    return steps;
  }
}



