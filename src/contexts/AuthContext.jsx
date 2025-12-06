// export const useAuth = () => useContext(AuthContext);
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext({
  user: null,
  setUser: () => {},
});

export const AuthProvider = ({ children }) => {
  // Default developer user to bypass login during local development
  const defaultUser = { username: "dev", role: "OWNER", userId: "dev" };

  const [user, setUserState] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : defaultUser;
    } catch {
      return defaultUser;
    }
  });

  // Mark auth as ready immediately since we're auto-logging a dev user
  const [authReady, setAuthReady] = useState(true);

  // Ensure localStorage has the default user when none exists
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      localStorage.setItem("user", JSON.stringify(defaultUser));
    }
  }, []);

  // 🟩 Modified setUser to save to localStorage
  const setUser = (userData) => {
    setUserState(userData);
    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
    } else {
      localStorage.removeItem("user");
    }
  };

  // Add logout function
  const logout = async () => {
    // Keep developer workflow simple: revert to default user instead of fully unauthenticated
    setUser(defaultUser);
    localStorage.setItem("user", JSON.stringify(defaultUser));
  };

  if (!authReady) {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #a8ff78 0%, #78ffd6 100%)"
    }}>
      <div style={{ textAlign: "center" }}>
        <img src="/assets/logo2.png" alt="GreenLeaf Logo" style={{ width: 80, marginBottom: 24 }} />
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-[#165E52] border-solid mx-auto mb-4"></div>
        <div style={{ color: "#165E52", fontWeight: "bold", fontSize: 20 }}>Loading...</div>
      </div>
    </div>
  );
}
  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
