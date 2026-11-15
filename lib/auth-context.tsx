"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, EducationalBackground, CareerInterest } from "@/types";
import { LocalStorageManager, DEFAULT_USER } from "./storage";

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  theme: "dark" | "light";
  toggleTheme: () => void;
  login: (email: string, password?: string) => Promise<boolean>;
  register: (
    fullName: string,
    email: string,
    background: EducationalBackground,
    careerInterest: CareerInterest
  ) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  awardXP: (amount: number) => void;
  isAuthModalOpen: boolean;
  authModalMode: "signin" | "signup";
  openAuthModal: (mode?: "signin" | "signup") => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"signin" | "signup">("signin");

  useEffect(() => {
    // Load persisted user & theme
    const persistedUser = LocalStorageManager.getUser();
    setUser(persistedUser);

    const savedTheme = localStorage.getItem("biosphere_theme_preference") as "dark" | "light" | null;
    const initialTheme = savedTheme || "dark";
    setTheme(initialTheme);
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("biosphere_theme_preference", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const login = async (email: string): Promise<boolean> => {
    const existing = LocalStorageManager.getUser();
    const updated = { ...existing, email };
    LocalStorageManager.saveUser(updated);
    setUser(updated);
    setIsAuthenticated(true);
    closeAuthModal();
    return true;
  };

  const register = async (
    fullName: string,
    email: string,
    background: EducationalBackground,
    careerInterest: CareerInterest
  ): Promise<boolean> => {
    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      fullName,
      email,
      role: "student",
      educationalBackground: background,
      careerInterest,
      xp: 250, // Welcome bonus
      streakDays: 1,
      longestStreak: 1,
      learningHours: 0.5,
      completedLessonsCount: 0,
      createdAt: new Date().toISOString(),
    };
    LocalStorageManager.saveUser(newUser);
    setUser(newUser);
    setIsAuthenticated(true);
    closeAuthModal();
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    const updated = LocalStorageManager.updateUser(updates);
    setUser(updated);
  };

  const awardXP = (amount: number) => {
    const updated = LocalStorageManager.awardXP(amount);
    setUser(updated);
  };

  const openAuthModal = (mode: "signin" | "signup" = "signin") => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        theme,
        toggleTheme,
        login,
        register,
        logout,
        updateProfile,
        awardXP,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
