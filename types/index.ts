export type IntegrationStatus = 'active' | 'inactive' | 'error' | 'syncing';

export interface IntegrationConfig {
  id: string;
  name: string;
  provider: 'google' | 'aws' | 'stripe' | 'notion' | 'slack' | 'openai' | 'gemini' | string;
  apiKey?: string;
  oauthToken?: string;
  webhookUrl?: string;
  status: IntegrationStatus;
  lastSync: string;
}

export interface AgentNode {
  id: string;
  role: 'Strategist' | 'Execution' | 'Optimizer';
  status: 'idle' | 'processing' | 'learning';
  cpuUsage: number;
}

export interface Blueprint {
  id: string;
  name: string;
  targetResults: string[];
  complexity: 'low' | 'med' | 'high';
}

export interface SystemState {
  coreVersion: string;
  uptime: number;
  activeIntegrations: number;
  securityLevel: 'AES-256' | 'QUANTUM-1';
}
