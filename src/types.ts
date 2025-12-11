export type EnvironmentName = string;

export interface RolloutPolicy {
  strategy: "canary" | "batch";
  canaryPercent?: number;
  batchPercent?: number;
  maxBatches?: number;
  stepTimeoutSeconds?: number;
}

export interface EnvironmentConfig {
  name: EnvironmentName;
  provider: string;
  namespace: string;
  rollout: RolloutPolicy;
}

export interface ProviderConfig {
  type: "kubernetes" | "helm";
  kubeContext?: string;
  chartPath?: string;
  releaseName?: string;
  valuesFile?: string;
  namespace?: string;
}

export interface PoliciesConfig {
  driftCheck?: boolean;
  requireSignedImages?: boolean;
}

export interface AppConfig {
  environments: EnvironmentConfig[];
  providers: Record<string, ProviderConfig>;
  policies: PoliciesConfig;
}

export interface Provider {
  diff(revision: string): Promise<string>;
  apply(revision: string, percent?: number): Promise<void>;
  rollback?(revision: string): Promise<void>;
}



