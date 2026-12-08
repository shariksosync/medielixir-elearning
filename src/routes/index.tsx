import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import App from "../medielixir/App.jsx";

const DESCRIPTION =
  "Sign in to Medielixir to join live medical education sessions, watch recorded lectures and access learning resources for doctors.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Medielixir – Medical Education for Doctors" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Medielixir – Medical Education for Doctors" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The LMS is a browser-only demo (mock data built from today's date), so it mounts after load.
function Index() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div
          className="size-10 animate-spin rounded-full border-4 border-border border-t-primary"
          role="status"
          aria-label="Loading Medielixir"
        />
      </div>
    );
  }
  return <App />;
}
