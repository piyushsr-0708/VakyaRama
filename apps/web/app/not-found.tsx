import Link from "next/link";

export default function NotFound() {
  return (
    <div className="route-state">
      <span className="loading-mark" aria-hidden="true">?</span>
      <h1>We couldn’t find that page.</h1>
      <p>The module may not be available at this address.</p>
      <Link className="primary-link" href="/">Return home <span aria-hidden="true">→</span></Link>
    </div>
  );
}
