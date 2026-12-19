
import React, { useState, useEffect, useRef } from "react";
import api from "../services/api";
import "../styles/chat.css";

const Chat = () => {
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [loadingConversations, setLoadingConversations] = useState(true);

  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [editingConversation, setEditingConversation] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  const messagesEndRef = useRef(null);

  // Load conversations when the page opens
  useEffect(() => {
    fetchConversations();
  }, []);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Fetch all conversations
  const fetchConversations = async () => {
    try {
      setLoadingConversations(true);

      const response = await api.get("/chat/conversations");

      const data = response.data.data || [];

      setConversations(
        [...data].sort((a, b) => {
          if (a.isPinned !== b.isPinned) {
            return Number(b.isPinned) - Number(a.isPinned);
          }

          return new Date(b.updatedAt) - new Date(a.updatedAt);
        })
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load conversations."
      );
    } finally {
      setLoadingConversations(false);
    }
  };

  // Search conversations
  const searchConversations = async (value) => {
    setSearchQuery(value);

    if (!value.trim()) {
      fetchConversations();
      return;
    }

    try {
      const response = await api.get(
        `/chat/conversations/search?search=${encodeURIComponent(value)}`
      );

      setConversations(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to search conversations."
      );
    }
  };

  // Load selected conversation and its messages
  const loadConversation = async (conversationId) => {
    try {
      setLoadingHistory(true);
      setError("");

      const response = await api.get(
        `/chat/conversations/${conversationId}/messages`
      );

      const data = response.data.data;

      setActiveConversation(data.conversation);
      setMessages(data.messages || []);
      setInput("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load chat history."
      );
    } finally {
      setLoadingHistory(false);
    }
  };

  // Start a new conversation
  const startNewChat = () => {
    setActiveConversation(null);
    setMessages([]);
    setInput("");
    setError("");
    setEditingConversation(null);
    setNewTitle("");
  };

  // Send a message
  const sendMessage = async (e) => {
    e.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    setError("");
    setInput("");

    const temporaryMessage = {
      id: `temp-${Date.now()}`,
      role: "USER",
      content: question,
    };

    setMessages((previous) => [
      ...previous,
      temporaryMessage,
    ]);

    setLoading(true);

    try {
      const response = await api.post("/chat/messages", {
        conversationId: activeConversation?.id || undefined,
        message: question,
      });

      const result = response.data.data;

      setActiveConversation((previous) => ({
        ...(previous || {}),
        id: result.conversationId,
        title: previous?.title || question.slice(0, 60),
      }));

      setMessages((previous) => [
        ...previous.filter(
          (message) => message.id !== temporaryMessage.id
        ),
        result.userMessage,
        {
          ...result.assistantMessage,
          sources: result.sources || [],
        },
      ]);

      // Refresh conversation sidebar
      await fetchConversations();
    } catch (err) {
      setMessages((previous) =>
        previous.filter(
          (message) => message.id !== temporaryMessage.id
        )
      );

      setInput(question);

      setError(
        err.response?.data?.message ||
          "Unable to generate an AI response. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Rename conversation
  const renameConversation = async (conversationId) => {
    if (!newTitle.trim()) {
      setEditingConversation(null);
      return;
    }

    try {
      const response = await api.patch(
        `/chat/conversations/${conversationId}/rename`,
        {
          title: newTitle.trim(),
        }
      );

      const updatedConversation = response.data.data;

      setConversations((previous) =>
        previous.map((conversation) =>
          conversation.id === conversationId
            ? updatedConversation
            : conversation
        )
      );

      if (activeConversation?.id === conversationId) {
        setActiveConversation(updatedConversation);
      }

      setEditingConversation(null);
      setNewTitle("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to rename conversation."
      );
    }
  };

  // Pin or unpin conversation
  const togglePinConversation = async (conversation) => {
    try {
      const response = await api.patch(
        `/chat/conversations/${conversation.id}/pin`,
        {
          isPinned: !conversation.isPinned,
        }
      );

      const updatedConversation = response.data.data;

      setConversations((previous) =>
        previous
          .map((item) =>
            item.id === conversation.id
              ? updatedConversation
              : item
          )
          .sort((a, b) => {
            if (a.isPinned !== b.isPinned) {
              return Number(b.isPinned) - Number(a.isPinned);
            }

            return new Date(b.updatedAt) - new Date(a.updatedAt);
          })
      );

      if (activeConversation?.id === conversation.id) {
        setActiveConversation(updatedConversation);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update conversation pin."
      );
    }
  };

  // Delete conversation
  const deleteConversation = async (conversationId, e) => {
    e.stopPropagation();

    const confirmed = window.confirm(
      "Are you sure you want to delete this conversation?"
    );

    if (!confirmed) return;

    try {
      await api.delete(
        `/chat/conversations/${conversationId}`
      );

      setConversations((previous) =>
        previous.filter((item) => item.id !== conversationId)
      );

      if (activeConversation?.id === conversationId) {
        startNewChat();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete conversation."
      );
    }
  };

  // Handle Enter to send, Shift + Enter for a new line
  const handleInputKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (!loading && input.trim()) {
        sendMessage(e);
      }
    }
  };

  return (
    <div className="chat-page">

      {/* CONVERSATION SIDEBAR */}
      <aside className="chat-history">

        <div className="chat-history-header">
          <div className="chat-history-title">
            <h2>Conversations</h2>

            <button
              type="button"
              className="new-chat-button"
              onClick={startNewChat}
            >
              + New Chat
            </button>
          </div>

          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) =>
              searchConversations(e.target.value)
            }
            className="conversation-search"
          />
        </div>

        <div className="conversation-list">

          {loadingConversations && (
            <p className="empty-history">
              Loading conversations...
            </p>
          )}

          {!loadingConversations &&
            conversations.length === 0 && (
              <div className="empty-history">
                <p>No conversations yet.</p>
                <span>
                  Send your first message to create a conversation.
                </span>
              </div>
            )}

          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`conversation-item ${
                activeConversation?.id === conversation.id
                  ? "active"
                  : ""
              }`}
              onClick={() => {
                if (editingConversation !== conversation.id) {
                  loadConversation(conversation.id);
                }
              }}
            >
              {editingConversation === conversation.id ? (
                <input
                  autoFocus
                  value={newTitle}
                  onChange={(e) =>
                    setNewTitle(e.target.value)
                  }
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      renameConversation(conversation.id);
                    }

                    if (e.key === "Escape") {
                      setEditingConversation(null);
                    }
                  }}
                  onBlur={() =>
                    renameConversation(conversation.id)
                  }
                  className="rename-conversation-input"
                />
              ) : (
                <span className="conversation-title">
                  {conversation.isPinned ? "📌 " : ""}
                  {conversation.title || "New Conversation"}
                </span>
              )}

              <div className="conversation-actions">

                <button
                  type="button"
                  title="Rename"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingConversation(conversation.id);
                    setNewTitle(conversation.title || "");
                  }}
                >
                  ✎
                </button>

                <button
                  type="button"
                  title={
                    conversation.isPinned ? "Unpin" : "Pin"
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePinConversation(conversation);
                  }}
                >
                  {conversation.isPinned ? "★" : "☆"}
                </button>

                <button
                  type="button"
                  title="Delete"
                  onClick={(e) =>
                    deleteConversation(conversation.id, e)
                  }
                >
                  ×
                </button>

              </div>
            </div>
          ))}

        </div>
      </aside>

      {/* MAIN CHAT AREA */}
      <main className="chat-main">

        <header className="chat-header">
          <div>
            <h1>AI Assistant</h1>
            <p>
              Ask questions about your personal knowledge.
            </p>
          </div>

          <span className="ai-status">
            <span className="status-dot" />
            Local AI
          </span>
        </header>

        {/* MESSAGES */}
        <section className="chat-messages">

          {messages.length === 0 && !loadingHistory && (
            <div className="chat-welcome">
              <div className="welcome-icon">✦</div>

              <h2>What would you like to know?</h2>

              <p>
                Ask questions about your uploaded documents
                and let your Second Brain find the answers.
              </p>
            </div>
          )}

          {loadingHistory && (
            <div className="chat-loading">
              Loading conversation...
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`message-row ${
                message.role === "USER"
                  ? "user-message"
                  : "assistant-message"
              }`}
            >
              <div className="message-content">

                <div className="message-role">
                  {message.role === "USER"
                    ? "You"
                    : "Second Brain"}
                </div>

                <div className="message-text">
                  {message.content}
                </div>

                {message.sources?.length > 0 && (
                  <div className="message-sources">
                    <h4>Sources</h4>

                    {message.sources.map((source) => (
                      <div
                        key={source.id || source.chunkId}
                        className="source-item"
                      >
                        <strong>
                          {source.document?.originalName ||
                            source.documentName ||
                            "Document"}
                        </strong>

                        <p>{source.excerpt}</p>

                        <small>
                          Relevance:{" "}
                          {(
                            (source.relevanceScore || 0) * 100
                          ).toFixed(1)}
                          %
                        </small>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>
          ))}

          {loading && (
            <div className="message-row assistant-message">
              <div className="message-content">
                <div className="message-role">
                  Second Brain
                </div>

                <div className="typing-indicator">
                  Thinking...
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </section>

        {/* ERROR */}
        {error && (
          <div className="chat-error">
            {error}
          </div>
        )}

        {/* MESSAGE INPUT */}
        <form
          className="chat-input-area"
          onSubmit={sendMessage}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Ask anything about your documents..."
            rows={1}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
          >
            {loading ? "..." : "Send"}
          </button>
        </form>

        <p className="chat-disclaimer">
          Second Brain uses your local AI model and uploaded
          knowledge to generate responses.
        </p>

      </main>
    </div>
  );
};

export default Chat;
