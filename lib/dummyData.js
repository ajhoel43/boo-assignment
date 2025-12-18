const Profile = require("../database/models/Profile");
const User = require("../database/models/User");
const Comment = require("../database/models/Comment");
const { mbti, enneagram, zodiac } = require("./dataOptions");
const { randomValue, randomNumber } = require("./utils");

const delay = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const modifyWithDelay = async (arrayData, delayMs = 200) => {
  const results = [];

  for (const data of arrayData) {
    results.push({
      ...data,
      createdAt: new Date()
    });

    if (arrayData.indexOf(data) !== arrayData.length - 1) {
      await delay(delayMs);
    }
  }

  return results;
}

module.exports = {
  initMongoData:  async () => {
    if (process.env.initDBData != 1) {
      return;
    }

    console.log("Prepare Dummy DB Data...");

    const users = [];
    const profiles = [];
    Array.from({ length: 5 }).forEach(async (_, i) => {
      const id = i + 1;
      users.push({ _id: id, name: `User ${id}` });
      profiles.push({
        _id: id,
        name: `Profile ${id}`,
        description: `Profile Description Bulk ${id}`,
        mbti: randomValue(mbti),
        enneagram: randomValue(enneagram),
        image: process.env.defaultImageURL
      });
    });

    const comments = Array.from({length: 10}, (_, i) => {
      const id = i+1;
      return {
        userId: randomNumber(1, 5),
        profileId: randomNumber(1,5),
        content: `Dummy comments number ${id}`,
        votes: {
          mbti: randomValue(mbti),
          enneagram: randomValue(enneagram),
          zodiac: randomValue(zodiac)
        },
        likes: [...new Set(Array.from({ length: randomNumber(0, 10) }, (_, i) => {
          const id = i + 1;
          return randomNumber(1,5);
        }))],
      };
    });

    const modifiedComments = await modifyWithDelay(comments);

    await User.insertMany(users);
    await Profile.insertMany(profiles);
    await Comment.insertMany(modifiedComments)

    console.log("Initial data for Users:", users.length);
    console.log("Initial data for Profile:", profiles.length);
    console.log("Initial data for Comments:", comments.length);
  }
}