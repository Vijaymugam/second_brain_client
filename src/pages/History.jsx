
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  MessageSquare,
  MoreHorizontal,
  Pin,
  PinOff,
  Pencil,
  Trash2,
  Clock3,
  MessageCircle,
  X,
  Check,
  Sparkles,
} from "lucide-react";

const initialHistory = [
  {
    id: 1,
    title: "Understanding React performance",
    preview: "We discussed useMemo, useCallback and React rendering...",
    date: "Today",
    time: "10:42 AM",
    messages: 18,
    pinned: true,
  },
  {
    id: 2,
    title: "My project architecture",
    preview: "Let's organize the backend using Express and Prisma...",
    date: "Today",
    time: "09:15 AM",
    messages: 24,
    pinned: false,
  },
  {
    id: 3,
    title: "Learning machine learning",
    preview: "Explain supervised and unsupervised learning...",
    date: "Yesterday",
    time: "08:30 PM",
    messages: 12,
    pinned: false,
  },
  {
    id: 4,
    title: "Database optimization notes",
    preview: "Here are the main ways to improve query performance...",
    date: "Yesterday",
    time: "03:20 PM",
    messages: 9,
    pinned: false,
  },
  {
    id: 5,
    title: "Business ideas for developers",
    preview: "Let's explore SaaS ideas that can scale...",
    date: "Previous 7 Days",
    time: "Monday",
    messages: 31,
    pinned: false,
  },
  {
    id: 6,
    title: "JavaScript interview preparation",
    preview: "Closures, promises, event loop and async/await...",
    date: "Previous 7 Days",
    time: "Sunday",
    messages: 16,
    pinned: false,
  },
];

