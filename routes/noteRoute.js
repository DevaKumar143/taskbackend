const express = require("express");
const router = express.Router();

const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
  shareNote,
  getPublicNote,
} = require("../controllers/noteController");

const { protect ,  allowRoles } = require("../middleware/authMiddlewaew");


router.post("/", protect, allowRoles("Admin", "Editor"), createNote);

router.get("/", getNotes);

router.put("/:id", protect, allowRoles("Admin", "Editor"), updateNote);

router.delete("/:id", protect, allowRoles("Admin"), deleteNote);

router.post("/share/:id", protect, allowRoles("Admin", "Editor"), shareNote);

router.get("/public/:token", getPublicNote);

module.exports = router;
