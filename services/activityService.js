const ActivityLog = require("../models/Activity")

exports.logActivity = async ({ userId, action, noteId }) => {
  try {
    await ActivityLog.create({
      user: userId,
      action,
      note: noteId
    });
  } catch (err) {
    console.error(err.message);
  }
};