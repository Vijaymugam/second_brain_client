
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft, ArrowRight } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import api from "../services/api";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/password/forgot", {
        email: email.trim().toLowerCase(),
      });

      navigate("/reset-password", {
        state: {
          email: email.trim().toLowerCase(),
          devOtp: response.data?.devOtp || null,
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your registered email to receive a password reset code."
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Email address</label>

        <div className="auth-input">
          <Mail size={18} />
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            required
          />
        </div>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="auth-submit"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send reset code"}
          {!loading && <ArrowRight size={17} />}
        </button>
      </form>

      <div className="auth-switch">
        <Link to="/login" className="back-link">
          <ArrowLeft size={15} /> Back to login
        </Link>
      </div>
    </AuthLayout>
  );
}

export default ForgotPassword;
