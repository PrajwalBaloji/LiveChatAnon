import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import userService from "../services/userService";
import socketService from "../services/socketService";

function AuthWrapper({ children }) {
  const user = userService.getUser();

  useEffect(() => {
    if (user) {
      // Connect socket when user is authenticated
      socketService.connect();
    } else {
      // Disconnect socket when user logs out
      socketService.disconnect();
    }

    return () => {
      if (!user) {
        socketService.disconnect();
      }
    };
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default AuthWrapper;
