import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/document.css";

const initialDocuments = [
  { id: 1, name: "Project Documentation.pdf", type: "PDF", size: "2.4 MB", date: "Nov 26, 2026", status: "Processed" },
  { id: 2, name: "Meeting Notes.docx", type: "DOCX", size: "840 KB", date: "Nov 25, 2026", status: "Processed" },
  { id: 3, name: "System Design.md", type: "MD", size: "120 KB", date: "Nov 22, 2026", status: "Processed" },
  { id: 4, name: "Research Paper.pdf", type: "PDF", size: "3.1 MB", date: "Nov 20, 2026", status: "Processed" },
  { id: 5, name: "Product Roadmap.docx", type: "DOCX", size: "560 KB", date: "Nov 18, 2026", status: "Processed" },
];

function Documents() {
  const fileInputRef = useRef(null);
  const [documents, setDocuments] = useState(initialDocuments);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All files");
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files) => {
    const selectedFiles = Array.from(files);

    const newDocuments = selectedFiles.map((file, index) => {
      const extension = file.name.split(".").pop().toUpperCase();

      return {
        id: Date.now() + index,
        name: file.name,
        type: extension,
        size: formatSize(file.size),
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        status: "Pending upload",
        file,
      };
    });

    setDocuments((previous) => [...newDocuments, ...previous]);
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "All files" ||
      doc.type === filter.toUpperCase();

    return matchesSearch && matchesFilter;
  });

  const removeDocument = (id) => {
    setDocuments((previous) => previous.filter((doc) => doc.id !== id));
  };

  return (
    <div className="documents-page">
      <aside className="documents-sidebar">
        <Link to="/dashboard" className="documents-brand">
          <span className="documents-brand-icon">S</span>
          <span>Second<span>Brain</span></span>
        </Link>

        <p className="documents-sidebar-label">WORKSPACE</p>
        <Link to="/dashboard" className="documents-nav-link">▦ Overview</Link>
        <Link to="/chat" className="documents-nav-link">◉ AI Chat</Link>
        <Link to="/documents" className="documents-nav-link selected">▤ Documents</Link>
        <Link to="/collections" className="documents-nav-link">▧ Collections</Link>

        <p className="documents-sidebar-label personal-label">PERSONAL</p>
        <Link to="/history" className="documents-nav-link">◷ Chat History</Link>
        <Link to="/settings" className="documents-nav-link">⚙ Settings</Link>

        <div className="documents-sidebar-bottom">
          <div className="documents-user-avatar">U</div>
          <div>
            <strong>Your Workspace</strong>
            <span>Free plan</span>
          </div>
        </div>
      </aside>

      <main className="documents-main">
        <header className="documents-header">
          <div>
            <p className="documents-eyebrow">YOUR KNOWLEDGE BASE</p>
            <h1>Documents</h1>
            <p>Manage and organize the knowledge you share with your AI.</p>
          </div>

          <button
            className="upload-primary-button"
            onClick={() => fileInputRef.current?.click()}
          >
            <span>＋</span> Upload files
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt,.md,.csv"
            hidden
            onChange={(event) => {
              handleFiles(event.target.files);
              event.target.value = "";
            }}
          />
        </header>

        <section
          className={`document-dropzone ${dragging ? "drag-active" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
        >
          <div className="dropzone-icon">↑</div>
          <h2>Drop your documents here</h2>
          <p>Or click below to browse files from your computer</p>
          <button
            className="browse-button"
            onClick={() => fileInputRef.current?.click()}
          >
            Browse files
          </button>
          <span className="dropzone-formats">
            PDF, DOCX, TXT, MD and CSV · Maximum 10 MB per file
          </span>
        </section>

        <section className="document-overview">
          <div className="document-overview-card">
            <span className="overview-icon purple">▤</span>
            <div>
              <span>Total documents</span>
              <strong>{documents.length}</strong>
            </div>
          </div>

          <div className="document-overview-card">
            <span className="overview-icon green">✓</span>
            <div>
              <span>Processed</span>
              <strong>{documents.filter((doc) => doc.status === "Processed").length}</strong>
            </div>
          </div>

          <div className="document-overview-card">
            <span className="overview-icon orange">◷</span>
            <div>
              <span>Pending upload</span>
              <strong>{documents.filter((doc) => doc.status === "Pending upload").length}</strong>
            </div>
          </div>
        </section>

        <section className="documents-library">
          <div className="library-heading">
            <div>
              <h2>All documents</h2>
              <p>Your uploaded knowledge and files</p>
            </div>
            <span className="document-count">{documents.length} files</span>
          </div>

          <div className="document-toolbar">
            <div className="document-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search documents..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="document-filter"
            >
              <option>All files</option>
              <option>PDF</option>
              <option>DOCX</option>
              <option>TXT</option>
              <option>MD</option>
              <option>CSV</option>
            </select>
          </div>

          <div className="document-table">
            <div className="document-table-header">
              <span>NAME</span>
              <span>FILE SIZE</span>
              <span>DATE ADDED</span>
              <span>STATUS</span>
              <span></span>
            </div>

            {filteredDocuments.map((doc) => (
              <div className="document-table-row" key={doc.id}>
                <div className="table-document-name">
                  <div className={`table-file-icon ${doc.type.toLowerCase()}`}>
                    {doc.type.slice(0, 4)}
                  </div>
                  <strong>{doc.name}</strong>
                </div>

                <span className="table-muted">{doc.size}</span>
                <span className="table-muted">{doc.date}</span>

                <span className={`document-status ${
                  doc.status === "Processed" ? "processed" : "pending"
                }`}>
                  {doc.status}
                </span>

                <button
                  className="document-delete-button"
                  title="Remove from this preview"
                  onClick={() => removeDocument(doc.id)}
                >
                  ×
                </button>
              </div>
            ))}

            {filteredDocuments.length === 0 && (
              <div className="documents-empty">
                <span>⌕</span>
                <h3>No documents found</h3>
                <p>Try another search or upload a document.</p>
              </div>
            )}
          </div>
        </section>

        <footer className="documents-footer">
          SecondBrain · Your knowledge belongs to you.
        </footer>
      </main>
    </div>
  );
}

export default Documents;