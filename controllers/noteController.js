const Note = require("../models/Note");
const Activity = require("../models/Activity");
const crypto = require("crypto");


const logActivity = async (userId, action, noteId) => {
  await Activity.create({
    user: userId,
    action,
    note: noteId,
    timestamp: new Date()
  });
};



const isOwner = (note, userId) => {
  return note.owner.toString() === userId;
};

const isAdmin = (role) => role === "Admin";

const canEditNote = (note, userId, role) => {
  const owner = isOwner(note, userId);

  const editor = (note.collaborators || []).some(
    c => c.user.toString() === userId && c.role === "EDITOR"
  );

  return owner || editor || isAdmin(role);
};

const canDeleteNote = (note, userId, role) => {
  return isOwner(note, userId) || isAdmin(role);
};

const canShareNote = (note, userId, role) => {
  return isOwner(note, userId) || isAdmin(role) || role === "Editor";
};


exports.createNote = async (req, res) => {
  const note = await Note.create({
    title: req.body.title,
    content: req.body.content,
    owner: req.user.id
  });

  await logActivity(req.user.id, "CREATE_NOTE", note._id);

  res.status(201).json(note);
};

exports.getNotes = async (req, res) => {
  const notes = await Note.find({})

  res.json(notes);
};



exports.updateNote = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({ msg: "Not found" });
  }

  if (
    req.user.role !== "Admin" &&
    req.user.role !== "Editor" &&
    note.user.toString() !== req.user.id
  ) {
    return res.status(403).json({ msg: "No permission to update" });
  }

  note.title = req.body.title || note.title;
  note.content = req.body.content || note.content;

  await note.save();

  await logActivity(req.user.id, "UPDATE_NOTE", note._id);

  res.json(note);
};

exports.deleteNote = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({ msg: "Not found" });
  }

  if (!canDeleteNote(note, req.user.id, req.user.role)) {
    return res.status(403).json({ msg: "Only owner or admin can delete" });
  }

  await note.deleteOne();

  await logActivity(req.user.id, "DELETE_NOTE", note._id);

  res.json({ msg: "Deleted successfully" });
};

exports.shareNote = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({ msg: "Not found" });
  }

  if (!canShareNote(note, req.user.id, req.user.role)) {
    return res.status(403).json({ msg: "No permission to share" });
  }

  const token = crypto.randomBytes(16).toString("hex");

  note.isPublic = true;
  note.publicToken = token;

  await note.save();

  await logActivity(req.user.id, "SHARE_NOTE", note._id);

  res.json({
    link: `http://localhost:8080/notes/public/${token}`
  });
};

exports.getPublicNote = async (req, res) => {
  const note = await Note.findOne({ publicToken: req.params.token }).select(
    "title content updatedAt"
  );

  if (!note) {
    return res.status(404).json({ msg: "Not found" });
  }

  res.json(note);
};