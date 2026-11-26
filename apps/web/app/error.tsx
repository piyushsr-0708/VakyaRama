"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="route-state" role="alert">
      <span className="loading-mark" aria-hidden="true">!</span>
      <h1>This page could not load.</h1>
      <p>Please try again.</p>
      <button className="retry-button" onClick={() => reset()} type="button">Try again</button>
    </div>
  );
}
