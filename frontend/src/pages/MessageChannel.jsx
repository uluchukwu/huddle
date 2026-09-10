import { useEffect, useRef, useState } from "react";
import { useChannels } from "../hooks/useChannels";
import { useMessages } from "../hooks/useMessages";
import { useSendMessage } from "../hooks/useSendMessage";
import { useJoinChannel } from "../hooks/useJoinChannel";

export default function MessageChannel() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const { data: channels, isLoading, isError } = useChannels();
  const joinChannelMutation = useJoinChannel();
  const [selectedChannelId, setSelectedChannelId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedChannel =
    channels?.find((channel) => channel.id === selectedChannelId) ||
    channels?.[0];

  useEffect(() => {
    if (!selectedChannelId && channels?.length) {
      joinChannelMutation.mutate(channels[0].id, {
        onSuccess: () => {
          setSelectedChannelId(channels[0].id);
        },
      });
    }
  }, [channels, selectedChannelId]);

  const [messageText, setMessageText] = useState("");
  const messagesEndRef = useRef(null);

  const {
    data: messages,
    isLoading: messagesLoading,
    isError: messagesError,
  } = useMessages(selectedChannel?.id);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessageMutation = useSendMessage();

  if (isLoading) {
    return <main className="channel-page">Loading channels...</main>;
  }

  if (isError) {
    return <main className="channel-page">Unable to load channels.</main>;
  }

  if (!channels?.length) {
    return <main className="channel-page">No channels available.</main>;
  }

  return (
    <main className="channel-page">
      <aside className={`sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-header">
          <div className="logo">H</div>
          <h2>Huddle</h2>
        </div>

        <div className="channel-section">
          <div className="section-header">
            <span>CHANNELS</span>
            <button>+</button>
          </div>

          {channels?.map((channel) => (
            <button
              key={channel.id}
              className={`channel ${
                selectedChannel?.id === channel.id ? "active" : ""
              }`}
              onClick={() => {
                setSelectedChannelId(channel.id);
                setMobileMenuOpen(false);

                joinChannelMutation.mutate(channel.id);
              }}
            >
              # {channel.name}
            </button>
          ))}
        </div>

        <div className="channel-section direct-messages">
          <div className="section-header">
            <span>DIRECT MESSAGES</span>
            <button>+</button>
          </div>

          <button className="direct-message">
            <span className="avatar purple">MC</span>
            Maya Chen
          </button>

          <button className="direct-message">
            <span className="avatar orange">DO</span>
            Daniel Obi
          </button>

          <button className="direct-message">
            <span className="avatar pink">PN</span>
            Priya Nair
          </button>
        </div>

        <div className="current-user">
          <div className="current-user-avatar">
            <span className="avatar teal">
              {user?.name
                ?.split(" ")
                .map((name) => name[0])
                .join("")
                .slice(0, 2)
                .toUpperCase() || "U"}
            </span>

            <span className="online-indicator"></span>
          </div>

          <div>
            <strong>{user?.name || "User"}</strong>
            <small>{user?.email || "Active"}</small>
          </div>
        </div>
      </aside>

      <section className="chat-area">
        <header className="chat-header">
          <button
            className="mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>

          <div>
            <h2># {selectedChannel?.name || "Select a channel"}</h2>
          </div>

          <div className="chat-actions">
            <button>♙</button>
            <button>⌕</button>
          </div>
        </header>

        <div className="messages">
          <div className="date-divider">
            <span>Today</span>
          </div>

          <div className="welcome-message">
            🎉 {user?.name || "New user"} joined Huddle — say hello!
          </div>

          {messagesLoading && (
            <p className="message-status">Loading messages...</p>
          )}

          {messagesError && (
            <p className="message-status">Unable to load messages.</p>
          )}
          {!messagesLoading && !messagesError && !messages?.length && (
            <p className="message-status">
              No messages yet. Start the conversation!
            </p>
          )}

          {messages?.map((message) => {
            const isOwnMessage = message.senderId === user?.id;

            return (
              <article className="message" key={message.id}>
                <span className={`avatar ${isOwnMessage ? "teal" : "purple"}`}>
                  {isOwnMessage
                    ? user?.name
                        ?.split(" ")
                        .map((name) => name[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()
                    : "U"}
                </span>
                <div className="message-content">
                  <div className="message-meta">
                    <strong>{message.senderName || message.senderId}</strong>
                    <span>
                      {new Date(message.createdAt).toLocaleTimeString([], {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <p>{message.text}</p>
                  <div className="message-actions">
                    <button type="button">😊</button>
                    <button type="button">👍</button>
                    <button type="button">✅</button>
                    <button type="button">↩</button>
                  </div>
                </div>
              </article>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        <form
          className="message-form"
          onSubmit={(event) => {
            event.preventDefault();

            if (!selectedChannel || !messageText.trim()) {
              return;
            }

            sendMessageMutation.mutate(
              {
                channelId: selectedChannel.id,
                text: messageText.trim(),
              },
              {
                onSuccess: () => {
                  setMessageText("");
                },
              },
            );
          }}
        >
          <div className="composer-toolbar">
            <button type="button">B</button>
            <button type="button">I</button>
            <button type="button">&lt;/&gt;</button>
            <button type="button" className="toolbar-divider">
              🔗
            </button>
          </div>

          <div className="composer-input">
            <textarea
              placeholder={`Message # ${selectedChannel?.name || "channel"}`}
              value={messageText}
              onChange={(event) => setMessageText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />

            <button type="button">😊</button>
            <button type="button">📎</button>
            <button
              type="submit"
              disabled={
                !messageText.trim() ||
                !selectedChannel ||
                sendMessageMutation.isPending
              }
            >
              {sendMessageMutation.isPending ? "..." : "➤"}
            </button>
          </div>

          <small>Enter to send · Shift+Enter for new line</small>
        </form>

        {sendMessageMutation.isError && (
          <p className="message-status">
            {sendMessageMutation.error?.message || "Unable to send message."}
          </p>
        )}
      </section>
    </main>
  );
}
