const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');

// Route: /api/books
router.route('/')
  .get(getAllBooks)      // GET all books
  .post(createBook);     // POST create new book

// Route: /api/books/:id
router.route('/:id')
  .get(getBookById)      // GET single book
  .put(updateBook)       // PUT update book
  .delete(deleteBook);   // DELETE book

module.exports = router;
