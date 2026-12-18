import request from "supertest";
import app from "../src/app.js";

describe("JobTrack API", () => {
  test("health endpoint returns 200", async () => {
    const response = await request(app).get("/api/health");
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test("unknown endpoint returns 404", async () => {
    const response = await request(app).get("/unknown");
    expect(response.statusCode).toBe(404);
  });
});
