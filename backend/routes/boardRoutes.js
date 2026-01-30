const router = require("express").Router();
const {
  createBoard,
  getBoards,
  deleteBoard,
} = require("../controllers/boardController");

router.get("/", getBoards);
router.post("/", createBoard);
router.delete("/:id", deleteBoard);

module.exports = router;
