import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | SowTools" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <div className="brand-mark" aria-hidden="true">
          <span>S</span>
        </div>
        <p className="not-found-code">404 · PAGE NOT FOUND</p>
        <h1>We can’t find that page.</h1>
        <p className="not-found-description">
          The address may be mistyped, or the page may have moved. Return to the SowTools homepage to continue.
        </p>
        <Link className="button button-primary" href="/">
          Go to SowTools
        </Link>
      </div>
    </main>
  );
}