function History() {
  const navigate = useNavigate();

  const [conversations, setConversations] = useState(initialHistory);
  const [search, setSearch] = useState("");
  const [activeMenu, setActiveMenu] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const filteredConversations = useMemo(() => {
    const query = search.toLowerCase().trim();

    return conversations.filter(
      (chat) =>
        chat.title.toLowerCase().includes(query) ||
        chat.preview.toLowerCase().includes(query)
    );
  }, [conversations, search]);

  const pinnedChats = filteredConversations.filter((chat) => chat.pinned);

  const groups = [
    {
      title: "Today",
      chats: filteredConversations.filter(
        (chat) => chat.date === "Today" && !chat.pinned
      ),
    },
    {
      title: "Yesterday",
      chats: filteredConversations.filter(
        (chat) => chat.date === "Yesterday" && !chat.pinned
      ),
    },
    {
      title: "Previous 7 Days",
      chats: filteredConversations.filter(
        (chat) => chat.date === "Previous 7 Days" && !chat.pinned
      ),
    },
  ];

  const togglePin = (id) => {
    setConversations((current) =>
      current.map((chat) =>
        chat.id === id ? { ...chat, pinned: !chat.pinned } : chat
      )
    );
    setActiveMenu(null);
  };

  const deleteChat = (id) => {
    setConversations((current) => current.filter((chat) => chat.id !== id));
    setActiveMenu(null);
  };

  const startRename = (chat) => {
    setEditingId(chat.id);
    setEditTitle(chat.title);
    setActiveMenu(null);
  };

  const saveRename = (id) => {
    const title = editTitle.trim();

    if (!title) return;

    setConversations((current) =>
      current.map((chat) =>
        chat.id === id ? { ...chat, title } : chat
      )
    );

    setEditingId(null);
    setEditTitle("");
  };

  const clearHistory = () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear all conversation history?"
    );

    if (confirmed) {
      setConversations([]);
      setActiveMenu(null);
    }
  };

  const renderChat = (chat) => (
    <div className="history-item" key={chat.id}>
      <div
        className="history-item-icon"
        onClick={() => navigate("/chat")}
        role="button"
        tabIndex={0}
      >
        <MessageSquare size={18} />
      </div>

      <div
        className="history-item-content"
        onClick={() => navigate("/chat")}
        role="button"
        tabIndex={0}
      >
        {editingId === chat.id ? (
          <div className="history-rename" onClick={(e) => e.stopPropagation()}>
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveRename(chat.id);
                if (e.key === "Escape") setEditingId(null);
              }}
              autoFocus
            />
            <button onClick={() => saveRename(chat.id)} aria-label="Save title">
              <Check size={16} />
            </button>
            <button onClick={() => setEditingId(null)} aria-label="Cancel rename">
              <X size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="history-item-title">
              {chat.title}
              {chat.pinned && <Pin size={13} className="history-pin-icon" />}
            </div>
            <p>{chat.preview}</p>
          </>
        )}
      </div>

      <div className="history-item-meta">
        <span>{chat.time}</span>
        <span className="history-message-count">
          <MessageCircle size={13} />
          {chat.messages}
        </span>
      </div>

      <div className="history-menu-wrapper">
        <button
          className="history-more-btn"
          onClick={() =>
            setActiveMenu(activeMenu === chat.id ? null : chat.id)
          }
          aria-label="Conversation options"
        >
          <MoreHorizontal size={19} />
        </button>

        {activeMenu === chat.id && (
          <div className="history-dropdown">
            <button onClick={() => togglePin(chat.id)}>
              {chat.pinned ? <PinOff size={15} /> : <Pin size={15} />}
              {chat.pinned ? "Unpin conversation" : "Pin conversation"}
            </button>
            <button onClick={() => startRename(chat)}>
              <Pencil size={15} />
              Rename
            </button>
            <button
              className="history-delete-option"
              onClick={() => deleteChat(chat.id)}
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="history-layout">
      <aside className="history-sidebar">
        <div className="history-brand">
          <div className="history-brand-icon">
            <Sparkles size={20} />
          </div>
          <span>Second<span>Brain</span></span>
        </div>

        <button className="history-new-chat" onClick={() => navigate("/chat")}>
          <Plus size={17} />
          New conversation
        </button>

        <nav className="history-nav">
          <button onClick={() => navigate("/dashboard")}>
            <Clock3 size={18} />
            Dashboard
          </button>
          <button onClick={() => navigate("/chat")}>
            <MessageSquare size={18} />
            AI Chat
          </button>
          <button onClick={() => navigate("/documents")}>
            <MessageCircle size={18} />
            Documents
          </button>
          <button onClick={() => navigate("/collections")}>
            <Pin size={18} />
            Collections
          </button>
          <button className="active">
            <Clock3 size={18} />
            Chat History
          </button>
        </nav>

        <div className="history-sidebar-bottom">
          <button onClick={() => navigate("/settings")}>
            Settings
          </button>
          <div className="history-user">
            <div className="history-avatar">U</div>
            <div>
              <strong>Your Workspace</strong>
              <span>Personal account</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="history-main">
        <header className="history-header">
          <div>
            <span className="history-eyebrow">YOUR WORKSPACE</span>
            <h1>Chat History</h1>
            <p>Find and continue your previous conversations.</p>
          </div>

          <button
            className="history-create-btn"
            onClick={() => navigate("/chat")}
          >
            <Plus size={17} />
            New chat
          </button>
        </header>

        <section className="history-content">
          <div className="history-toolbar">
            <div className="history-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch("")} aria-label="Clear search">
                  <X size={16} />
                </button>
              )}
            </div>

            <button className="history-clear-btn" onClick={clearHistory}>
              <Trash2 size={15} />
              Clear history
            </button>
          </div>

          <div className="history-summary">
            <span>
              <strong>{filteredConversations.length}</strong> conversations
            </span>
            <span>Sorted by most recent</span>
          </div>

          {pinnedChats.length > 0 && (
            <section className="history-group">
              <div className="history-group-heading">
                <Pin size={15} />
                <h2>Pinned</h2>
                <span>{pinnedChats.length}</span>
              </div>
              <div className="history-list">
                {pinnedChats.map(renderChat)}
              </div>
            </section>
          )}

          {groups.map(
            (group) =>
              group.chats.length > 0 && (
                <section className="history-group" key={group.title}>
                  <div className="history-group-heading">
                    <h2>{group.title}</h2>
                    <span>{group.chats.length}</span>
                  </div>
                  <div className="history-list">
                    {group.chats.map(renderChat)}
                  </div>
                </section>
              )
          )}

          {filteredConversations.length === 0 && (
            <div className="history-empty">
              <div className="history-empty-icon">
                <MessageSquare size={25} />
              </div>
              <h3>No conversations found</h3>
              <p>
                {search
                  ? "Try another search term."
                  : "Your conversations will appear here when you start chatting."}
              </p>
              <button onClick={() => navigate("/chat")}>
                <Plus size={16} />
                Start a conversation
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default History;
