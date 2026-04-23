import { sendRuntimeMessage } from '../../lib/messaging/runtime';

export function App() {
  async function handlePing(): Promise<void> {
    const response = await sendRuntimeMessage<{ ok: boolean; source: string }>({ type: 'PING' });
    console.info('[meeting-notes] background response', response);
  }

  return (
    <main className="screen">
      <section className="panel">
        <div className="hero">
          <p className="eyebrow">Chrome Extension</p>
          <h1>Meeting Notes AI</h1>
          <p>
            El popup queda mínimo a propósito. La experiencia principal vivirá en el sidepanel.
          </p>
        </div>

        <div className="card-grid">
          <article className="card">
            <span className="pill">Base activa</span>
            <p>Background worker, content scripts y contratos compartidos ya están conectados.</p>
          </article>
        </div>

        <div className="row">
          <button className="button" onClick={() => void handlePing()} type="button">
            Probar background
          </button>
        </div>
      </section>
    </main>
  );
}
