// routes/books.js
// Defines all routes related to books and maps them to controller functions

const express = require('express');
const router = express.Router();

const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require('../controllers/booksController');

// GET /books           -> get all books (supports search, filter, sort, pagination)
router.get('/', getAllBooks);

// GET /books/:id       -> get a single book by ID
router.get('/:id', getBookById);

// POST /books          -> create a new book
router.post('/', createBook);

// PUT /books/:id       -> update an existing book
router.put('/:id', updateBook);

// DELETE /books/:id    -> delete a book
router.delete('/:id', deleteBook);

module.exports = router;
