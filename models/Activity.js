const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  note: { type: mongoose.Schema.Types.ObjectId, ref: "Note" },
  action: String
}, { timestamps: true });

module.exports = mongoose.model("Activity", activitySchema);