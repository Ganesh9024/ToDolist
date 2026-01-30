const router = require("express").Router();
const {
  createTodo,
  getTodos,
  toggleTodo,
  deleteTodo,
} = require("../controllers/todoController");

router.get("/:boardId", getTodos);
router.post("/:boardId", createTodo);
router.put("/:id", toggleTodo);
router.delete("/:id", deleteTodo);

module.exports = router;
