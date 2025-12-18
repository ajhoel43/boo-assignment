const request = require('supertest');
const {app} = require('../app');
const Profile = require('../database/models/Profile');

describe("PART 1: Profile API", () => {
  describe("POST / - Create Profile Endpoint", () => {
    it("Success - Create Profile", async () => {
      const res = await request(app).post("/").send({
        name: "Martinez",
        description: "Lorem Ipsum",
      });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("_id");
      expect(res.body.name).toBe("Martinez");
      expect(res.body.image).toBeDefined();

      const checkProfileDB = await Profile.findById(res.body._id);
      expect(checkProfileDB).not.toBeNull();
    });

    it("Failed - Reason: missing Name", async () => {
      const res = await request(app).post("/").send({
        description: "Hello World"
      });

      expect(res.status).toBe(500);
      expect(res.body.message).toBeDefined();
    });
  });

  describe("GET /:profileId - Profile Endpoint", () => {
    it("Success - Get a Profile", async () => {
      const res = await request(app).get("/2");

      expect(res.status).toBe(200);
      expect(res.text).toContain("Profile 2");
    });

    it("Failed - No Profile Found", async () => {
      const res = await request(app).get("/99");

      expect(res.status).toBe(500);
      expect(res.body.message).toBeDefined();
    })
  })
});