import React from "react";
import { RoleProvider } from "./context/RoleContext";
import ProfileEditor from "./components/ProfileEditor";
import RoleSwitcher from "./components/RoleSwitcher";
import BookList from "./components/BookList";

// Main App Component
// Combines all sections of Lab 14: Book Dashboard App

function App() {
  return (
    // Wrap entire app in RoleProvider for global role state access
    <RoleProvider>
      <div className="app-container">
        {/* App Header */}
        <header className="app-header">
          <h1>📖 Book Dashboard App</h1>
        </header>

        {/* Section 1: Profile Editor - State with Objects */}
        <ProfileEditor />

        {/* Section 3: Role Switcher - Global State with useContext */}
        <div className="section">
          <h2 className="section-title">Role Management</h2>
          <RoleSwitcher />
        </div>

        {/* Section 2 & Final Project: Book List with CRUD operations */}
        <BookList />
      </div>
    </RoleProvider>
  );
}

export default App;
