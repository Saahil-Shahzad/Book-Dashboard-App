# Book Dashboard App

## Overview

A React application demonstrating state management with objects, arrays, and Context API. This app includes a profile editor, role-based access control, and a book management dashboard.

## Features

### Section 1: State with Objects (ProfileEditor)

- Display and edit user profile (name and age)
- Uses `useState` with an object
- Updates properties using the spread operator (`...`)

### Section 2: Arrays of Objects (BookList)

- Display a list of books using `map()`
- Add new books with unique IDs
- Delete books using `filter()`
- Edit books inline with a form

### Section 3: Global State with useContext (RoleContext)

- `RoleContext` stores user role ('user' or 'admin')
- `RoleProvider` wraps the app to provide global state
- `RoleSwitcher` component to toggle between roles
- Conditional rendering based on role

### Final Project: Book Dashboard

- Complete CRUD operations for books
- Admin vs User views
- Search/filter functionality (Bonus)
- Inline edit forms

## Setup Instructions

1. **Install Dependencies:**

   ```bash
   cd Book-Dashboard-App
   npm install
   ```

2. **Start the Development Server:**

   ```bash
   npm start
   ```

3. **Open in Browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
lab14/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ProfileEditor.js    # Section 1: State with Objects
│   │   ├── RoleSwitcher.js     # Section 3: Toggle role component
│   │   ├── BookList.js         # Section 2 & Final: Book management
│   │   ├── BookCard.js         # Individual book display
│   │   └── EditForm.js         # Inline edit form
│   ├── context/
│   │   └── RoleContext.js      # Section 3: Global state context
│   ├── App.js                  # Main app component
│   ├── index.js                # Entry point
│   └── index.css               # Styling
├── package.json
└── README.md
```

## Key Concepts Demonstrated

### 1. Why Use the Spread Operator When Updating State?

- React state should be treated as immutable
- The spread operator creates a shallow copy of objects/arrays
- This ensures React detects changes and re-renders appropriately
- Example:
  ```javascript
  setProfile({ ...profile, name: newName });
  ```

### 2. What Problems Does useContext Solve?

- **Prop Drilling:** Eliminates the need to pass props through multiple component levels
- **Global State:** Provides a way to share state across the component tree
- **Cleaner Code:** Components can access needed data directly
- Example:
  ```javascript
  const { role, isAdmin } = useRole();
  ```

### 3. Benefits of Splitting State and Logic into Components

- **Separation of Concerns:** Each component handles its own responsibility
- **Reusability:** Components can be reused across the application
- **Maintainability:** Easier to debug and update individual components
- **Testing:** Components can be tested in isolation

## Technologies Used

- React 18
- JavaScript (ES6+)
- CSS3 with Flexbox and Grid
- React Context API

## Author

Saahil Shahzad

## License

Educational Use Only
