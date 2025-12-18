'use strict';

const express = require('express');
const router = express.Router();
const Comment = require('../database/models/Comment');
const User = require('../database/models/User');
const Profile = require('../database/models/Profile');

const commentRoutes = () => {
  // TODO: Move all the route functions into Controller for Clean Code

  // GET Comments data of ProfileID
  router.get("/:profileId", async (req, res, next) => {
    try {
      const { sort, filterType, filterValue } = req.query;
      // console.log("Filter", sort, filterType, filterValue, req.params.profileId);

      const pipeline = [
        { $match: { profileId: Number(req.params.profileId) } }
      ];

      if (sort == 'best') {
        pipeline.push(
          { $addFields: { likesCount: { $size: "$likes" } } },
          { $sort: { likesCount: -1, createdAt: -1 } }
        );
      } else {
        pipeline.push({ $sort: {createdAt: -1} });
      }

      if (filterType) {
        pipeline.push({ $match: { [`votes.${filterType}`]: filterValue } });
      }

      const comments = await Comment.aggregate(pipeline);
      res.status(201).json(comments)
    } catch (error) {
      next(error);
    }
  });

  // POST New Comment
  router.post("/", async (req, res, next) => {
    try {
      const reqData = req.body;
      const userData = await User.findById(reqData.userId);
      if (!userData) throw new Error("User not found");

      const profileData = await Profile.findById(reqData.profileId);
      if (!profileData) throw new Error("Profile not found");

      const comment = await Comment.create({
        ...reqData
      });

      res.status(201).json(comment)
    } catch (error) {
      next(error);
    }
  });

  // POST Like/Unlike Comment
  router.post("/like/:commentId", async (req, res, next) => {
    try {
      const { userId } = req.body;
      const comment = await Comment.findById(req.params.commentId);
      if (!comment) throw new Error("Comment not found");

      // Check for userId match
      const hasLiked = comment.likes.some((id) => id === userId);
      if (hasLiked) {
        // Unlike
        comment.likes = comment.likes.filter((id) => id !== userId);
      } else {
        // Like
        comment.likes.push(userId);
      }

      await comment.save();

      res.status(201).json({
        message: `Success ${hasLiked === true ? "unlike" : "like"} comment`
      })
    } catch (error) {
      next(error);
    }
  })

  return router;
}

module.exports = commentRoutes;