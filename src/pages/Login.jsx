import React from "react";
import "../Style/Login.css"; // Import the CSS file

const Login = () => {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back!</h2>
        <p>Sign in to continue</p>

        {/* Login Form */}
        <form className="login-form">
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" className="login-btn">Login</button>
        </form>

        {/* Divider */}
        <div className="divider">
          <span>OR</span>
        </div>

        {/* Social Login Buttons */}
        <div className="social-login">
          <button className="google-btn">Sign in with Google</button>
          <button className="facebook-btn">Sign in with Facebook</button>
          <button className="github-btn">Sign in with GitHub</button>
        </div>

        {/* Signup Link */}
        <p className="signup-link">
          Don't have an account? <a href="/register">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
