
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/dashboard.css";
import "../styles/collection.css";
import api from "../services/api";

function getCollectionList(response) {
  const data = response.data?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.collections)) return data.collections;
  if (Array.isArray(data?.items)) return data.items;

  return [];
}

function getDocumentList(response) {
  const data = response.data?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.documents)) return data.documents;
  if (Array.isArray(data?.items)) return data.items;

  return [];
}

function getCollectionDetails(response) {
  const data = response.data?.data;

  return data?.collection || data;
}

function Collection() {
  const [collections, setCollections] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [selectedCollection, setSelectedCollection] = useState(null);

  const [collectionName, setCollectionName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedDocumentId, setSelectedDocumentId] = useState("");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchCollections = useCallback(async () => {
    try {
      const response = await api.get("/collections");
      setCollections(getCollectionList(response));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load collections."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDocuments = useCallback(async () => {
    try {
      const response = await api.get("/documents", {
        params: { page: 1, limit: 100 },
      });

      setDocuments(getDocumentList(response));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load documents."
      );
    }
  }, []);

  useEffect(() => {
    fetchCollections();
    fetchDocuments();
  }, [fetchCollections, fetchDocuments]);

  const openCollection = async (collection) => {
    setSelectedCollection(collection);
    setSelectedDocumentId("");
    setError("");
    setMessage("");
    setDetailsLoading(true);

    try {
      const response = await api.get(
        `/collections/${collection.id}`
      );

      setSelectedCollection(getCollectionDetails(response));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load this collection."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const getCollectionDocuments = () => {
    const entries = selectedCollection?.documents || [];

    return entries
      .map((entry) => entry.document || entry)
      .filter((document) => document && document.id);
  };

  const handleCreateCollection = async (e) => {
    e.preventDefault();

    const name = collectionName.trim();

    if (!name) {
      setError("Please enter a collection name.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await api.post("/collections", {
        name,
        description: description.trim(),
        color: "#8c78f7",
      });

      const created = response.data?.data?.collection ||
        response.data?.data;

      setMessage("Collection created successfully.");
      setCollectionName("");
      setDescription("");
      setShowCreateForm(false);

      await fetchCollections();

      if (created?.id) {
        await openCollection(created);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create collection."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRenameCollection = async () => {
    if (!selectedCollection) return;

    const newName = window.prompt(
      "Enter a new collection name:",
      selectedCollection.name
    );

    if (newName === null) return;

    if (!newName.trim()) {
      setError("Collection name cannot be empty.");
      return;
    }

    try {
      setError("");
      setMessage("");

      await api.patch(
        `/collections/${selectedCollection.id}`,
        { name: newName.trim() }
      );

      setMessage("Collection renamed successfully.");

      await fetchCollections();
      await openCollection({
        ...selectedCollection,
        name: newName.trim(),
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to rename collection."
      );
    }
  };

  const handleDeleteCollection = async (collection) => {
    const confirmed = window.confirm(
      `Delete the collection "${collection.name}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await api.delete(`/collections/${collection.id}`);

      if (selectedCollection?.id === collection.id) {
        setSelectedCollection(null);
      }

      setMessage("Collection deleted successfully.");
      await fetchCollections();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete collection."
      );
    }
  };

  const handleAddDocument = async (e) => {
    e.preventDefault();

    if (!selectedCollection || !selectedDocumentId) {
      setError("Please select a document.");
      return;
    }

    try {
      setError("");
      setMessage("");

      await api.post(
        `/collections/${selectedCollection.id}/documents`,
        { documentId: selectedDocumentId }
      );

      setMessage("Document added to collection successfully.");
      setSelectedDocumentId("");

      await openCollection(selectedCollection);
      await fetchCollections();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add document."
      );
    }
  };

  const handleRemoveDocument = async (document) => {
    if (!selectedCollection) return;

    const confirmed = window.confirm(
      `Remove "${document.originalName || document.name}" from this collection?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await api.delete(
        `/collections/${selectedCollection.id}/documents/${document.id}`
      );

      setMessage("Document removed from collection.");

      await openCollection(selectedCollection);
      await fetchCollections();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to remove document."
      );
    }
  };

  const collectionDocuments = getCollectionDocuments();

  const availableDocuments = documents.filter(
    (document) =>
      !collectionDocuments.some(
        (existing) => existing.id === document.id
      )
  );

  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <Link to="/" className="dashboard-brand">
          <span className="brand-icon">S</span>
          <span>
            Second<span className="brand-highlight">Brain</span>
          </span>
        </Link>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <Link to="/dashboard" className="sidebar-link">
            <span>▦</span> Overview
          </Link>

          <Link to="/chat" className="sidebar-link">
            <span>◉</span> AI Chat
          </Link>

          <Link to="/documents" className="sidebar-link">
            <span>▤</span> Documents
          </Link>

          <Link to="/collections" className="sidebar-link active">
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

      <main className="dashboard-main collection-main">
        <header className="dashboard-header">
          <div>
            <p className="header-date">YOUR PERSONAL KNOWLEDGE SPACE</p>
            <h1>Collections</h1>
            <p className="header-subtitle">
              Organize your documents into focused knowledge spaces.
            </p>
          </div>

          <div className="header-actions">
            <div className="header-avatar">U</div>
          </div>
        </header>

        {error && (
          <div className="collection-alert collection-alert-error" role="alert">
            {error}
          </div>
        )}

        {message && (
          <div className="collection-alert collection-alert-success" role="status">
            {message}
          </div>
        )}

        <section className="collection-toolbar">
          <div>
            <h2>Your collections</h2>
            <p>
              {collections.length}{" "}
              {collections.length === 1 ? "collection" : "collections"} created
            </p>
          </div>

          <button
            type="button"
            className="collection-primary-button"
            onClick={() => {
              setShowCreateForm((current) => !current);
              setError("");
            }}
          >
            + New collection
          </button>
        </section>

        {showCreateForm && (
          <form
            className="collection-create-form"
            onSubmit={handleCreateCollection}
          >
            <h3>Create a collection</h3>

            <label htmlFor="collection-name">Collection name</label>
            <input
              id="collection-name"
              value={collectionName}
              onChange={(e) => setCollectionName(e.target.value)}
              placeholder="e.g. Project Documentation"
              maxLength={100}
              required
            />

            <label htmlFor="collection-description">Description</label>
            <textarea
              id="collection-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this collection about?"
              rows={3}
              maxLength={500}
            />

            <div className="collection-form-actions">
              <button
                type="button"
                className="collection-secondary-button"
                onClick={() => setShowCreateForm(false)}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="collection-primary-button"
                disabled={saving}
              >
                {saving ? "Creating..." : "Create collection"}
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="collection-empty-state">
            Loading your collections...
          </div>
        ) : collections.length === 0 ? (
          <div className="collection-empty-state">
            <div className="collection-empty-icon">▧</div>
            <h3>No collections yet</h3>
            <p>
              Create your first collection to organize related documents
              in one place.
            </p>
            <button
              type="button"
              className="collection-primary-button"
              onClick={() => setShowCreateForm(true)}
            >
              Create your first collection
            </button>
          </div>
        ) : (
          <section className="collection-grid">
            {collections.map((collection) => (
              <article
                key={collection.id}
                className={`collection-card ${
                  selectedCollection?.id === collection.id
                    ? "collection-card-selected"
                    : ""
                }`}
              >
                <button
                  type="button"
                  className="collection-card-content"
                  onClick={() => openCollection(collection)}
                >
                  <div className="collection-card-icon">▧</div>
                  <h3>{collection.name}</h3>
                  <p>
                    {collection.description || "No description provided."}
                  </p>
                  <span className="collection-document-count">
                    {collection._count?.documents ?? 0} documents
                  </span>
                </button>

                <div className="collection-card-actions">
                  <button
                    type="button"
                    onClick={() => openCollection(collection)}
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    className="collection-delete-action"
                    onClick={() => handleDeleteCollection(collection)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {selectedCollection && (
          <section className="collection-details">
            <div className="collection-details-header">
              <div>
                <p className="collection-details-eyebrow">COLLECTION DETAILS</p>
                <h2>{selectedCollection.name}</h2>
                <p>
                  {selectedCollection.description ||
                    "Documents saved in this collection."}
                </p>
              </div>

              <div className="collection-details-actions">
                <button
                  type="button"
                  className="collection-secondary-button"
                  onClick={handleRenameCollection}
                >
                  Rename
                </button>

                <button
                  type="button"
                  className="collection-secondary-button"
                  onClick={() => setSelectedCollection(null)}
                >
                  Close
                </button>
              </div>
            </div>

            {detailsLoading ? (
              <p className="collection-loading">Loading documents...</p>
            ) : (
              <>
                <form
                  className="collection-add-document"
                  onSubmit={handleAddDocument}
                >
                  <select
                    value={selectedDocumentId}
                    onChange={(e) => setSelectedDocumentId(e.target.value)}
                    disabled={availableDocuments.length === 0}
                  >
                    <option value="">
                      {availableDocuments.length === 0
                        ? "No available documents to add"
                        : "Choose a document to add"}
                    </option>

                    {availableDocuments.map((document) => (
                      <option key={document.id} value={document.id}>
                        {document.originalName || document.name}
                      </option>
                    ))}
                  </select>

                  <button
                    type="submit"
                    className="collection-primary-button"
                    disabled={!selectedDocumentId}
                  >
                    + Add document
                  </button>
                </form>

                {collectionDocuments.length === 0 ? (
                  <div className="collection-empty-documents">
                    <h3>This collection is empty</h3>
                    <p>Add documents from your workspace to get started.</p>
                  </div>
                ) : (
                  <div className="collection-document-list">
                    {collectionDocuments.map((document) => (
                      <div
                        className="collection-document-row"
                        key={document.id}
                      >
                        <div className="collection-file-icon">
                          {(document.extension || "FILE")
                            .replace(".", "")
                            .toUpperCase()}
                        </div>

                        <div className="collection-file-info">
                          <strong>
                            {document.originalName || document.name}
                          </strong>
                          <span>{document.status || "Document"}</span>
                        </div>

                        <button
                          type="button"
                          className="collection-remove-button"
                          onClick={() => handleRemoveDocument(document)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        )}

        <footer className="dashboard-footer">
          SecondBrain · Your knowledge belongs to you.
        </footer>
      </main>
    </div>
  );
}

export default Collection;
