import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="container">
      <h1>Login</h1>

      <form>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button type="submit">
          Login
        </button>
      </form>

      <p>
        Dont Have an account?{" "}
        <Link to="/register">
          Register
        </Link>
      </p>
    </div>
  );
}

export default Login;