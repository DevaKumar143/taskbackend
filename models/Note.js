const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, default: "" },

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  collaborators: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      role: {
        type: String,  
        enum: ["Admin", "Editor", "Viewer"],
        default: "Viewer"
      }
    }
  ],

  isPublic: { type: Boolean, default: false },
  publicToken: { type: String },

}, { timestamps: true });

module.exports = mongoose.model("Note", noteSchema);