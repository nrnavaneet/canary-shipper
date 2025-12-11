import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import { AppConfig, EnvironmentConfig, ProviderConfig } from "./types";

function assertEnvironment(env: EnvironmentConfig): void {
  if (!env.name) throw new Error("Environment name is required");
  if (!env.provider) throw new Error(`Missing provider for environment ${env.name}`);
  if (!env.rollout) throw new Error(`Missing rollout config for environment ${env.name}`);
}

function assertProvider(name: string, provider: ProviderConfig): void {
  if (!provider.type) throw new Error(`Provider type is required for ${name}`);
  if (provider.type === "helm" && !provider.chartPath) {
    throw new Error(`Helm provider for ${name} requires chartPath`);
  }
  if (provider.type === "kubernetes" && !provider.kubeContext) {
    throw new Error(`Kubernetes provider for ${name} requires kubeContext`);
  }
}

export function loadConfig(): AppConfig {
  const configPath = process.env.CANARY_CONFIG;
  if (!configPath) throw new Error("CANARY_CONFIG is not set");

  const absolute = path.isAbsolute(configPath) ? configPath : path.join(process.cwd(), configPath);
  const raw = fs.readFileSync(absolute, "utf8");
  const parsed = yaml.load(raw) as AppConfig;

  if (!parsed.environments || parsed.environments.length === 0) {
    throw new Error("At least one environment must be configured");
  }
  parsed.environments.forEach(assertEnvironment);

  if (!parsed.providers) throw new Error("providers section is required");
  parsed.environments.forEach((env) => {
    const provider = parsed.providers[env.provider];
    if (!provider) throw new Error(`Missing provider config for environment ${env.name}`);
    assertProvider(env.provider, provider);
  });

  parsed.policies = parsed.policies || {};
  return parsed;
}



