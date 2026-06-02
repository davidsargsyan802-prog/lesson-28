class ToDoController {
  async GetToDo(req, res) {
    try {
      const todos = await req.app.locals.services.todo.GetToDo(req.body.userId);
      res.json({ todos });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async PostTodoInfo(req, res) {
    try {
        console.log("BODY RECEIVED:", req.body);
      const todo = await req.app.locals.services.todo.PostTodoInfo(
        req.body.userId,
        req.body.title
      );
      res.json({ todo });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async DeleteTodo(req, res) {
    try {
      const todo = await req.app.locals.services.todo.DeleteTodo(
        req.body.userId,
        req.params.id
      );
      res.json({ todo });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async ToggleTodo(req, res) {
    try {
      const todo = await req.app.locals.services.todo.ToggleTodo(
        req.body.userId,
        req.params.id
      );
      res.json({ todo });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports.todocontroller = new ToDoController();