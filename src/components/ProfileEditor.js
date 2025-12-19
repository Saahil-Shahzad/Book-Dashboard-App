import React, { useState } from "react";

// SECTION 1: ProfileEditor Component
// Goal: Understand how to manage and update objects in state

const ProfileEditor = () => {
  // Task 3: Use useState with an object to hold profile data
  // The state holds an object with name and age properties
  const [profile, setProfile] = useState({
    name: "John Doe",
    age: 25,
  });

  // Task 4: Update each property independently using the spread operator
  // Handler for updating the name
  const handleNameChange = (e) => {
    // Using spread operator to copy existing properties
    // and then override only the name property
    setProfile({
      ...profile, // Copy all existing properties
      name: e.target.value, // Override name with new value
    });
  };

  // Handler for updating the age
  const handleAgeChange = (e) => {
    // Using spread operator to preserve other properties
    // and update only the age
    setProfile({
      ...profile, // Copy all existing properties
      age: e.target.value, // Override age with new value
    });
  };

  return (
    <div className="section">
      <h2 className="section-title">Profile Editor</h2>

      <div className="profile-editor">
        {/* Task 1: Display name and age */}
        <div className="profile-display">
          <h3>Current Profile</h3>
          <p>
            <strong>Name:</strong> {profile.name}
          </p>
          <p>
            <strong>Age:</strong> {profile.age}
          </p>
        </div>

        {/* Task 2: Add input fields to update user's name and age */}
        <div className="input-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={profile.name}
            onChange={handleNameChange}
            placeholder="Enter your name"
          />
        </div>

        <div className="input-group">
          <label htmlFor="age">Age:</label>
          <input
            type="number"
            id="age"
            value={profile.age}
            onChange={handleAgeChange}
            placeholder="Enter your age"
            min="0"
            max="150"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileEditor;
