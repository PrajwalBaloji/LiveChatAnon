import { Routes, Route } from "react-router-dom";
import AuthWrapper from "./components/AuthWrapper";
import PublicRoute from "./components/PublicRoute";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Search from "./pages/Search";
import Chats from "./pages/Chats";
import Chat from "./pages/Chat";
import ChatUserProfile from "./pages/ChatUserProfile";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignUp />
          </PublicRoute>
        }
      />
      <Route
        path="/*"
        element={
          <AuthWrapper>
            <div className="app">
              <Header />
              <main className="content">
                <Routes>
                  <Route path="/" element={<Search />} />
                  <Route path="/chats" element={<Chats />} />
                  <Route path="/chat/:dmId" element={<Chat />} />
                  <Route
                    path="/chat/:dmId/user/:partnerUserId"
                    element={<ChatUserProfile />}
                  />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </AuthWrapper>
        }
      />
    </Routes>
  );
}

export default App;
