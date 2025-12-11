import { AppConfig, EnvironmentConfig, Provider } from "../types";
import { logger } from "../utils/logger";
import { CanaryRunner } from "./canary-runner";

export class Controller {
  constructor(
    private readonly config: AppConfig,
    private readonly provider: Provider,
    private readonly env: EnvironmentConfig,
  ) {}

  async run(revision: string, dryRun: boolean): Promise<void> {
    logger.info("Starting rollout", { env: this.env.name, revision, dryRun });
    // TODO: implement rollback policy for partial promotions (decide cutoff, signals).
    const runner = new CanaryRunner(this.config, this.provider, this.env);
    await runner.execute(revision, dryRun);
    logger.info("Rollout complete", { env: this.env.name, revision });
  }
}



