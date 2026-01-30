const Todo = require("../models/Todo");

exports.createTodo = async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    boardId: req.params.boardId,
  });
  res.json(todo);
};

exports.getTodos = async (req, res) => {
  const todos = await Todo.find({ boardId: req.params.boardId });
  res.json(todos);
};

exports.toggleTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();
  res.json(todo);
};


exports.deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
};
