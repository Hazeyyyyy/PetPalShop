import { createContext, useState } from "react";
import { loginUser, registerUser, logoutUser } from "../api/authApi";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (email, password) => {
    const response = await loginUser({
      email,
      password,
    });

    setUser(response.user);
    localStorage.setItem("user", JSON.stringify(response.user));

    return response;
  };

  const register = async (name, email, password) => {
    const response = await registerUser({
      name,
      email,
      password,
    });

    return response;
  };

  // Logout user
  const logout = () => {
    logoutUser();
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};