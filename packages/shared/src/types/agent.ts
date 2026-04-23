export interface AgentSettings {
  provider: 'openai' | 'anthropic' | 'mock';
  model: string;
  temperature: number;
  enableActionItems: boolean;
  summaryStyle: 'brief' | 'balanced' | 'detailed';
}

