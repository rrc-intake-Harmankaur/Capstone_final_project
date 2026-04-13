/// <reference types="jest" />

import request from "supertest";

const loadApp = async () => {
  jest.resetModules();
  const appModule = await import("../app");
  return appModule.default;
};

describe("Music Event & Concert Management API", () => {

  test("GET / returns welcome text", async () => {
    // Arrange
    const app = await loadApp();

    // Act
    const response = await request(app).get("/");

    // Assert
    expect(response.status).toBe(200);
    expect(response.text).toBe("Music Event & Concert Management API");
  });

  test("GET /api/v1/events returns event list", async () => {
    // Arrange
    const app = await loadApp();

    // Act
    const response = await request(app).get("/api/v1/events");

    // Assert
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0]).toMatchObject({
      id: "1",
      name: "Concert A",
      location: "Venue A",
      artistId: "1",
    });
  });

  test("GET /api/v1/events/999 returns not found", async () => {
    // Arrange
    const app = await loadApp();

    // Act
    const response = await request(app).get("/api/v1/events/999");

    // Assert
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: "Event not found" });
  });

  test("POST /api/v1/artists fails when name is missing", async () => {
    // Arrange
    const app = await loadApp();
    const artistData = {
      bio: "Pop singer",
      pastShows: ["Show X"],
      genre: "Pop",
    };

    // Act
    const response = await request(app)
      .post("/api/v1/artists")
      .send(artistData);

    // Assert
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "Name is required" });
  });

  test("POST /api/v1/events/1/register works", async () => {
    // Arrange
    const app = await loadApp();

    // Act
    const response = await request(app)
      .post("/api/v1/events/1/register");

    // Assert
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: "Registered for event" });
  });

});
