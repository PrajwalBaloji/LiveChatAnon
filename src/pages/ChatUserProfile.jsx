import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserById, deleteMessages, deleteDM } from "../api/chats";

function ChatUserProfile() {
  const { dmId, partnerUserId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeletingMessages, setIsDeletingMessages] = useState(false);
  const [isDeletingDM, setIsDeletingDM] = useState(false);

  console.log({ partnerUserId });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        setUser(null); // Reset user state when fetching new user
        const userData = await getUserById(partnerUserId);
        setUser(userData);
      } catch (error) {
        console.error("Error fetching user:", error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (partnerUserId) {
      fetchUser();
    } else {
      setUser(null);
      setIsLoading(false);
    }
  }, [partnerUserId]);

  const handleDeleteMessages = async () => {
    if (!window.confirm("Are you sure you want to delete all messages?")) {
      return;
    }

    try {
      setIsDeletingMessages(true);
      await deleteMessages(dmId);
      navigate(`/chat/${dmId}`);
    } catch (error) {
      console.error("Error deleting messages:", error);
      alert("Failed to delete messages");
    } finally {
      setIsDeletingMessages(false);
    }
  };

  const handleDeleteDM = async () => {
    if (
      !window.confirm(
        "Are you sure you want to remove this chat? This will delete the entire conversation."
      )
    ) {
      return;
    }

    try {
      setIsDeletingDM(true);
      await deleteDM(dmId);
      navigate("/chats");
    } catch (error) {
      console.error("Error deleting DM:", error);
      alert("Failed to delete chat");
    } finally {
      setIsDeletingDM(false);
    }
  };

  if (isLoading) {
    return (
      <div className="page">
        <div className="profile-container">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page">
        <div className="profile-container">
          <p>User not found</p>
        </div>
      </div>
    );
  }

  const initials =
    user.nickname
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "?";

  return (
    <div className="page">
      <div className="profile-container">
        <div className="profile-avatar">{initials}</div>
        <div className="nickname-text">{user.nickname || "Anonymous"}</div>
        <div className="profile-actions">
          <button
            className="delete-button"
            onClick={handleDeleteMessages}
            disabled={isDeletingMessages || isDeletingDM}
          >
            {isDeletingMessages ? "Deleting..." : "Delete Messages"}
          </button>
          <button
            className="delete-button delete-dm-button"
            onClick={handleDeleteDM}
            disabled={isDeletingMessages || isDeletingDM}
          >
            {isDeletingDM ? "Removing..." : "Remove Chat"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatUserProfile;
