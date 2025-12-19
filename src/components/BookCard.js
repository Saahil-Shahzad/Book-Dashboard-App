import React, { useState } from "react";
import { useRole } from "../context/RoleContext";
import EditForm from "./EditForm";

// BookCard Component
// Displays individual book information
// Shows different UI based on user role (admin vs user)

const BookCard = ({ book, onDelete, onUpdate }) => {
  // Get role information from context
  const { isAdmin } = useRole();

  // Local state to track if edit mode is active
  const [isEditing, setIsEditing] = useState(false);

  // Handle edit button click
  const handleEditClick = () => {
    setIsEditing(true);
  };

  // Handle save from edit form
  const handleSave = (updatedBook) => {
    onUpdate(updatedBook);
    setIsEditing(false);
  };

  // Handle cancel edit
  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div className="book-card">
      {/* Book Information - Always visible */}
      <h3>📚 {book.title}</h3>
      <p className="author">✍️ by {book.author}</p>
      <p className="book-id">ID: {book.id}</p>

      {/* Conditional rendering based on role and edit state */}
      {isEditing ? (
        // Show inline edit form when editing
        <EditForm book={book} onSave={handleSave} onCancel={handleCancel} />
      ) : (
        // Show action buttons only for admin users
        isAdmin && (
          <div className="card-actions">
            <button className="edit-btn" onClick={handleEditClick}>
              ✏️ Edit
            </button>
            <button className="delete-btn" onClick={() => onDelete(book.id)}>
              🗑️ Delete
            </button>
          </div>
        )
      )}
    </div>
  );
};

export default BookCard;
