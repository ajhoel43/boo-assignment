const request = require('supertest');
const { app } = require('../app');
const Comment = require('../database/models/Comment');
const { randomValue } = require('../lib/utils');
const { mbti, enneagram } = require('../lib/dataOptions');
const Profile = require('../database/models/Profile');
const User = require('../database/models/User');

describe("PART 2: Comment API", () => {
  let newComment;

  describe("POST /comments - Post New Comment", () => {
    it("Success - Create Comment", async () => {
      const res = await request(app)
        .post("/comments")
        .send({
          userId: 4,
          profileId: 1,
          content: "Test Comment",
        });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("_id");
      expect(res.body.votes).toBe(undefined);
    });

    it("Success - Create Comment with Vote", async () => {
      const res = await request(app).post("/comments").send({
        userId: 2,
        profileId: 1,
        content: "Test Comment from User 2",
        votes: {
          mbti: randomValue(mbti),
          enneagram: randomValue(enneagram)
        }
      });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("_id");
      expect(res.body.votes).toHaveProperty("mbti");
      expect(res.body.votes).toHaveProperty("enneagram");

      newComment = res.body;
    });

    it("Failed - Reason: No User", async () => {
      const res = await request(app)
        .post("/comments")
        .send({
          userId: 99,
          profileId: 2,
          content: "Test Failed because No User Found"
        });

      expect(res.status).toBe(500);
      expect(res.body.message).toBeDefined();
    });

    it("Failed - Reason: No Profile", async () => {
      const res = await request(app)
        .post("/comments")
        .send({
          userId: 4,
          profileId: 99,
          content: "Test Failed because No Profile Found"
        });

      expect(res.status).toBe(500);
      expect(res.body.message).toBeDefined();
    });
  });

  describe("POST /comments/like/:commentId - Like Comment", () => {
    const myUserID = 2;

    it("Success - Like a Comment", async () => {
      const res = await request(app)
        .post(`/comments/like/${newComment._id}`)
        .send({userId: myUserID});

      expect(res.status).toBe(201);
      expect(res.body.message).toBeDefined();
      expect(res.body.message).toContain("like");      
    });

    it("Success - Unlike a Comment", async () => {
      const res = await request(app)
        .post(`/comments/like/${newComment._id}`)
        .send({userId: myUserID});
  
      expect(res.status).toBe(201);
      expect(res.body.message).toBeDefined();
      expect(res.body.message).toContain("unlike");
    });

    it("Failed - Reason: Comment not found", async () => {
      const res = await request(app)
        .post("/comments/like/unavail-id")
        .send({ userId: myUserID });

      expect(res.status).toBe(500);
      expect(res.body.message).toBeDefined();
    });
  });

  describe("GET /comments/:profileId - Get Comment data", () => {
    let user1;
    let user2;
    let profile1;

    beforeAll(async () => {
      await User.deleteMany({ _id: {$in: [50,51]} });
      await Profile.deleteMany({ _id: { $in: [52] } });

      user1 = await User.create({ _id: 50, name: "Naruto" });
      user2 = await User.create({ _id: 51, name: "Sasuke" });
      profile1 = await Profile.create({ _id: 52, name: "Kakashi", image: process.env.defaultImageURL });
    });

    it("Success - Comments sorted by recent", async () => {
      await Comment.create([
        {
          profileId: profile1._id,
          userId: user1._id,
          content: "Old comment",
          createdAt: new Date("2025-01-01"),
        },
        {
          profileId: profile1._id,
          userId: user2._id,
          content: "New comment",
          createdAt: new Date("2025-12-01"),
        },
      ]);

      const res = await request(app).get(`/comments/${profile1._id}`);

      expect(res.status).toBe(201);
      expect(res.body).toHaveLength(2);
      expect(res.body[0].content).toBe("New comment");
      expect(res.body[1].content).toBe("Old comment");
    });

    it("Success - Comments sorted by most liked", async () => {
      const comment1 = await Comment.create({
        profileId: profile1._id,
        userId: user1._id,
        content: "Less liked",
        likes: [user1._id],
      });

      const comment2 = await Comment.create({
        profileId: profile1._id,
        userId: user2._id,
        content: "Most liked",
        likes: [user1._id, user2._id],
      });

      const res = await request(app)
        .get(`/comments/${profile1._id}`)
        .query({ sort: "best" });

      expect(res.status).toBe(201);
      expect(res.body[0].content).toBe("Most liked");
      expect(res.body[1].content).toBe("Less liked");
    });

    it("Success - Comments filtered by MBTI", async () => {
      await Comment.create([
        {
          profileId: profile1._id,
          userId: user1._id,
          content: "INTP comment",
          votes: { mbti: "INTP" },
        },
        {
          profileId: profile1._id,
          userId: user2._id,
          content: "ENFP comment",
          votes: { mbti: "ENFP" },
        },
      ]);

      const res = await request(app)
        .get(`/comments/${profile1._id}`)
        .query({ filterType: 'mbti', filterValue: "INTP" });

      expect(res.status).toBe(201);
      expect(res.body).toHaveLength(1);
      expect(res.body[0].content).toBe("INTP comment");
    });

    it("Success - Comments Filtered and Sorted", async () => {
      // Delete the previous data for safety
      await Comment.deleteMany({ profileId: profile1._id });

      await Comment.create([
        {
          profileId: profile1._id,
          userId: user1._id,
          content: "INTP less liked",
          votes: { mbti: "INTP" },
          likes: [user1._id],
        },
        {
          profileId: profile1._id,
          userId: user2._id,
          content: "INTP most liked",
          votes: { mbti: "INTP" },
          likes: [user1._id, user2._id],
        },
        {
          profileId: profile1._id,
          userId: user2._id,
          content: "ENFP comment",
          votes: { mbti: "ENFP" },
          likes: [],
        },
      ]);

      const res = await request(app)
        .get(`/comments/${profile1._id}`)
        .query({ sort: "best", filterType: "mbti", filterValue: "INTP" });

      expect(res.status).toBe(201);
      expect(res.body).toHaveLength(2);
      expect(res.body[0].content).toBe("INTP most liked");
      expect(res.body[1].content).toBe("INTP less liked");
    });

    it("Success - Not Display Comment from another Profile", async () => {
      await Comment.create([
        {
          profileId: 55,
          userId: user1._id,
          content: "Profile 55 comment",
        },
        {
          profileId: 56,
          userId: user1._id,
          content: "Profile 56 comment",
        },
      ]);

      const res = await request(app).get(`/comments/55`);

      expect(res.status).toBe(201);
      expect(res.body).toHaveLength(1);
      expect(res.body[0].content).toBe("Profile 55 comment");
    });
  });
});