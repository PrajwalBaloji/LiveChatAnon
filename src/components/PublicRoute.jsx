import { Navigate } from "react-router-dom";
import userService from "../services/userService";

function PublicRoute({ children }) {
  const user = userService.getUser();

  // If authenticated, redirect to home
  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PublicRoute;

