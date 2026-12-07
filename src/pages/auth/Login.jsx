import axios from "axios";
import { API_URL } from "../../config/api.js";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import {
  FaCalendarCheck,
  FaFilePrescription,
  FaUserDoctor,
} from "react-icons/fa6";
import BrandMark from "../../components/common/BrandMark";
import useAuth from "../../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const { saveAuthData } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    const form = e.target;

    const loginInfo = {
      email: form.email.value,
      password: form.password.value,
    };

    try {
      const res = await axios.post(`${API_URL}/login`, loginInfo);

      if (res.data.success) {
        saveAuthData(res.data);

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: "Welcome back to Vitaora Health.",
        });

        form.reset();
        navigate("/");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text:
          error.response?.data?.message ||
          "Invalid email or password. Please try again.",
      });
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const res = await axios.post(`${API_URL}/google-login`, {
        credential: credentialResponse.credential,
        mode: "login",
      });

      if (res.data.success) {
        saveAuthData(res.data);

        Swal.fire({
          icon: "success",
          title: "Google Login Successful",
          text: "You are logged in successfully.",
        });

        navigate("/");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Google Login Failed",
        text:
          error.response?.data?.message ||
          "Something went wrong with Google login.",
      });
    }
  };

  return (
    <section className="auth-page" aria-labelledby="login-title">
      <aside className="auth-visual">
        <div
          aria-hidden="true"
          className="auth-visual-orbit auth-visual-orbit--one"
        />
        <div
          aria-hidden="true"
          className="auth-visual-orbit auth-visual-orbit--two"
        />
        <BrandMark className="brand-mark--inverse" />

        <div className="auth-visual-copy">
          <span className="auth-eyebrow">PATIENT &amp; CARE TEAM PORTAL</span>
          <h2>Care, coordinated around you.</h2>
          <p>
            Sign in to continue to the hospital workspace for your role.
            Appointments and prescriptions stay connected to your account.
          </p>
        </div>

        <ul className="auth-visual-features">
          <li>
            <FaCalendarCheck aria-hidden="true" />
            <span>Appointments</span>
          </li>
          <li>
            <FaFilePrescription aria-hidden="true" />
            <span>Prescriptions</span>
          </li>
          <li>
            <FaUserDoctor aria-hidden="true" />
            <span>Care teams</span>
          </li>
        </ul>
      </aside>

      <div className="auth-panel">
        <div className="auth-card">
          <span className="auth-kicker">Welcome back</span>
          <h1 id="login-title">Sign in to Vitaora</h1>
          <p className="auth-intro">
            Enter your account details or continue with Google.
          </p>

          <form className="auth-form" onSubmit={handleLogin}>
            <div className="auth-field">
              <label htmlFor="login-email">Email address</label>
              <input
                autoComplete="email"
                id="login-email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <input
                autoComplete="current-password"
                id="login-password"
                name="password"
                placeholder="Enter your password"
                required
                type="password"
              />
            </div>

            <button className="btn-primary full auth-submit" type="submit">
              Sign in
            </button>
          </form>

          <div className="auth-divider">
            <span>or continue with</span>
          </div>

          <div className="google-box">
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() => {
                Swal.fire({
                  icon: "error",
                  title: "Google Login Failed",
                  text: "Please try again.",
                });
              }}
            />
          </div>

          <p className="auth-switch">
            New to Vitaora? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login; 