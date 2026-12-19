
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import "../styles/dashboard.css";
import api from "../services/api";

const recentChats = [
  {
    title: "Explain my project architecture",
    preview: "Your project follows a modular architecture...",
    date: "Today",
  },
  {
    title: "Summarize meeting notes",
    preview: "The main discussion points were...",
    date: "Yesterday",
  },
  {
    title: "Database optimization ideas",
    preview: "Based on your uploaded documentation...",
    date: "Nov 22",
  },
];

function formatSize(bytes) {
  if (!bytes) return "0 KB";

  const size = Number(bytes);

  if (size >= 1024 * 1024) {
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  }

  return `${(size / 1024).toFixed(1)} KB`;
}

function formatDate(date) {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getDocumentType(extension) {
  return (extension || "").replace(".", "").toUpperCase();
}

function Dashboard() {
  const fileInputRef = useRef(null);

  const [documents, setDocuments] = useState([]);
  const [totalDocuments, setTotalDocuments] = useState(0);
  const [totalChunks, setTotalChunks] = useState(0);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchDocuments = useCallback(async () => {
    try {
      setError("");

      const response = await api.get("/documents", {
        params: {
          page: 1,
          limit: 5,
        },
      });

      const result = response.data?.data || {};

      const documentList = Array.isArray(result)
        ? result
        : result.documents || result.items || [];

      setDocuments(documentList);

      const total =
        result.pagination?.total ??
        result.total ??
        result.totalDocuments ??
        documentList.length;

      setTotalDocuments(Number(total));

      const chunks = documentList.reduce(
        (sum, document) =>
          sum + Number(
            document._count?.chunks ??
            document.totalChunks ??
            0
          ),
        0
      );

      setTotalChunks(chunks);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your documents."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

const handleFileUpload = async (e) => {
  const file = e.target.files?.[0];

  if (!file || uploading) return;

  const allowedExtensions = [".pdf", ".docx", ".txt", ".md"];
  const extension = file.name
    .slice(file.name.lastIndexOf("."))
    .toLowerCase();

  if (!allowedExtensions.includes(extension)) {
    setError("Only PDF, DOCX, TXT and MD files are supported.");
    e.target.value = "";
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    setError("File size must not exceed 10 MB.");
    e.target.value = "";
    return;
  }

  const formData = new FormData();
  formData.append("document", file, file.name);

  setUploading(true);
  setError("");
  setMessage("");

  try {
    const response = await api.post("/documents/upload", formData);

    setMessage(
      response.data?.message || "Document uploaded successfully."
    );

    await fetchDocuments();
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Document upload failed. Please try again."
    );
  } finally {
    setUploading(false);
    e.target.value = "";
  }
};

  const handleDownload = async (document) => {
    try {
      setError("");

      const response = await api.get(
        `/documents/${document.id}/download`,
        { responseType: "blob" }
      );

      const blobUrl = window.URL.createObjectURL(response.data);
      const link = window.document.createElement("a");

      link.href = blobUrl;
      link.download = document.originalName || document.name;

      window.document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      setError("Unable to download this document.");
    }
  };

  const handleDelete = async (document) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${document.originalName || document.name}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await api.delete(`/documents/${document.id}`);

      setMessage("Document deleted successfully.");
      await fetchDocuments();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete this document."
      );
    }
  };

  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <Link to="/" className="dashboard-brand">
          <span className="brand-icon">S</span>
          <span>Second<span className="brand-highlight">Brain</span></span>
        </Link>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <Link to="/dashboard" className="sidebar-link active">
            <span>▦</span> Overview
          </Link>

          <Link to="/chat" className="sidebar-link">
            <span>◉</span> AI Chat
          </Link>

          <Link to="/documents" className="sidebar-link">
            <span>▤</span> Documents
          </Link>

          <Link to="/collections" className="sidebar-link">
            <span>▧</span> Collections
          </Link>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">PERSONAL</p>

          <Link to="/history" className="sidebar-link">
            <span>◷</span> Chat History
          </Link>

          <Link to="/settings" className="sidebar-link">
            <span>⚙</span> Settings
          </Link>
        </div>

        <div className="sidebar-bottom">
          <div className="storage-card">
            <div className="storage-heading">
              <span>Storage</span>
              <span>—</span>
            </div>
            <div className="storage-track">
              <div className="storage-progress" />
            </div>
            <p>Storage tracking coming soon</p>
          </div>

          <div className="sidebar-user">
            <div className="user-avatar">U</div>
            <div>
              <strong>Your Workspace</strong>
              <span>Free plan</span>
            </div>
            <span className="user-menu">···</span>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="header-date">YOUR PERSONAL KNOWLEDGE SPACE</p>
            <h1>Good morning 👋</h1>
            <p className="header-subtitle">
              Your knowledge, all in one place. What would you like to explore?
            </p>
          </div>

          <div className="header-actions">
            <button className="icon-button" title="Notifications">♧</button>
            <div className="header-avatar">U</div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div className="welcome-content">
            <span className="welcome-tag">✦ YOUR AI KNOWLEDGE ASSISTANT</span>
            <h2>Think better. Remember everything.</h2>
            <p>
              Ask questions, connect ideas, and discover insights from your
              personal documents.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link to="/chat" className="welcome-button">
                Start a conversation <span>→</span>
              </Link>

              <button
                type="button"
                className="welcome-button"
                onClick={handleUploadClick}
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Upload document"}
                <span>↑</span>
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt,.md"
              onChange={handleFileUpload}
              style={{ display: "none" }}
            />
          </div>

          <div className="welcome-decoration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="brain-symbol">✧</div>
          </div>
        </section>

        {error && (
          <p role="alert" style={{ color: "#ef6464", margin: "12px 0" }}>
            {error}
          </p>
        )}

        {message && (
          <p role="status" style={{ color: "#35b879", margin: "12px 0" }}>
            {message}
          </p>
        )}

        <section className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon purple">▤</div>
            <p>Total documents</p>
            <h3>{loading ? "..." : totalDocuments}</h3>
            <span>Across your workspace</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">◉</div>
            <p>Conversations</p>
            <h3>—</h3>
            <span>Chat integration coming next</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">✦</div>
            <p>Knowledge chunks</p>
            <h3>{loading ? "..." : totalChunks}</h3>
            <span>From the five recent documents</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">◷</div>
            <p>Last activity</p>
            <h3>{documents.length ? formatDate(documents[0].updatedAt || documents[0].createdAt) : "—"}</h3>
            <span>Latest document activity</span>
          </div>
        </section>

        <section className="dashboard-content-grid">
          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent documents</h3>
                <p>Your latest uploaded files</p>
              </div>
              <Link to="/documents" className="panel-link">
                View all →
              </Link>
            </div>

            <div className="document-list">
              {loading ? (
                <p style={{ padding: "20px" }}>Loading documents...</p>
              ) : documents.length === 0 ? (
                <div style={{ padding: "24px", textAlign: "center" }}>
                  <p>No documents uploaded yet.</p>
                  <button
                    type="button"
                    className="panel-link"
                    onClick={handleUploadClick}
                  >
                    Upload your first document
                  </button>
                </div>
              ) : (
                documents.map((doc) => (
                  <div className="document-row" key={doc.id}>
                    <div className="file-icon">
                      {getDocumentType(doc.extension)}
                    </div>

                    <div className="document-info">
                      <strong>{doc.originalName || doc.name}</strong>
                      <span>
                        {formatSize(doc.size)} · {formatDate(doc.createdAt)}
                        {" · "}
                        {doc.status}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="more-button"
                      title="Download document"
                      onClick={() => handleDownload(doc)}
                    >
                      ↓
                    </button>

                    <button
                      type="button"
                      className="more-button"
                      title="Delete document"
                      onClick={() => handleDelete(doc)}
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent conversations</h3>
                <p>Continue where you left off</p>
              </div>
              <Link to="/history" className="panel-link">View all →</Link>
            </div>

            <div className="conversation-list">
              {recentChats.map((chat) => (
                <Link to="/chat" className="conversation-row" key={chat.title}>
                  <div className="conversation-icon">✧</div>
                  <div className="conversation-info">
                    <strong>{chat.title}</strong>
                    <span>{chat.preview}</span>
                    <small>{chat.date}</small>
                  </div>
                  <span className="conversation-arrow">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          SecondBrain · Your knowledge belongs to you.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
