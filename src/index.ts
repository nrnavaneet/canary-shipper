import { loadConfig } from "./config";
import { logger } from "./utils/logger";
import { Controller } from "./core/controller";
import { AppConfig, EnvironmentConfig, Provider } from "./types";
import { KubernetesProvider } from "./providers/kubernetes-provider";
import { HelmProvider } from "./providers/helm-provider";

interface CliArgs {
  env: string;
  revision: string;
  dryRun: boolean;
}

function parseArgs(argv: string[]): CliArgs {
  const args: Record<string, string | boolean> = {};
  argv.forEach((arg, idx) => {
    if (arg.startsWith("--")) {
      const key = arg.replace("--", "");
      const next = argv[idx + 1];
      if (next && !next.startsWith("--")) {
        args[key] = next;
      } else {
        args[key] = true;
      }
    }
  });
  const env = (args.env as string) || "";
  const revision = (args.revision as string) || "";
  const dryRun = Boolean(args["dry-run"] || args.dryRun);
  if (!env) throw new Error("Missing --env");
  if (!revision) throw new Error("Missing --revision");
  return { env, revision, dryRun };
}

function createProvider(env: EnvironmentConfig, config: AppConfig): Provider {
  const providerCfg = config.providers[env.provider];
  if (!providerCfg) throw new Error(`Missing provider config ${env.provider}`);
  if (providerCfg.type === "kubernetes") {
    return new KubernetesProvider(env.namespace, providerCfg.kubeContext || "");
  }
  if (providerCfg.type === "helm") {
    return new HelmProvider(
      providerCfg.chartPath || "",
      providerCfg.releaseName || env.name,
      env.namespace,
      providerCfg.valuesFile,
    );
  }
  throw new Error(`Unknown provider type for ${env.provider}`);
}

async function main(): Promise<void> {
  try {
    const args = parseArgs(process.argv.slice(2));
    const config = loadConfig();
    const env = config.environments.find((e) => e.name === args.env);
    if (!env) throw new Error(`Environment ${args.env} not configured`);

    const provider = createProvider(env, config);
    const controller = new Controller(config, provider, env);
    await controller.run(args.revision, args.dryRun);
  } catch (err) {
    const error = err as Error;
    logger.error("Run failed", { error: error.message });
    process.exitCode = 1;
  }
}

void main();



