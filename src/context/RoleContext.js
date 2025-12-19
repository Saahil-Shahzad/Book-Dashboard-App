import React, { createContext, useState, useContext } from "react";

// SECTION 3: Create RoleContext to store user role ('user' or 'admin')
// This context will be used to manage global state for user roles

// Create the context with default values
const RoleContext = createContext();

// RoleProvider component to wrap the app and provide role state
export const RoleProvider = ({ children }) => {
  // State to hold the current role - defaults to 'user'
  const [role, setRole] = useState("user");

  // Function to toggle between 'user' and 'admin' roles
  const toggleRole = () => {
    setRole((prevRole) => (prevRole === "user" ? "admin" : "user"));
  };

  // Value object containing state and functions to be shared
  const value = {
    role,
    toggleRole,
    isAdmin: role === "admin", // Helper to check if current role is admin
  };

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
};

// Custom hook to easily access the RoleContext
// This makes it easier to use the context in components
export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return context;
};

export default RoleContext;
