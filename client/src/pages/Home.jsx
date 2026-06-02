import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/user")
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
      })
      .catch((err) => {
        console.log(err);
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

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

  return (
    <div className="container">
      <h1>{user.name}</h1>
      <p>{user.email}</p>

      <h2 style={{ marginTop: "25px" }}>My ToDos</h2>

      <div className="todo-list">
        {user.todos.map((todo, index) => (
          <div
            key={index}
            className={`todo-item ${todo.completed ? "completed" : ""}`}
          >
            {todo.title}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;