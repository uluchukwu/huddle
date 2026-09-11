import { useEffect, useRef, useState } from "react";
import { useChannels } from "../hooks/useChannels";
import { useMessages } from "../hooks/useMessages";
import { useSendMessage } from "../hooks/useSendMessage";
import { useJoinChannel } from "../hooks/useJoinChannel";
import { useCreateChannel } from "../hooks/useCreateChannel";
import { useGetDm } from "../hooks/useGetDm";
import { useDmConversation } from "../hooks/useDmConversation";

export default function MessageChannel() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const { data: channels, isLoading, isError } = useChannels();
  const [selectedChannelId, setSelectedChannelId] = useState(null);
  const [selectedDmUserId, setSelectedDmUserId] = useState(null);
  const joinChannelMutation = useJoinChannel();
  const createChannelMutation = useCreateChannel();
  const { data: conversations } = useGetDm();
  const {
  data: dmMessages,
  isLoading: dmLoading,
  isError: dmError,
} = useDmConversation(selectedDmUserId);
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [createChannelOpen, setCreateChannelOpen] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");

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
           <button type="button" onClick={() => setCreateChannelOpen(true)}>
  +
</button>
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

  {conversations?.map((conversation) => (
    <button
  key={conversation.userId}
  className="direct-message"
  onClick={() => {
    setSelectedDmUserId(conversation.userId);
    setMobileMenuOpen(false);
  }}
>
      <span className="avatar purple">
        {conversation.name
          ?.split(" ")
          .map((name) => name[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()}
      </span>

      {conversation.name}
    </button>
  ))}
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
           <h2>
  {selectedDmUserId
    ? conversations?.find(
        (conversation) => conversation.userId === selectedDmUserId
      )?.name || "Direct message"
    : `# ${selectedChannel?.name || "Select a channel"}`}
</h2>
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
      {createChannelOpen && (
  <div className="create-channel-overlay">
    <div className="create-channel-modal">
      <div className="create-channel-header">
        <h3>Create a channel</h3>

        <button
          type="button"
          onClick={() => setCreateChannelOpen(false)}
        >
          ×
        </button>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();

          const name = newChannelName.trim();

          if (!name) {
            return;
          }

          createChannelMutation.mutate(
            { name },
            {
              onSuccess: () => {
                setNewChannelName("");
                setCreateChannelOpen(false);
              },
            }
          );
        }}
      >
        <label htmlFor="new-channel-name">CHANNEL NAME</label>

        <input
          id="new-channel-name"
          type="text"
          placeholder="e.g. project-team"
          value={newChannelName}
          onChange={(event) => setNewChannelName(event.target.value)}
        />

        <div className="create-channel-actions">
          <button
            type="button"
            onClick={() => {
              setNewChannelName("");
              setCreateChannelOpen(false);
            }}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={
              !newChannelName.trim() ||
              createChannelMutation.isPending
            }
          >
            {createChannelMutation.isPending ? "Creating..." : "Create"}
          </button>
        </div>

        {createChannelMutation.isError && (
          <p className="message-status">
            {createChannelMutation.error?.message ||
              "Unable to create channel."}
          </p>
        )}
      </form>
    </div>
  </div>
)}
    </main>
  );
}
