import { Provider } from "../types";
import { logger } from "../utils/logger";

export class KubernetesProvider implements Provider {
  constructor(private readonly namespace: string, private readonly kubeContext: string) {}

  async diff(revision: string): Promise<string> {
    logger.debug("kubectl diff stub", { revision, namespace: this.namespace, ctx: this.kubeContext });
    return "diff not implemented";
  }

  async apply(revision: string, percent?: number): Promise<void> {
    logger.info("Applying rollout to Kubernetes", {
      revision,
      namespace: this.namespace,
      ctx: this.kubeContext,
      percent,
    });
  }

  async rollback(revision: string): Promise<void> {
    logger.warn("Kubernetes rollback stub", { revision, namespace: this.namespace, ctx: this.kubeContext });
  }
}



