import React from 'react';
import BookForm from '../components/BookForm';
import './HomePage.css';

/**
 * HomePage Component
 * Landing page with the book form for adding/editing books
 * 
 * @param {Function} onSubmit - Callback function when form is submitted
 * @param {Object} bookToEdit - Book object to edit (optional)
 * @param {Function} onCancel - Callback to cancel editing
 */
const HomePage = ({ onSubmit, bookToEdit, onCancel }) => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>📚 Welcome to Book Store Management</h1>
        <p>Add, edit, and manage your book collection with ease</p>
      </div>
      
      <BookForm
        onSubmit={onSubmit}
        bookToEdit={bookToEdit}
        onCancel={onCancel}
      />
    </div>
  );
};

export default HomePage;
