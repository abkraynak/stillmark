import { livenessSchema } from "@stillmark/shared";
import { expect, test } from "vitest";
import { buildApp } from "./app.ts";

test("GET /api/health/live returns the shared liveness response", async ({ onTestFinished }) => {
  const app = buildApp();
  onTestFinished(() => app.close());

  const response = await app.inject({ method: "GET", url: "/api/health/live" });

  expect(response.statusCode).toBe(200);
  expect(livenessSchema.parse(response.json())).toEqual({ status: "ok" });
});
