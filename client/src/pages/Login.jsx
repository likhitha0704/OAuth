import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post("http://localhost:8000/api/auth/login", form);
    localStorage.setItem("token", res.data.token);
    navigate("/home");
  };

  // ⭐ GOOGLE LOGIN HANDLER
  const handleGoogleLogin = async (response) => {
    const googleToken = response.credential;

    const res = await axios.post(
      "http://localhost:8000/api/auth/google-login",
      { token: googleToken }
    );

    localStorage.setItem("token", res.data.token);
    navigate("/home");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Login</h1>

        <form onSubmit={handleSubmit}>
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <button type="submit">Login</button>
        </form>

        <p className="or">OR</p>

        {/* ⭐ GOOGLE LOGIN BUTTON */}
        <GoogleLogin
          onSuccess={handleGoogleLogin}
          onError={() => console.log("Google Login Failed")}
        />

        <p className="register-text">
          Don't have an account? <Link to="/register">Create new account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
