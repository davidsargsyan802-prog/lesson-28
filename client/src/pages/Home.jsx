import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/user")
      .then((res) => res.json())
      .then((data) => {
        setUser(data?.user || null);
      })
      .catch((err) => {
        console.log(err);
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const userId = user?._id;

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3000/logout", {
        method: "POST",
      });

      setUser(null);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteTodo = async (todoId) => {
    if (!userId) return;

    try {
      await fetch(`http://localhost:3000/todo/${todoId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      setUser((prev) => ({
        ...prev,
        todos: (prev?.todos || []).filter(
          (todo) => todo._id !== todoId
        ),
      }));
    } catch (err) {
      console.log(err);
    }
  };

  const handleCompleteTodo = async (todoId) => {
    if (!userId) return;

    try {
      await fetch(`http://localhost:3000/todo/${todoId}/complete`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      setUser((prev) => ({
        ...prev,
        todos: (prev?.todos || []).map((todo) =>
          todo._id === todoId
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      }));
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddTodo = async (e) => {

    console.log("USER:", user);
    console.log("USERID:", user?._id);

    e.preventDefault();

    if (!userId) return;

    const formData = new FormData(e.target);

    try {
      const res = await fetch("http://localhost:3000/todo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          title: formData.get("title"),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.log(data.error);
        return;
      }

      setUser((prev) => ({
        ...prev,
        todos: [...(prev?.todos || []), data.todo],
      }));

      e.target.reset();
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <h1>Loading...</h1>
      </div>
    );
  }

  if (!user || !user.isActive) {
    return (
      <div className="container">
        <h1>Welcome 👋</h1>

        <p>React Authentication Example</p>

        <div className="home-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </div>
    );
  }

  const hasTodos = user?.todos && user.todos.length > 0;

  return (
    <div className="container">
      <h1>{user.name}</h1>
      <p>{user.email}</p>

      <button onClick={handleLogout}>Logout</button>

      <h2 style={{ margin: "25px" }}>My ToDos</h2>

      <form onSubmit={handleAddTodo} style={{ marginBottom: "15px" }}>
        <input
          type="text"
          name="title"
          placeholder="New todo..."
          required
        />
        <button type="submit">Add</button>
      </form>

      {!hasTodos ? (
        <p>No todos 😴</p>
      ) : (
        <div className="todo-list">
          {user.todos.map((todo) => (
            <div
              key={todo._id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              <div className="todoTitleHolding">
                <h2>{todo.title}</h2>
              </div>

              <div className="todoButtonsHolding">
                <button
                  id="trash"
                  onClick={() => handleDeleteTodo(todo._id)}
                >
                  🗑️
                </button>

                <button
                  id="complete"
                  onClick={() => handleCompleteTodo(todo._id)}
                >
                  ✔️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;