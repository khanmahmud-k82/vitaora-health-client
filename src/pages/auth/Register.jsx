import { useState } from "react";
import axios from "axios";
import { API_URL } from "../../config/api.js";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { FaClipboardCheck, FaUserDoctor, FaUserPlus } from "react-icons/fa6";
import BrandMark from "../../components/common/BrandMark";
import useAuth from "../../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();
  const { saveAuthData } = useAuth();
  const [selectedRole, setSelectedRole] = useState("patient");

  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.target;

    const userInfo = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      role: form.role.value,
      password: form.password.value,
    };

    try {
      const res = await axios.post(`${API_URL}/register`, userInfo);

      if (res.data.success) {
        if (res.data.token && res.data.user) {
          saveAuthData(res.data);
        }

        Swal.fire({
          icon: "success",
          title: "Registration Successful",
          text:
            userInfo.role === "doctor"
              ? "Your doctor account is pending admin approval."
              : "Your account has been created successfully.",
        });

        form.reset();
        setSelectedRole("patient");
        navigate("/");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
      });
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await axios.post(`${API_URL}/google-login`, {
        credential: credentialResponse.credential,
        role: selectedRole,
      });

      if (res.data.success) {
        saveAuthData(res.data);

        Swal.fire({
          icon: "success",
          title: "Google Sign-In Successful",
          text:
            selectedRole === "doctor"
              ? "Your doctor account is pending admin approval."
              : "You are logged in successfully.",
        });

        navigate("/");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Google Sign-In Failed",
        text:
          error.response?.data?.message ||
          "Something went wrong with Google sign-in.",
      });
    }
  };

  return (
    <section
      aria-labelledby="register-title"
      className="auth-page auth-page--register"
    >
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
          <span className="auth-eyebrow">YOUR HEALTHCARE ACCOUNT</span>
          <h2>Start with the care you need.</h2>
          <p>
            Create a patient account to request appointments, or submit a
            doctor account for administrator review.
          </p>
        </div>

        <ul className="auth-visual-features">
          <li>
            <FaUserPlus aria-hidden="true" />
            <span>Patient registration</span>
          </li>
          <li>
            <FaUserDoctor aria-hidden="true" />
            <span>Doctor applications</span>
          </li>
          <li>
            <FaClipboardCheck aria-hidden="true" />
            <span>Role-based workspace</span>
          </li>
        </ul>
      </aside>

      <div className="auth-panel">
        <div className="auth-card">
          <span className="auth-kicker">Create your account</span>
          <h1 id="register-title">Join Vitaora Health</h1>
          <p className="auth-intro">
            Choose the account type that matches how you will use the portal.
          </p>

          <form className="auth-form" onSubmit={handleRegister}>
            <div className="auth-field">
              <label htmlFor="register-name">Full name</label>
              <input
                autoComplete="name"
                id="register-name"
                name="name"
                placeholder="Enter your full name"
                required
                type="text"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-email">Email address</label>
              <input
                autoComplete="email"
                id="register-email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-phone">Phone number</label>
              <input
                autoComplete="tel"
                id="register-phone"
                name="phone"
                placeholder="Enter your phone number"
                required
                type="tel"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-role">Account type</label>
              <select
                id="register-role"
                name="role"
                onChange={(e) => setSelectedRole(e.target.value)}
                required
                value={selectedRole}
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
              </select>
              {selectedRole === "doctor" && (
                <p className="auth-hint" id="doctor-approval-note">
                  Doctor profiles are submitted for administrator approval.
                </p>
              )}
            </div>

            <div className="auth-field">
              <label htmlFor="register-password">Password</label>
              <input
                autoComplete="new-password"
                id="register-password"
                name="password"
                placeholder="Create a password"
                required
                type="password"
              />
            </div>

            <button className="btn-primary full auth-submit" type="submit">
              Create account
            </button>
          </form>

          <div className="auth-divider">
            <span>or continue with</span>
          </div>

          <p className="google-role-text">
            Google uses this selection for new accounts. Existing accounts keep
            their current role.
          </p>
          <div className="google-box">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => {
                Swal.fire({
                  icon: "error",
                  title: "Google Sign-In Failed",
                  text: "Please try again.",
                });
              }}
            />
          </div>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
