const { connectDB, disconnectDB } = require("./database");
const { initMongoData } = require("./lib/dummyData");

beforeAll(async () => {
  await connectDB();
  await initMongoData();
});

afterAll(async () => {
  await disconnectDB();
});