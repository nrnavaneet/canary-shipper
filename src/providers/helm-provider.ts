import { Provider } from "../types";
import { logger } from "../utils/logger";

export class HelmProvider implements Provider {
  constructor(
    private readonly chartPath: string,
    private readonly releaseName: string,
    private readonly namespace: string,
    private readonly valuesFile?: string,
  ) {}

  async diff(revision: string): Promise<string> {
    logger.debug("helm diff stub", { revision, release: this.releaseName, chart: this.chartPath });
    return "helm diff not implemented";
  }

  async apply(revision: string, percent?: number): Promise<void> {
    logger.info("Helm upgrade/install", {
      revision,
      release: this.releaseName,
      chart: this.chartPath,
      namespace: this.namespace,
      valuesFile: this.valuesFile,
      percent,
    });
    // TODO: add chart lint/verify before apply to catch drift and bad values.
  }

  async rollback(revision: string): Promise<void> {
    // TODO: implement Helm rollback parity with Kubernetes (select revision, handle failures).
    logger.warn("Helm rollback stub", { revision, release: this.releaseName, namespace: this.namespace });
  }
}



