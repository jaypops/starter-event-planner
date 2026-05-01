"use client"

import React, { createContext } from "react"

export const AuthContext = createContext(undefined)

export const AuthProvider = ({ children }) => {
  const value = {
    user: null,
    isAuthenticated: false,
    login: () => {},
    register: () => {},
    logout: () => {},
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = React.useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
