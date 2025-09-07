"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { AuthContextType, User } from "../lib/type";
import { toast } from "react-toastify";
import {
  checkUsernameExists,
  loginUser,
  registerUser,
} from "../services/authService";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (identifier: string, password: string) => {
    try {
      const user = await loginUser(identifier, password);
      if (user) {
        setUser(user);
        setIsAuthenticated(true);
        localStorage.setItem("user", JSON.stringify(user));
        toast.success("Login successful");
      } else {
        toast.error("Invalid username or password or not registered yet");
      }
    } catch (error) {
      toast.error(`Login failed ${error}`);
    }
  };

  const register = async (
    email: string,
    username: string,
    password: string
  ) => {
    try {
      const exists = await checkUsernameExists(username);
      if (exists) {
        toast.error("Username already taken");
        return;
      } else {
        const newUser = await registerUser(email, username, password);
        setUser(newUser);
        setIsAuthenticated(true);
        localStorage.setItem("user", JSON.stringify(newUser));
        localStorage.setItem(`items-${newUser.id}`, JSON.stringify([]))
        toast.success("Registration successful");
      }
    } catch (error) {
      toast.error(`Registration failed ${error}`);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setIsAuthenticated(false);
    toast("Logged out");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
