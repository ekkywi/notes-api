const repo = require("../repositories/notes.repository");

const createNote = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.userId;
  if (!title) return res.status(400).json({ error: "Judul diperlukan" });
  try {
    const note = await repo.create(title, description || "", userId);
    res.status(201).json({ message: "Catatan dibuat", note });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

const getAllNotes = async (req, res) => {
  const userId = req.user.userId;
  try {
    const notes = await repo.findAllByUser(userId);
    res.status(200).json({ notes });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

const getNoteById = async (req, res) => {
  const noteId = req.params.id;
  const userId = req.user.userId;
  try {
    const note = await repo.findById(noteId, userId);
    if (!note)
      return res.status(404).json({ error: "Catatan tidak ditemukan" });
    res.status(200).json({ note });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

const updateNote = async (req, res) => {
  const noteId = req.params.id;
  const userId = req.user.userId;
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "Judul diperlukan" });
  try {
    const note = await repo.update(noteId, title, description || "", userId);
    if (!note)
      return res.status(404).json({ error: "Catatan tidak ditemukan" });
    res.status(200).json({ message: "Catatan diperbarui", note });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

const deleteNote = async (req, res) => {
  const noteId = req.params.id;
  const userId = req.user.userId;
  try {
    await repo.remove(noteId, userId);
    res.status(200).json({ message: "Catatan dihapus" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

module.exports = {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
};
