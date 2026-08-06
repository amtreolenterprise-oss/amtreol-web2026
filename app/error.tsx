"use client";

import Link from "next/link";

/** Client error boundary — readable fallback for route errors and dynamic
    chunk failures. The route-transition failsafe already releases the veil,
    so the visitor always lands on this readable recovery UI, never a blank
    or stuck page. */
export default function Error({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      className="section"
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        paddingTop: 150,
        paddingBottom: 120
      }}
    >
      <div style={{ maxWidth: 620 }}>
        <div className="eyebrow" style={{ justifyContent: "center" }}>
          Something went wrong
        </div>
        <h1 style={{ marginTop: 16 }}>We couldn&apos;t load this page.</h1>
        <p style={{ margin: "16px auto 28px", lineHeight: 1.7 }}>
          An unexpected error interrupted the page. Your navigation has been
          restored — try again or head back to the homepage.
        </p>
        <div
          style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}
        >
          <button className="button primary" onClick={() => reset()}>
            Try Again
          </button>
          <Link className="button" href="/">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
