'use strict';

const {app} = require('./app');
const port = process.env.PORT || 3000;

(async () => {
  // start server
  const server = app.listen(port);
  console.log('Express started. Listening on %s', port);
})();