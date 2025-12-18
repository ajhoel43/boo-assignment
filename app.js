'use strict';

const express = require('express');
const app = express();

// set the view engine to ejs
app.set('view engine', 'ejs');
app.use(express.json());

// routes
app.use('/', require('./routes/profile')());
app.use('/user', require('./routes/users')());
app.use('/comments', require('./routes/comments')());
app.use((error, req, res, next) => {
  console.error("Error Occurred:", error.message);
  res.status(500).json({ status: 'failed', message: error.message || error });
});

module.exports = { app }