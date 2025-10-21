import React from 'react';
import BookList from '../components/BookList';
import './CollectionPage.css';

/**
 * CollectionPage Component
 * Displays the complete book collection
 * 
 * @param {Array} books - Array of book objects
 * @param {Function} onEdit - Callback when edit button is clicked
 * @param {Function} onDelete - Callback when delete button is clicked
 * @param {Boolean} loading - Loading state
 */
const CollectionPage = ({ books, onEdit, onDelete, loading }) => {
  return (
    <div className="collection-page">
      <div className="collection-header">
        <h1>📖 Book Collection</h1>
        <p className="collection-count">
          Total Books: <strong>{books.length}</strong>
        </p>
      </div>

      {loading ? (
        <div className="loading">
          <p>Loading books...</p>
        </div>
      ) : (
        <BookList books={books} onEdit={onEdit} onDelete={onDelete} />
      )}
    </div>
  );
};

export default CollectionPage;
