const express = require("express");
const app = express();
const cors = require("cors")

const mongoose = require("mongoose");
require("dotenv").config();

const authRoute = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoute");

app.use(express.json());
app.use(cors())

let MONGOURL = "mongodb://127.0.0.1:27017/tasklive";

mongoose
  .connect(MONGOURL)
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

app.use("/", authRoute);
app.use("/notes", noteRoutes);

module.exports = app;   