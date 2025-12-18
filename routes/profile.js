'use strict';

const express = require('express');
const Profile = require('../database/models/Profile');
const { randomValue } = require('../lib/utils');
const { mbti, enneagram } = require('../lib/dataOptions');
const router = express.Router();

const profiles = [
  {
    "id": 1,
    "name": "A Martinez",
    "description": "Adolph Larrue Martinez III.",
    "mbti": "ISFJ",
    "enneagram": "9w3",
    "variant": "sp/so",
    "tritype": 725,
    "socionics": "SEE",
    "sloan": "RCOEN",
    "psyche": "FEVL",
    "image": "https://soulverse.boo.world/images/1.png",
  }
];

module.exports = function() {
  // Get Existing Profile
  router.get('/:id', async function(req, res, next) {
    try {
      const profile = await Profile.findById(req.params.id);
      if (!profile) {
        throw new Error("Profile not found");
      }

      res.render('profile_template', {
        profile: profile,
      });
    } catch (error) {
      next(error);
    }
  });

  // Create new Profile
  router.post("/", async function(req, res, next) {
    try {
      const reqData = req.body;
      if (!reqData.name) throw new Error("Name is required", {
        cause: 400
      });

      // for dummy
      // reqData.mbti = reqData.mbti || randomValue(mbti);
      // reqData.enneagram = reqData.enneagram || randomValue(enneagram);
      const defaultImg = process.env.defaultImageURL;

      // Get Latest data
      const latestData = await Profile.findOne().sort({ _id: -1 }).exec();
      const profile = await Profile.create({
        ...reqData,
        _id: (latestData?._id || 0) + 1,
        image: defaultImg
      });
      
      res.status(201).json(profile);
    } catch (error) {
      next(error);
    }
  });

  return router;
}

