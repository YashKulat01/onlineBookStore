import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const value = useMemo(() => ({
    user,
    isAdmin: user?.role?.roleName === "ROLE_ADMIN" || user?.role?.roleName === "ADMIN",
    signIn(token, nextUser) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(nextUser));
      setUser(nextUser);
    },
    signOut() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
