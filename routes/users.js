'use strict';

const express = require('express');
const router = express.Router();
const User = require('../database/models/User');

const routes = () => {
  // TODO: Move all the route functions into Controller for Clean Code

  // POST Create New User
  router.post("/", async (req, res, next) => {
    try {
      const reqData = req.body;
      if (!reqData.name) throw new Error("Name is Required");

      const latestUser = await User.findOne().sort({ _id: -1 }).exec();
      const user = await User.create({
        ...reqData,
        _id: (latestUser?._id || 0) + 1
      });

      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  });

  return router;
}

module.exports = routes;