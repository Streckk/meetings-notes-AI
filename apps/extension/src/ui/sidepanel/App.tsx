import { createPlaceholderSummary } from '@meeting-notes/shared';

const placeholderSummary = createPlaceholderSummary('demo-meeting');

export function App() {
  return (
    <main className="screen">
      <section className="panel">
        <div className="hero">
          <p className="eyebrow">Primary Surface</p>
          <h1>Meeting workspace</h1>
          <p>
            El sidepanel es la UI principal desde la que después se verán transcript, resumen y
            acciones.
          </p>
        </div>

        <div className="card-grid">
          <article className="card">
            <span className="pill">Mock summary</span>
            <h2>{placeholderSummary.headline}</h2>
            <p>{placeholderSummary.overview}</p>
          </article>

          <article className="card">
            <h3>Key points</h3>
            <ul className="list">
              {placeholderSummary.keyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
