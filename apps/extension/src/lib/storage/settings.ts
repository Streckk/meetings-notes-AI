import type { AgentSettings } from '@meeting-notes/shared';

const SETTINGS_KEY = 'agent-settings';

export async function getAgentSettings(): Promise<AgentSettings | null> {
  const result = await chrome.storage.local.get(SETTINGS_KEY);
  return (result[SETTINGS_KEY] as AgentSettings | undefined) ?? null;
}

export async function saveAgentSettings(settings: AgentSettings): Promise<void> {
  await chrome.storage.local.set({
    [SETTINGS_KEY]: settings,
  });
}

