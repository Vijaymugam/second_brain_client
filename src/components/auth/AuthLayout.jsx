
import React from "react";
import { Link } from "react-router-dom";
import { Brain, Sparkles, ShieldCheck } from "lucide-react";

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-layout">
      <div className="auth-left">
        <Link to="/" className="brand auth-brand">
          <span className="brand-icon"><Brain size={23} /></span>
          <span>second<span className="brand-highlight">brain</span></span>
        </Link>

        <div className="auth-presentation">
          <div className="auth-decoration">
            <Sparkles size={25} />
          </div>

          <h1>Your knowledge.<br /><span>One intelligent space.</span></h1>

          <p>
            Build your personal knowledge base, connect your ideas,
            and get answers from everything you know.
          </p>

          <div className="auth-benefit">
            <ShieldCheck size={19} />
            Your knowledge stays under your control.
          </div>
        </div>

        <div className="auth-left-footer">
          © 2026 Second Brain AI
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            <Link to="/" className="brand">
              <span className="brand-icon"><Brain size={21} /></span>
              <span>second<span className="brand-highlight">brain</span></span>
            </Link>
          </div>

          <div className="auth-heading">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
