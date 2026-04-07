const express = require("express")

const mongoose = require("mongoose");
require('./app');

const videosRoutes = require("./routes/videoRoutes.js");

const app = express();
app.use(express.json());
app.use("/api", videosRoutes);
module.exports = app;


