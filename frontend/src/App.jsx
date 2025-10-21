import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import './App.css';

// Base API URL - update this if your backend runs on a different port
const API_URL = 'http://localhost:5000/api/books';

/**
 * Main App Component
 * Manages the state and API calls for the Book Store application
 */
function AppContent() {
  // State management
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [bookToEdit, setBookToEdit] = useState(null);
  const navigate = useNavigate();

  // Fetch all books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  /**
   * Fetch all books from the API
   */
  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      setBooks(response.data.data);
    } catch (err) {
      setError('Failed to fetch books. Make sure the backend server is running.');
      console.error('Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Add a new book
   * @param {Object} bookData - Book data from the form
   */
  const addBook = async (bookData) => {
    try {
      const response = await axios.post(API_URL, bookData);
      setBooks([response.data.data, ...books]);
      alert('✅ Book added successfully!');
    } catch (err) {
      alert('❌ Failed to add book. Please try again.');
      console.error('Error adding book:', err);
    }
  };

  /**
   * Update an existing book
   * @param {Object} bookData - Updated book data
   */
  const updateBook = async (bookData) => {
    try {
      const response = await axios.put(`${API_URL}/${bookToEdit._id}`, bookData);
      setBooks(
        books.map((book) =>
          book._id === bookToEdit._id ? response.data.data : book
        )
      );
      setBookToEdit(null); // Clear edit mode
      alert('✅ Book updated successfully!');
    } catch (err) {
      alert('❌ Failed to update book. Please try again.');
      console.error('Error updating book:', err);
    }
  };

  /**
   * Delete a book
   * @param {String} id - Book ID to delete
   */
  const deleteBook = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setBooks(books.filter((book) => book._id !== id));
      alert('✅ Book deleted successfully!');
    } catch (err) {
      alert('❌ Failed to delete book. Please try again.');
      console.error('Error deleting book:', err);
    }
  };

  /**
   * Handle form submission (add or update)
   * @param {Object} bookData - Book data from the form
   */
  const handleFormSubmit = (bookData) => {
    if (bookToEdit) {
      updateBook(bookData);
    } else {
      addBook(bookData);
    }
  };

  /**
   * Handle edit button click
   * @param {Object} book - Book to edit
   */
  const handleEdit = (book) => {
    setBookToEdit(book);
    // Navigate to home page and scroll to form
    navigate('/');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  /**
   * Cancel editing
   */
  const handleCancelEdit = () => {
    setBookToEdit(null);
  };

  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <div className="container">
          {/* Display error message if any */}
          {error && (
            <div className="error-message">
              <p>⚠️ {error}</p>
              <button onClick={fetchBooks} className="btn-retry">
                Retry
              </button>
            </div>
          )}

          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onSubmit={handleFormSubmit}
                  bookToEdit={bookToEdit}
                  onCancel={handleCancelEdit}
                />
              }
            />
            <Route
              path="/collection"
              element={
                <CollectionPage
                  books={books}
                  onEdit={handleEdit}
                  onDelete={deleteBook}
                  loading={loading}
                />
              }
            />
          </Routes>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Book Store Management. Built with MERN Stack.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
