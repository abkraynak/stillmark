import { livenessSchema } from "@stillmark/shared";
import { useEffect, useState } from "react";

export function App() {
  const [status, setStatus] = useState("Checking API…");

  useEffect(() => {
    async function checkApi() {
      try {
        const response = await fetch("/api/health/live", {
          signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) throw new Error("Liveness check failed");
        livenessSchema.parse(await response.json());
        setStatus("API reachable");
      } catch {
        setStatus("API unreachable");
      }
    }

    void checkApi();
  }, []);

  return (
    <main>
      <h1>Stillmark</h1>
      <p role="status">{status}</p>
    </main>
  );
}
