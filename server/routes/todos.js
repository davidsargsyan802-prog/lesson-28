const express = require("express");
const { todocontroller } = require("../controller/ToDoController");

const router = express.Router();

/* GET todo. */
router.get("/todo", todocontroller.GetToDo);

/* POST new todo. */
router.post("/todo", todocontroller.PostTodoInfo);

/* DELETE todo. */
router.delete("/todo/:id", todocontroller.DeleteTodo);

/* PATCH todo. */
router.patch("/todo/:id/complete", todocontroller.ToggleTodo);

module.exports = router;