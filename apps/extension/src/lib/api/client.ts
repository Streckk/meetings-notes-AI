import { DEFAULT_API_BASE_URL } from '@meeting-notes/shared';

export async function fetchHealth(baseUrl = DEFAULT_API_BASE_URL): Promise<unknown> {
  const response = await fetch(`${baseUrl}/health`);

  if (!response.ok) {
    throw new Error(`Healthcheck failed with status ${response.status}`);
  }

  return response.json();
}

