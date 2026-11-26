export default function Loading() {
  return (
    <div className="route-state" role="status">
      <span className="loading-mark" aria-hidden="true">✳</span>
      <p>Preparing your space…</p>
    </div>
  );
}
