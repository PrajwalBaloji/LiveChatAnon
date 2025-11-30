class UserService {
  constructor() {
    this.user = null;
    this.loadUser();
  }

  loadUser() {
    try {
      const userData = localStorage.getItem("userData");
      this.user = userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error("Error loading user data:", error);
      this.user = null;
    }
  }

  getUser() {
    if (!this.user) {
      this.loadUser();
    }
    return this.user;
  }

  setUser(userData) {
    try {
      localStorage.setItem("userData", JSON.stringify(userData));
      this.user = userData;
    } catch (error) {
      console.error("Error setting user data:", error);
    }
  }

  deleteUser() {
    try {
      localStorage.removeItem("userData");
      this.user = null;
    } catch (error) {
      console.error("Error deleting user data:", error);
    }
  }

  isAuthenticated() {
    return this.getUser() !== null;
  }

  updateUser(updates) {
    const currentUser = this.getUser();
    if (currentUser) {
      const updatedUser = { ...currentUser, ...updates };
      this.setUser(updatedUser);
      return updatedUser;
    }
    return null;
  }
}

const userService = new UserService();

export default userService;
