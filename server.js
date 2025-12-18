'use strict';

const { connectDB } = require('./database');
const {app} = require('./app');
const { initMongoData } = require('./lib/dummyData');
const port = process.env.PORT || 3000;

(async () => {
  // connect to db
  await connectDB();
  await initMongoData();
  
  // start server
  const server = app.listen(port);
  console.log('Express started. Listening on %s', port);
})();