const request = require('supertest');
const { app } = require('../app');
const User = require('../database/models/User');

describe("PART 2: User API", () => {
  describe("POST /user - User Endpoint", () => {
    it("Success - Create Profile", async () => {
      const res = await request(app).post("/user").send({
        name: "Martinez",
      });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("_id");
      expect(res.body.name).toBe("Martinez");
    });

    it("Failed - Reason: has no name", async () => {
      const res = await request(app).post("/user").send({});

      expect(res.status).toBe(500);
      expect(res.body.message).toBeDefined();
    });
  })
});