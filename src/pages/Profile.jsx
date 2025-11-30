import { useState } from "react";
import { useNavigate } from "react-router-dom";
import userService from "../services/userService";
import { logout } from "../api/auth";
import { deleteAccount, updateNickname } from "../api/user";

function Profile() {
  const navigate = useNavigate();
  const user = userService.getUser();
  const [nickname, setNickname] = useState(
    user?.nickname || user?.username || ""
  );
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveNickname = async () => {
    setIsLoading(true);
    try {
      const updatedUser = await updateNickname(nickname);
      userService.setUser(updatedUser);
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating nickname:", error);
      alert("Failed to update nickname");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to logout?")) return;

    setIsLoading(true);
    try {
      await logout();
      userService.deleteUser();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      // Still clear local state even if API call fails
      userService.deleteUser();
      navigate("/login");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete your account? This action cannot be undone."
      )
    )
      return;

    setIsLoading(true);
    try {
      await deleteAccount();
      userService.deleteUser();
      navigate("/login");
    } catch (error) {
      console.error("Delete account error:", error);
      alert("Failed to delete account");
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = () => {
    if (nickname) {
      return nickname.charAt(0).toUpperCase();
    }
    if (user?.username) {
      return user.username.charAt(0).toUpperCase();
    }
    return "U";
  };

  return (
    <div className="page">
      <div className="profile-container">
        <div className="profile-icon">
          <div className="profile-avatar">{getInitials()}</div>
        </div>

        <div className="profile-nickname-section">
          {isEditing ? (
            <div className="nickname-edit">
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="nickname-input"
                placeholder="Enter nickname"
                disabled={isLoading}
                autoFocus
              />
              <div className="nickname-actions">
                <button
                  onClick={handleSaveNickname}
                  className="save-button"
                  disabled={isLoading || !nickname.trim()}
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    const currentUser = userService.getUser();
                    setNickname(
                      currentUser?.nickname || currentUser?.username || ""
                    );
                    setIsEditing(false);
                  }}
                  className="cancel-button"
                  disabled={isLoading}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="nickname-display">
              <h2 className="nickname-text">
                {nickname || user?.username || "User"}
              </h2>
              <button
                onClick={() => setIsEditing(true)}
                className="edit-button"
                disabled={isLoading}
              >
                Edit
              </button>
            </div>
          )}
        </div>

        <div className="profile-actions">
          <button
            onClick={handleLogout}
            className="logout-button"
            disabled={isLoading}
          >
            Logout
          </button>
          <button
            onClick={handleDeleteAccount}
            className="delete-button"
            disabled={isLoading}
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
