// controllers/booksController.js
// Contains all business logic for the /books endpoints

const { generateId, validateBook, paginate } = require('../utils/helper');

// ------------------- In-Memory Data Store -------------------
// No database is used; books live in this array for the app's lifetime.
let books = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self Help',
    publishedYear: 2018,
    availability: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    publishedYear: 1937,
    availability: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'History',
    publishedYear: 2011,
    availability: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

/**
 * GET /books
 * Supports: search (title), filter (author, genre), sort, pagination
 */
const getAllBooks = (req, res) => {
  let result = [...books];

  const { search, author, genre, sort, page, limit } = req.query;

  // Search by title (case-insensitive, partial match)
  if (search) {
    result = result.filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Filter by author (case-insensitive)
  if (author) {
    result = result.filter(
      (book) => book.author.toLowerCase() === author.toLowerCase()
    );
  }

  // Filter by genre (case-insensitive)
  if (genre) {
    result = result.filter(
      (book) => book.genre.toLowerCase() === genre.toLowerCase()
    );
  }

  // Sort alphabetically by title
  if (sort === 'asc') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === 'desc') {
    result.sort((a, b) => b.title.localeCompare(a.title));
  }

  const totalBooksMatched = result.length;

  // Pagination (optional query params: page, limit)
  const paginated = paginate(result, page, limit);

  res.status(200).json({
    success: true,
    totalBooks: books.length,
    totalMatched: totalBooksMatched,
    currentPage: paginated.currentPage,
    totalPages: paginated.totalPages,
    pageSize: paginated.pageSize,
    data: paginated.data,
  });
};

/**
 * GET /books/:id
 */
const getBookById = (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid book ID. ID must be a number.' });
  }

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ success: false, message: `Book with ID ${id} not found.` });
  }

  res.status(200).json({ success: true, data: book });
};

/**
 * POST /books
 */
const createBook = (req, res) => {
  const errors = validateBook(req.body, false);

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const { title, author, genre, publishedYear, availability } = req.body;

  const newBook = {
    id: generateId(books),
    title: title.trim(),
    author: author.trim(),
    genre: genre.trim(),
    publishedYear,
    availability: typeof availability === 'boolean' ? availability : true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: 'Book created successfully.',
    data: newBook,
  });
};

/**
 * PUT /books/:id
 */
const updateBook = (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid book ID. ID must be a number.' });
  }

  const bookIndex = books.findIndex((b) => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ success: false, message: `Book with ID ${id} not found.` });
  }

  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({ success: false, message: 'Request body cannot be empty.' });
  }

  const errors = validateBook(req.body, true);

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const existingBook = books[bookIndex];

  const updatedBook = {
    ...existingBook,
    ...req.body,
    id: existingBook.id, // prevent id from being overwritten
    createdAt: existingBook.createdAt, // preserve original creation timestamp
    updatedAt: new Date().toISOString(),
  };

  books[bookIndex] = updatedBook;

  res.status(200).json({
    success: true,
    message: 'Book updated successfully.',
    data: updatedBook,
  });
};

/**
 * DELETE /books/:id
 */
const deleteBook = (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid book ID. ID must be a number.' });
  }

  const bookIndex = books.findIndex((b) => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ success: false, message: `Book with ID ${id} not found.` });
  }

  const deletedBook = books.splice(bookIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: 'Book deleted successfully.',
    data: deletedBook,
  });
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
