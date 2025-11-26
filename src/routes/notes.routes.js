const express = require("express");
const router = express.Router();
const controller = require("../controllers/notes.controller");
const { authenticateToken } = require("../middleware/auth.middleware");

router.use(authenticateToken);

router.post("/", controller.createNote);
router.get("/", controller.getAllNotes);

router.get("/:id", controller.getNoteById);
router.put("/:id", controller.updateNote);
router.delete("/:id", controller.deleteNote);

module.exports = router;
