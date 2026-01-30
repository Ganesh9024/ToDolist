const Board = require("../models/Board");

exports.createBoard = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const board = await Board.create({ title });
    res.status(201).json(board);
  } catch (err) {
    console.error("Create board error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getBoards = async (req, res) => {
  try {
    const boards = await Board.find().sort({ createdAt: -1 });
    res.json(boards);
  } catch (err) {
    console.error("Fetch boards error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteBoard = async (req, res) => {
  try {
    await Board.findByIdAndDelete(req.params.id);
    res.json({ message: "Board deleted" });
  } catch (err) {
    console.error("Delete board error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
