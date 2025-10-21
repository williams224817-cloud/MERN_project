import React, { useState, useEffect } from 'react';
import './BookForm.css';

/**
 * BookForm Component
 * Form for adding new books or editing existing ones
 * 
 * @param {Function} onSubmit - Callback function when form is submitted
 * @param {Object} bookToEdit - Book object to edit (optional)
 * @param {Function} onCancel - Callback to cancel editing
 */
const BookForm = ({ onSubmit, bookToEdit, onCancel }) => {
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
  });

  // Populate form when editing a book
  useEffect(() => {
    if (bookToEdit) {
      setFormData({
        title: bookToEdit.title || '',
        author: bookToEdit.author || '',
        genre: bookToEdit.genre || '',
        price: bookToEdit.price || '',
        stock: bookToEdit.stock || '',
      });
    }
  }, [bookToEdit]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.title || !formData.author || !formData.price) {
      alert('Please fill in all required fields (Title, Author, Price)');
      return;
    }

    // Convert price and stock to numbers
    const bookData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: formData.stock ? parseInt(formData.stock) : 0,
    };

    // Call parent component's submit handler
    onSubmit(bookData);

    // Reset form if not editing
    if (!bookToEdit) {
      resetForm();
    }
  };

  // Reset form fields
  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      genre: '',
      price: '',
      stock: '',
    });
  };

  // Handle cancel button
  const handleCancel = () => {
    resetForm();
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="book-form-container">
      <h2>{bookToEdit ? '✏️ Edit Book' : '➕ Add New Book'}</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-group">
          <label htmlFor="title">
            Title <span className="required">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter book title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">
            Author <span className="required">*</span>
          </label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter author name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="genre">Genre</label>
          <input
            type="text"
            id="genre"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            placeholder="e.g., Fiction, Non-fiction, Sci-Fi"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">
              Price (₹) <span className="required">*</span>
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock Quantity</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {bookToEdit ? 'Update Book' : 'Add Book'}
          </button>
          {bookToEdit && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BookForm;
