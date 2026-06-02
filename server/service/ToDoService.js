class ToDoService {
  constructor(userModel) {
    this.model = userModel;
  }

  async GetToDo(userId) {
    const user = await this.model.findById(userId);
    return user.todos;
  }

  async PostTodoInfo(userId, title) {
    if (!userId) throw new Error("userId is required");

    const user = await this.model.findById(userId);

    if (!user) throw new Error("User not found");

    const newTodo = { title, completed: false };

    user.todos.push(newTodo);
    await user.save();

    return user.todos[user.todos.length - 1];
  }

  async DeleteTodo(userId, todoId) {
    if (!userId) throw new Error("userId is required");
  
    const user = await this.model.findById(userId);
    if (!user) throw new Error("User not found");
  
    user.todos = user.todos.filter(
      (todo) => todo._id.toString() !== todoId
    );
  
    await user.save();
  
    return { success: true };
  }

  async ToggleTodo(userId, todoId) {
    if (!userId) throw new Error("userId is required");
  
    const user = await this.model.findById(userId);
    if (!user) throw new Error("User not found");
  
    const todo = user.todos.id(todoId);
    if (!todo) throw new Error("Todo not found");
  
    todo.completed = !todo.completed;
  
    await user.save();
  
    return todo;
  }
}

module.exports = ToDoService;