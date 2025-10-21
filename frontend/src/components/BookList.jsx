import React, { useState } from 'react';
import './BookList.css';

/**
 * BookList Component
 * Displays all books in a table format with CRUD operations
 * 
 * @param {Array} books - Array of book objects
 * @param {Function} onEdit - Callback when edit button is clicked
 * @param {Function} onDelete - Callback when delete button is clicked
 */
const BookList = ({ books, onEdit, onDelete }) => {
  // State for search functionality
  const [searchTerm, setSearchTerm] = useState('');

  // Filter books based on search term
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (book.genre && book.genre.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Handle delete with confirmation
  const handleDelete = (book) => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
      onDelete(book._id);
    }
  };

  return (
    <div className="book-list-container">
      <div className="list-header">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search by title, author, or genre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="no-books">
          <p>
            {searchTerm
              ? '😔 No books found matching your search.'
              : '📚 No books available. Add your first book!'}
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="book-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Genre</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book._id}>
                  <td data-label="Title">{book.title}</td>
                  <td data-label="Author">{book.author}</td>
                  <td data-label="Genre">{book.genre || 'N/A'}</td>
                  <td data-label="Price">₹{book.price.toFixed(2)}</td>
                  <td data-label="Stock">
                    <span
                      className={`stock-badge ${
                        book.stock === 0 ? 'out-of-stock' : ''
                      }`}
                    >
                      {book.stock}
                    </span>
                  </td>
                  <td data-label="Actions">
                    <div className="action-buttons">
                      <button
                        onClick={() => onEdit(book)}
                        className="btn-edit"
                        title="Edit book"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(book)}
                        className="btn-delete"
                        title="Delete book"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="book-count">
        <p>
          Showing {filteredBooks.length} of {books.length} book(s)
        </p>
      </div>
    </div>
  );
};

export default BookList;
