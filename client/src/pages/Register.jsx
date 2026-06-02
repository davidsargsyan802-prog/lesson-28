import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="container">
      <h1>Register</h1>

      <form>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button type="submit">
          Register
        </button>
      </form>

      <p>
        Also Have an Account?{" "}
        <Link to="/login">
          Login
        </Link>
      </p>
    </div>
  );
}

export default Register;