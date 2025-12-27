import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  const login = (data) => {
    setUser(data.user);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, }}>
      {children}
    </AuthContext.Provider>
  );
};

// (1)Create AuthContext.js
// “I created an AuthContext to store authentication-related data globally.”
// (2)Create AuthProvider wrapper
// “The provider wraps the app and makes auth data accessible to all components.”
// (3) Need to Wrap your (AuthProvider) app with AuthProvider
