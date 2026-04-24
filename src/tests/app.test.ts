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

test("POST /api/v1/events creates event", async () => {
  const app = await loadApp();
  
  const response = await request(app).post("/api/v1/events").set("Authorization", "Bearer test-token").set("role", "admin").send({
    name: "New Event",
    date: "2026-07-01",
    location: "Winnipeg",
    capacity: 100,
    artistId: "1",
  });

  expect(response.status).toBe(201);
  expect(response.body.name).toBe("New Event");
});

test("POST /api/v1/events fails with missing fields", async () => {
  const app = await loadApp();

  const response = await request(app)
    .post("/api/v1/events")
    .set("Authorization", "Bearer test-token")
    .set("role", "admin")
    .send({ name: "Incomplete" });

  expect(response.status).toBe(400);
});

test("PUT /api/v1/events/1 updates event", async () => {
  const app = await loadApp();

  const response = await request(app)
    .put("/api/v1/events/1")
    .set("Authorization", "Bearer test-token")
    .set("role", "admin")
    .send({ name: "Updated Event" });

  expect(response.status).toBe(200);
  expect(response.body.name).toBe("Updated Event");
});

test("DELETE /api/v1/events/1 deletes event", async () => {
  const app = await loadApp();

  const response = await request(app).delete("/api/v1/events/1").set("Authorization", "Bearer test-token").set("role", "admin");

  expect(response.status).toBe(204);
});

test("GET /api/v1/artists returns list", async () => {
  const app = await loadApp();

  const response = await request(app).get("/api/v1/artists");

  expect(response.status).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
});

test("POST /api/v1/artists creates artist", async () => {
  const app = await loadApp();

  const response = await request(app).post("/api/v1/artists").send({
    name: "Artist X",
    bio: "Singer",
    genre: "Pop",
  });

  expect(response.status).toBe(201);
  expect(response.body.name).toBe("Artist X");
});

test("DELETE /api/v1/artists/1 deletes artist", async () => {
  const app = await loadApp();

  const response = await request(app).delete("/api/v1/artists/1");

  expect(response.status).toBe(204);
});

test("GET /api/v1/registrations returns list", async () => {
  const app = await loadApp();

  const response = await request(app).get("/api/v1/registrations");

  expect(response.status).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
});

test("DELETE /api/v1/registrations/1 deletes registration", async () => {
  const app = await loadApp();

  const response = await request(app).delete("/api/v1/registrations/1");

  expect(response.status).toBe(204);
});

test("GET /api-docs works", async () => {
  const app = await loadApp();

  const response = await request(app).get("/api-docs");

  expect([200, 301, 302]).toContain(response.status);
});