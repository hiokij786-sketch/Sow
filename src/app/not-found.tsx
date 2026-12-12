import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <div className="brand-mark" aria-hidden="true">
          <span>S</span>
        </div>
        <p className="not-found-code">404 · PAGE NOT FOUND</p>
        <h1>This page isn’t in your workspace.</h1>
        <p className="not-found-description">
          The address may be mistyped, or the page may have moved. Head back to Sow and continue from there.
        </p>
        <Link className="button button-primary" href="/">
          Back to Sow
        </Link>
      </div>
    </main>
  );
}
