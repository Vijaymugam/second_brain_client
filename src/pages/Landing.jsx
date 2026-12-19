
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  Sparkles,
  ShieldCheck,
  Search,
  FileText,
  MessageSquare,
  Upload,
  Zap,
  Database,
  Menu,
  Check
} from "lucide-react";

function Landing() {
  const features = [
    {
      icon: <FileText />,
      title: "All your knowledge in one place",
      description: "Bring your documents, notes and ideas together in one searchable knowledge space."
    },
    {
      icon: <Sparkles />,
      title: "AI that understands your data",
      description: "Ask questions in natural language and get answers grounded in your own documents."
    },
    {
      icon: <Search />,
      title: "Find anything instantly",
      description: "Discover relevant information using intelligent semantic search."
    },
    {
      icon: <ShieldCheck />,
      title: "Your data, your control",
      description: "Run your AI locally with Ollama and keep your knowledge under your control."
    }
  ];

  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <Link to="/" className="brand">
          <span className="brand-icon"><Brain size={23} /></span>
          <span>second<span className="brand-highlight">brain</span></span>
        </Link>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="nav-login">Log in</Link>
          <Link to="/signup" className="button-primary nav-signup">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              YOUR PERSONAL AI KNOWLEDGE SPACE
            </div>

            <h1>
              Your knowledge.
              <br />
              <span>Your second brain.</span>
            </h1>

            <p className="hero-description">
              A smarter way to organize everything you know.
              Upload your documents, ask questions, and let AI
              connect the dots.
            </p>

            <div className="hero-actions">
              <Link to="/signup" className="button-primary">
                Start building your brain <ArrowRight size={18} />
              </Link>
              <a href="#how-it-works" className="button-secondary">
                Explore how it works
              </a>
            </div>

            <div className="hero-trust">
              <span><Check size={15} /> Locally powered AI</span>
              <span><Check size={15} /> Your knowledge, your control</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="preview-window">
              <div className="preview-header">
                <div className="window-dots">
                  <span></span><span></span><span></span>
                </div>
                <span>secondbrain / assistant</span>
                <Sparkles size={16} />
              </div>

              <div className="preview-body">
                <div className="preview-sidebar">
                  <div className="preview-logo"><Brain size={19} /></div>
                  <div className="preview-side-active"><MessageSquare size={17} /></div>
                  <div><FileText size={17} /></div>
                  <div><Database size={17} /></div>
                </div>

                <div className="preview-chat">
                  <div className="preview-greeting">
                    <span className="ai-avatar"><Sparkles size={20} /></span>
                    <h3>Ask your second brain.</h3>
                    <p>Your knowledge is ready when you are.</p>
                  </div>

                  <div className="user-message">
                    What did I learn about productivity?
                  </div>

                  <div className="ai-response">
                    <div className="response-label">
                      <Sparkles size={14} /> SECOND BRAIN
                    </div>
                    Based on your uploaded notes, here are three key
                    ideas about productivity:
                    <div className="response-point">
                      <span>01</span> Focus on deep work sessions.
                    </div>
                    <div className="response-point">
                      <span>02</span> Build consistent daily habits.
                    </div>
                    <div className="response-point">
                      <span>03</span> Reduce unnecessary distractions.
                    </div>
                    <div className="source-tag">
                      <FileText size={12} /> productivity-notes.pdf
                    </div>
                  </div>

                  <div className="preview-input">
                    <span>Ask anything about your knowledge...</span>
                    <div><ArrowRight size={16} /></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-tag">
              <Zap size={16} /> Powered by local AI
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-label">WHY SECONDBRAIN</span>
            <h2>Everything you know, <span>connected.</span></h2>
            <p>Stop searching through files. Start having conversations with your knowledge.</p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-label">SIMPLE BY DESIGN</span>
            <h2>Three steps to a <span>smarter you.</span></h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <Upload size={25} />
              <h3>Upload your knowledge</h3>
              <p>Add your PDFs, documents and notes to your personal knowledge base.</p>
            </div>

            <div className="step-card">
              <span className="step-number">02</span>
              <Brain size={25} />
              <h3>Let AI understand</h3>
              <p>Your documents are processed and indexed for intelligent retrieval.</p>
            </div>

            <div className="step-card">
              <span className="step-number">03</span>
              <MessageSquare size={25} />
              <h3>Ask anything</h3>
              <p>Ask questions and receive contextual answers from your own knowledge.</p>
            </div>
          </div>
        </section>

        <section className="cta-section" id="about">
          <Sparkles size={25} />
          <h2>Your mind is for creating.<br />Let Second Brain remember.</h2>
          <p>Build your personal knowledge space and make every idea count.</p>
          <Link to="/signup" className="button-primary">
            Get started for free <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <Link to="/" className="brand">
          <span className="brand-icon"><Brain size={20} /></span>
          <span>second<span className="brand-highlight">brain</span></span>
        </Link>
        <p>Think better. Remember everything.</p>
        <span>© 2026 Second Brain AI</span>
      </footer>
    </div>
  );
}

export default Landing;
