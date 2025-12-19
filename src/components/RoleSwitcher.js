import React from "react";
import { useRole } from "../context/RoleContext";

// SECTION 3: RoleSwitcher Component
// Shows and toggles the current user role using context

const RoleSwitcher = () => {
  // Access role state and toggle function from context
  const { role, toggleRole, isAdmin } = useRole();

  return (
    <div className="role-switcher">
      <span>Current Role:</span>
      {/* Display current role with conditional styling */}
      <span className={`role-badge ${isAdmin ? "admin" : "user"}`}>
        {role.toUpperCase()}
      </span>
      {/* Button to toggle between roles */}
      <button className="toggle-btn" onClick={toggleRole}>
        Switch to {isAdmin ? "User" : "Admin"}
      </button>
    </div>
  );
};

export default RoleSwitcher;
