import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import socketService from "../services/socketService";
import userService from "../services/userService";
import { getMessages } from "../api/chats";

function Chat() {
  const { dmId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { name = "Anonymous", partnerUserId } = location.state || {};
  console.log({ partnerUserId });

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const currentUser = userService.getUser();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Fetch messages
    const fetchMessages = async () => {
      try {
        setIsLoading(true);
        const fetchedMessages = await getMessages(dmId);
        setMessages(fetchedMessages || []);
      } catch (error) {
        console.error("Error fetching messages:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessages();

    // Ensure socket is connected
    socketService.getSocket();

    // Join DM room
    socketService.emit("join-dm", dmId);

    // Listen for new messages
    const handleMessage = (data) => {
      console.log("Received new-message:", data);
      setMessages((prev) => {
        // Check if message already exists to avoid duplicates
        const exists = prev.some(
          (msg) =>
            (msg._id === data._id || msg.id === data.id) &&
            msg.message === data.message
        );
        if (exists) {
          return prev;
        }
        return [...prev, data];
      });
    };

    socketService.on("new-message", handleMessage);
    console.log("Listening for new-message events");

    return () => {
      console.log("Cleaning up new-message listener");
      socketService.off("new-message", handleMessage);
      socketService.emit("leave-dm", dmId);
    };
  }, [dmId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    socketService.emit("send-message", {
      dmId,
      message: message.trim(),
    });

    setMessage("");
  };

  return (
    <div className="chat-page">
      <div className="chat-header">
        <button className="back-button" onClick={() => navigate("/chats")}>
          ←
        </button>
        <div
          className="chat-header-info"
          onClick={() => {
            console.log({ partnerUserId });

            if (partnerUserId) {
              navigate(`/chat/${dmId}/user/${partnerUserId}`);
            }
          }}
          style={{ cursor: partnerUserId ? "pointer" : "default" }}
        >
          <div className="chat-header-avatar">
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2) || "?"}
          </div>
          <div className="chat-header-name">{name}</div>
        </div>
      </div>

      <div className="chat-messages">
        {isLoading ? (
          <div className="chat-loading">Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="chat-empty">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((msg, index) => {
            const isOwnMessage =
              currentUser && msg.sender && msg.sender._id === currentUser._id;
            return (
              <div
                key={msg.id || msg._id || index}
                className={`message ${
                  isOwnMessage ? "message-own" : "message-other"
                }`}
              >
                <div className="message-content">{msg.message}</div>
                {msg.timestamp && (
                  <div className="message-time">
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSendMessage}>
        <input
          type="text"
          className="chat-input"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          type="submit"
          className="chat-send-button"
          disabled={!message.trim()}
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default Chat;
