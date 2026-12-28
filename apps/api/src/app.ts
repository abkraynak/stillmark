import type { Liveness } from "@stillmark/shared";
import Fastify from "fastify";

export function buildApp() {
  const app = Fastify();

  app.get("/api/health/live", (): Liveness => ({ status: "ok" }));

  return app;
}
