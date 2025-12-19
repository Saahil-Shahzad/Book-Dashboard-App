import React, { useState, useEffect } from "react";

// Inline EditForm Component for updating book info
// Used when admin clicks "Edit" on a book

const EditForm = ({ book, onSave, onCancel }) => {
  // Local state for form fields, initialized with book data
  const [formData, setFormData] = useState({
    title: "",
    author: "",
  });

  // Update form data when book prop changes
  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
      });
    }
  }, [book]);

  // Handle input changes using spread operator to update nested state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, // Preserve other form fields
      [name]: value, // Update the changed field dynamically
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate that fields are not empty
    if (formData.title.trim() && formData.author.trim()) {
      // Pass updated data back to parent with original id
      onSave({
        ...book, // Keep original book properties (like id)
        ...formData, // Override with updated form data
      });
    }
  };

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label>Title:</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Book title"
          required
        />
      </div>

      <div className="input-group">
        <label>Author:</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Author name"
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="save-btn">
          💾 Save
        </button>
        <button type="button" className="cancel-btn" onClick={onCancel}>
          ✖ Cancel
        </button>
      </div>
    </form>
  );
};

export default EditForm;
