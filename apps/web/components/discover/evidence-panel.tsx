const evidenceFields = [
  "Source work and edition",
  "Kanda",
  "Sarga or other reference",
  "Verse reference",
  "Supporting passage",
  "Translation",
];

export function EvidencePanel() {
  return (
    <section className="discover-panel evidence-panel" aria-labelledby="evidence-heading">
      <div className="discover-panel-heading">
        <div>
          <p className="discover-kicker">TRACE EVERY CLAIM</p>
          <h2 id="evidence-heading">Source evidence</h2>
        </div>
        <span className="evidence-symbol" aria-hidden="true">⌕</span>
      </div>
      <div className="evidence-empty" role="status">
        <span className="evidence-empty-mark" aria-hidden="true">⌕</span>
        <strong>Evidence will appear here</strong>
        <p>Source evidence becomes available when the knowledge retrieval service is connected.</p>
      </div>
      <dl className="evidence-fields">
        {evidenceFields.map((field) => (
          <div className="evidence-field" key={field}>
            <dt>{field}</dt>
            <dd>Not available yet</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
