import React, { useState } from "react";
import { useRole } from "../context/RoleContext";
import BookCard from "./BookCard";

// SECTION 2 & FINAL PROJECT: BookList Component
// Manages an array of book objects in state
// Implements CRUD operations (Create, Read, Update, Delete)

const BookList = () => {
  // Get role information from context for conditional rendering
  const { isAdmin } = useRole();

  // Task 1: Use useState to hold an array of objects
  // Each book has: id, title, author
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" },
    { id: 4, title: "Pride and Prejudice", author: "Jane Austen" },
    { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger" },
  ]);

  // State for showing/hiding add book form
  const [showAddForm, setShowAddForm] = useState(false);

  // State for new book form data
  const [newBook, setNewBook] = useState({ title: "", author: "" });

  // BONUS: State for search/filter functionality
  const [searchTerm, setSearchTerm] = useState("");

  // Task 3: Delete an item using filter() to remove by id
  const handleDelete = (id) => {
    // filter() creates a new array excluding the book with matching id
    setBooks(books.filter((book) => book.id !== id));
  };

  // Task 4: Add a new item with unique ID
  const handleAddBook = (e) => {
    e.preventDefault();

    // Validate inputs
    if (newBook.title.trim() && newBook.author.trim()) {
      // Generate unique ID (max existing id + 1, or 1 if empty)
      const newId =
        books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;

      // Add new book using spread operator to maintain immutability
      setBooks([
        ...books, // Keep all existing books
        {
          id: newId,
          title: newBook.title.trim(),
          author: newBook.author.trim(),
        },
      ]);

      // Reset form
      setNewBook({ title: "", author: "" });
      setShowAddForm(false);
    }
  };

  // Task 5 (Bonus): Update/Edit a book
  const handleUpdate = (updatedBook) => {
    // Map through books and replace the one with matching id
    setBooks(
      books.map((book) => (book.id === updatedBook.id ? updatedBook : book))
    );
  };

  // Handle new book form input changes
  const handleNewBookChange = (e) => {
    const { name, value } = e.target;
    setNewBook({
      ...newBook,
      [name]: value,
    });
  };

  // BONUS: Filter books based on search term
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="section">
      <h2 className="section-title">Book Dashboard</h2>

      {/* Show notice for non-admin users */}
      {!isAdmin && (
        <div className="user-notice">
          👤 You are viewing as a <strong>User</strong>. Switch to Admin to add,
          edit, or delete books.
        </div>
      )}

      {/* Controls: Search and Add Button */}
      <div className="book-controls">
        {/* BONUS: Search/Filter input */}
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search books by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Add Book button - Only visible for admin */}
        {isAdmin && (
          <button
            className="add-btn"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? "✖ Cancel" : "➕ Add Book"}
          </button>
        )}
      </div>

      {/* Add Book Form - Only visible for admin when toggled */}
      {isAdmin && showAddForm && (
        <form className="add-book-form" onSubmit={handleAddBook}>
          <h3>Add New Book</h3>
          <div className="form-row">
            <div className="input-group">
              <label>Title:</label>
              <input
                type="text"
                name="title"
                value={newBook.title}
                onChange={handleNewBookChange}
                placeholder="Enter book title"
                required
              />
            </div>
            <div className="input-group">
              <label>Author:</label>
              <input
                type="text"
                name="author"
                value={newBook.author}
                onChange={handleNewBookChange}
                placeholder="Enter author name"
                required
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="save-btn">
              ➕ Add Book
            </button>
          </div>
        </form>
      )}

      {/* Task 2: Map over the array to display each item */}
      {filteredBooks.length > 0 ? (
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>
            📭 No books found. {isAdmin && "Add some books to get started!"}
          </p>
        </div>
      )}
    </div>
  );
};

export default BookList;
