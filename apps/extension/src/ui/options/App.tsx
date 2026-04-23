import type { AgentSettings } from '@meeting-notes/shared';
import { useState } from 'react';

import { saveAgentSettings } from '../../lib/storage/settings';

const initialState: AgentSettings = {
  provider: 'mock',
  model: 'placeholder-model',
  temperature: 0.2,
  enableActionItems: true,
  summaryStyle: 'balanced',
};

export function App() {
  const [settings, setSettings] = useState<AgentSettings>(initialState);

  async function handleSave(): Promise<void> {
    await saveAgentSettings(settings);
  }

  return (
    <main className="screen">
      <section className="panel">
        <div className="hero">
          <p className="eyebrow">Options</p>
          <h1>Agent defaults</h1>
          <p>Configuración inicial para dejar lista la futura conexión con proveedores IA.</p>
        </div>

        <div className="card-grid">
          <label className="field">
            <span>Provider</span>
            <select
              onChange={(event) =>
                setSettings((current) => ({
                  ...current,
                  provider: event.target.value as AgentSettings['provider'],
                }))
              }
              value={settings.provider}
            >
              <option value="mock">Mock</option>
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
            </select>
          </label>

          <label className="field">
            <span>Model</span>
            <input
              onChange={(event) =>
                setSettings((current) => ({
                  ...current,
                  model: event.target.value,
                }))
              }
              value={settings.model}
            />
          </label>
        </div>

        <div className="row">
          <button className="button" onClick={() => void handleSave()} type="button">
            Guardar placeholder
          </button>
        </div>
      </section>
    </main>
  );
}
