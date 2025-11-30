import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getDMs } from "../api/chats";
import userService from "../services/userService";

function Chats() {
  const navigate = useNavigate();
  const [dms, setDms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const currentUser = userService.getUser();
  console.log({ currentUser });

  const handleChatClick = (dm) => {
    let partnerUserId = null;
    const members = dm.members;
    if (members && Array.isArray(members)) {
      // Members are objects, find the one that is not the current user
      const partner = members.find((member) => {
        const memberId = member._id;
        return memberId !== currentUser?._id;
      });

      // Extract userId from partner object
      if (partner) {
        partnerUserId = partner._id;
      }
    }
    console.log({ partnerUserId, currentUserId: currentUser?._id, members });

    navigate(`/chat/${dm.id || dm._id}`, {
      state: { name: dm.name, partnerUserId },
    });
  };

  useEffect(() => {
    const fetchDMs = async () => {
      try {
        setIsLoading(true);
        const data = await getDMs();
        console.log({ data });

        setDms(data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch DMs");
        console.error("Error fetching DMs:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDMs();
  }, []);

  if (isLoading) {
    return (
      <div className="page">
        <h2>Chats</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <h2>Chats</h2>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Chats</h2>
      {dms.length === 0 ? (
        <p>No chats yet</p>
      ) : (
        <div className="dms-container">
          {dms.map((dm) => {
            console.log({ dm });

            const initials =
              dm.name
                ?.split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2) || "?";
            return (
              <div
                key={dm.id || dm._id}
                className="dm-card"
                onClick={() => handleChatClick(dm)}
              >
                <div className="dm-avatar">{initials}</div>
                <div className="dm-content">
                  <div className="dm-name">{dm.name}</div>
                  {dm.lastMessage && (
                    <div className="dm-preview">{dm.lastMessage}</div>
                  )}
                </div>
                {dm.lastMessageTime && (
                  <div className="dm-meta">
                    <div className="dm-time">{dm.lastMessageTime}</div>
                    {dm.unreadCount > 0 && (
                      <div className="dm-unread">{dm.unreadCount}</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Chats;
