
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  LayoutDashboard,
  MessageSquare,
  Files,
  FolderOpen,
  Clock3,
  Settings as SettingsIcon,
  User,
  Palette,
  Brain,
  Database,
  Shield,
  Bell,
  ChevronRight,
  Save,
  Moon,
  Sun,
  Monitor,
  Check,
  HardDrive,
  RefreshCw,
} from "lucide-react";

function Settings() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "Second Brain User",
    email: "user@example.com",
    bio: "Building my personal knowledge base.",
  });

  const [appearance, setAppearance] = useState({
    theme: "dark",
    compactMode: false,
    animations: true,
  });

  const [aiSettings, setAiSettings] = useState({
    provider: "ollama",
    model: "llama3.2",
    temperature: "0.7",
    responseLength: "balanced",
    useKnowledgeBase: true,
    showSources: true,
  });

  const [notifications, setNotifications] = useState({
    uploadComplete: true,
    processingComplete: true,
    productUpdates: false,
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "ai", label: "AI preferences", icon: Brain },
    { id: "storage", label: "Storage", icon: Database },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy & security", icon: Shield },
  ];

  const updateProfile = (field, value) => {
    setProfile((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const updateAppearance = (field, value) => {
    setAppearance((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const updateAI = (field, value) => {
    setAiSettings((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const updateNotification = (field, value) => {
    setNotifications((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const saveSettings = () => {
    // Frontend prototype only. Database persistence will be added later.
    setSaved(true);
  };

  const renderToggle = (checked, onChange) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`settings-toggle ${checked ? "enabled" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <>
            <div className="settings-section-heading">
              <h2>Profile information</h2>
              <p>Manage your personal account details.</p>
            </div>

            <div className="settings-profile-card">
              <div className="settings-large-avatar">
                {profile.name.charAt(0).toUpperCase() || "U"}
              </div>
              <div>
                <strong>{profile.name || "Your profile"}</strong>
                <span>Personal workspace</span>
              </div>
            </div>

            <div className="settings-form-grid">
              <div className="settings-field">
                <label>Full name</label>
                <input
                  value={profile.name}
                  onChange={(e) => updateProfile("name", e.target.value)}
                  placeholder="Enter your name"
                />
              </div>

              <div className="settings-field">
                <label>Email address</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => updateProfile("email", e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div className="settings-field full-width">
                <label>About you</label>
                <textarea
                  rows="4"
                  value={profile.bio}
                  onChange={(e) => updateProfile("bio", e.target.value)}
                  placeholder="Tell us about yourself..."
                />
              </div>
            </div>

            <div className="settings-info-note">
              Profile changes are currently stored only in this page's state.
            </div>
          </>
        );

      case "appearance":
        return (
          <>
            <div className="settings-section-heading">
              <h2>Appearance</h2>
              <p>Customize how Second Brain looks and feels.</p>
            </div>

            <div className="settings-option-block">
              <h3>Theme</h3>
              <p>Choose your preferred appearance.</p>

              <div className="settings-theme-options">
                {[
                  { id: "dark", label: "Dark", icon: Moon },
                  { id: "light", label: "Light", icon: Sun },
                  { id: "system", label: "System", icon: Monitor },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      className={`settings-theme-card ${
                        appearance.theme === item.id ? "selected" : ""
                      }`}
                      onClick={() => updateAppearance("theme", item.id)}
                    >
                      <Icon size={22} />
                      <span>{item.label}</span>
                      {appearance.theme === item.id && (
                        <Check size={15} className="theme-check" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="settings-divider" />

            <div className="settings-preference-row">
              <div>
                <strong>Compact mode</strong>
                <p>Reduce spacing between interface elements.</p>
              </div>
              {renderToggle(appearance.compactMode, (value) =>
                updateAppearance("compactMode", value)
              )}
            </div>

            <div className="settings-preference-row">
              <div>
                <strong>Interface animations</strong>
                <p>Enable subtle transitions and animations.</p>
              </div>
              {renderToggle(appearance.animations, (value) =>
                updateAppearance("animations", value)
              )}
            </div>
          </>
        );

      case "ai":
        return (
          <>
            <div className="settings-section-heading">
              <h2>AI preferences</h2>
              <p>Configure how your local AI assistant responds.</p>
            </div>

            <div className="settings-ai-notice">
              <Sparkles size={19} />
              <div>
                <strong>Local AI configuration</strong>
                <p>
                  Second Brain is designed to use Ollama on your computer.
                  These selections are not connected to Ollama yet.
                </p>
              </div>
            </div>

            <div className="settings-form-grid">
              <div className="settings-field">
                <label>AI provider</label>
                <select
                  value={aiSettings.provider}
                  onChange={(e) => updateAI("provider", e.target.value)}
                >
                  <option value="ollama">Ollama (Local)</option>
                </select>
              </div>

              <div className="settings-field">
                <label>Model name</label>
                <select
                  value={aiSettings.model}
                  onChange={(e) => updateAI("model", e.target.value)}
                >
                  <option value="llama3.2">Llama 3.2</option>
                  <option value="llama3.1">Llama 3.1</option>
                  <option value="mistral">Mistral</option>
                  <option value="gemma2">Gemma 2</option>
                </select>
              </div>

              <div className="settings-field">
                <label>Temperature</label>
                <select
                  value={aiSettings.temperature}
                  onChange={(e) => updateAI("temperature", e.target.value)}
                >
                  <option value="0.2">0.2 — More precise</option>
                  <option value="0.5">0.5 — Balanced</option>
                  <option value="0.7">0.7 — Creative</option>
                  <option value="1.0">1.0 — More varied</option>
                </select>
                <span className="settings-field-hint">
                  Controls how varied the AI responses are.
                </span>
              </div>

              <div className="settings-field">
                <label>Response length</label>
                <select
                  value={aiSettings.responseLength}
                  onChange={(e) =>
                    updateAI("responseLength", e.target.value)
                  }
                >
                  <option value="short">Short</option>
                  <option value="balanced">Balanced</option>
                  <option value="detailed">Detailed</option>
                </select>
              </div>
            </div>

            <div className="settings-divider" />

            <div className="settings-preference-row">
              <div>
                <strong>Use my knowledge base</strong>
                <p>Answer questions using your uploaded documents.</p>
              </div>
              {renderToggle(aiSettings.useKnowledgeBase, (value) =>
                updateAI("useKnowledgeBase", value)
              )}
            </div>

            <div className="settings-preference-row">
              <div>
                <strong>Show source references</strong>
                <p>Display document sources used to generate answers.</p>
              </div>
              {renderToggle(aiSettings.showSources, (value) =>
                updateAI("showSources", value)
              )}
            </div>
          </>
        );

      case "storage":
        return (
          <>
            <div className="settings-section-heading">
              <h2>Storage & documents</h2>
              <p>Review your workspace storage configuration.</p>
            </div>

            <div className="settings-storage-card">
              <div className="settings-storage-icon">
                <HardDrive size={23} />
              </div>
              <div className="settings-storage-info">
                <strong>Workspace storage</strong>
                <span>Sample usage — not connected to your database</span>
                <div className="settings-storage-bar">
                  <span />
                </div>
                <small>1.2 GB used of 5 GB sample limit</small>
              </div>
            </div>

            <div className="settings-storage-details">
              <div>
                <span>Documents</span>
                <strong>850 MB</strong>
              </div>
              <div>
                <span>Embeddings</span>
                <strong>250 MB</strong>
              </div>
              <div>
                <span>Other data</span>
                <strong>100 MB</strong>
              </div>
            </div>

            <div className="settings-divider" />

            <div className="settings-preference-row">
              <div>
                <strong>Document processing</strong>
                <p>Uploaded files will be prepared for AI search.</p>
              </div>
              <span className="settings-status">Planned</span>
            </div>

            <div className="settings-preference-row">
              <div>
                <strong>Embedding storage</strong>
                <p>Document embeddings will be stored with your data.</p>
              </div>
              <span className="settings-status">Planned</span>
            </div>
          </>
        );

      case "notifications":
        return (
          <>
            <div className="settings-section-heading">
              <h2>Notifications</h2>
              <p>Choose which updates you want to receive.</p>
            </div>

            <div className="settings-preference-row">
              <div>
                <strong>Upload completed</strong>
                <p>Notify me when a document upload finishes.</p>
              </div>
              {renderToggle(notifications.uploadComplete, (value) =>
                updateNotification("uploadComplete", value)
              )}
            </div>

            <div className="settings-preference-row">
              <div>
                <strong>Document processing</strong>
                <p>Notify me when AI processing is complete.</p>
              </div>
              {renderToggle(notifications.processingComplete, (value) =>
                updateNotification("processingComplete", value)
              )}
            </div>

            <div className="settings-preference-row">
              <div>
                <strong>Product updates</strong>
                <p>Receive information about new features.</p>
              </div>
              {renderToggle(notifications.productUpdates, (value) =>
                updateNotification("productUpdates", value)
              )}
            </div>
          </>
        );

      case "privacy":
        return (
          <>
            <div className="settings-section-heading">
              <h2>Privacy & security</h2>
              <p>Manage your account security and personal data.</p>
            </div>

            <div className="settings-security-card">
              <div className="settings-security-icon">
                <Shield size={22} />
              </div>
              <div>
                <strong>Local-first AI</strong>
                <p>
                  Your planned AI workflow uses a local Ollama model instead
                  of sending prompts to a paid cloud AI API.
                </p>
              </div>
            </div>

            <div className="settings-security-row">
              <div>
                <strong>Password</strong>
                <p>Manage your account password.</p>
              </div>
              <button onClick={() => navigate("/forgot-password")}>
                Reset password <ChevronRight size={15} />
              </button>
            </div>

            <div className="settings-security-row">
              <div>
                <strong>Account data</strong>
                <p>Data export and account deletion will be implemented later.</p>
              </div>
              <span className="settings-status">Coming soon</span>
            </div>

            <div className="settings-security-row">
              <div>
                <strong>Active sessions</strong>
                <p>Review and manage signed-in devices.</p>
              </div>
              <span className="settings-status">Coming soon</span>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="settings-layout">
      <aside className="settings-sidebar">
        <div className="settings-brand">
          <div className="settings-brand-icon">
            <Sparkles size={20} />
          </div>
          <span>Second<span>Brain</span></span>
        </div>

        <button
          className="settings-new-chat"
          onClick={() => navigate("/chat")}
        >
          <MessageSquare size={17} />
          New conversation
        </button>

        <nav className="settings-main-nav">
          <button onClick={() => navigate("/dashboard")}>
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button onClick={() => navigate("/chat")}>
            <MessageSquare size={18} /> AI Chat
          </button>
          <button onClick={() => navigate("/documents")}>
            <Files size={18} /> Documents
          </button>
          <button onClick={() => navigate("/collections")}>
            <FolderOpen size={18} /> Collections
          </button>
          <button onClick={() => navigate("/history")}>
            <Clock3 size={18} /> Chat History
          </button>
        </nav>

        <div className="settings-sidebar-bottom">
          <button className="active">
            <SettingsIcon size={18} /> Settings
          </button>
          <div className="settings-user">
            <div className="settings-user-avatar">U</div>
            <div>
              <strong>Your Workspace</strong>
              <span>Personal account</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="settings-main">
        <header className="settings-header">
          <div>
            <span className="settings-eyebrow">WORKSPACE PREFERENCES</span>
            <h1>Settings</h1>
            <p>Manage your account and customize your experience.</p>
          </div>
        </header>

        <div className="settings-body">
          <aside className="settings-tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  className={activeTab === tab.id ? "active" : ""}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSaved(false);
                  }}
                >
                  <Icon size={17} />
                  {tab.label}
                  <ChevronRight size={15} className="settings-tab-arrow" />
                </button>
              );
            })}
          </aside>

          <section className="settings-panel">
            {renderContent()}

            <div className="settings-panel-footer">
              <span className={saved ? "settings-saved" : ""}>
                {saved ? (
                  <>
                    <Check size={15} /> Changes saved in this session
                  </>
                ) : (
                  "Changes are not saved to your account yet."
                )}
              </span>

              <button className="settings-save-btn" onClick={saveSettings}>
                <Save size={16} />
                Save changes
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Settings;
