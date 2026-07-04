// utils/helper.js
// Utility/helper functions used across the application

/**
 * Generates the next unique ID for a new book.
 * Finds the current maximum ID in the array and adds 1.
 * @param {Array} books - The in-memory books array
 * @returns {number} next unique id
 */
const generateId = (books) => {
  if (books.length === 0) return 1;
  const maxId = Math.max(...books.map((book) => book.id));
  return maxId + 1;
};

/**
 * Validates the incoming book payload.
 * Returns an array of error messages (empty array = valid).
 * @param {Object} data - request body
 * @param {boolean} isUpdate - true if this is a PUT/update validation (fields optional)
 * @returns {string[]} list of validation error messages
 */
const validateBook = (data, isUpdate = false) => {
  const errors = [];
  const { title, author, genre, publishedYear, availability } = data;

  if (!isUpdate || title !== undefined) {
    if (!title || typeof title !== 'string' || title.trim() === '') {
      errors.push('Title is required and must be a non-empty string.');
    }
  }

  if (!isUpdate || author !== undefined) {
    if (!author || typeof author !== 'string' || author.trim() === '') {
      errors.push('Author is required and must be a non-empty string.');
    }
  }

  if (!isUpdate || genre !== undefined) {
    if (!genre || typeof genre !== 'string' || genre.trim() === '') {
      errors.push('Genre is required and must be a non-empty string.');
    }
  }

  if (!isUpdate || publishedYear !== undefined) {
    if (
      publishedYear === undefined ||
      typeof publishedYear !== 'number' ||
      !Number.isInteger(publishedYear) ||
      publishedYear < 0 ||
      publishedYear > new Date().getFullYear()
    ) {
      errors.push('publishedYear is required and must be a valid integer year.');
    }
  }

  if (availability !== undefined && typeof availability !== 'boolean') {
    errors.push('availability must be a boolean (true/false).');
  }

  return errors;
};

/**
 * Applies pagination to an array of items.
 * @param {Array} items
 * @param {number} page
 * @param {number} limit
 * @returns {Object} paginated result with metadata
 */
const paginate = (items, page = 1, limit = 10) => {
  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.max(parseInt(limit, 10) || 10, 1);

  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = pageNum * limitNum;

  const paginatedItems = items.slice(startIndex, endIndex);

  return {
    totalItems: items.length,
    totalPages: Math.ceil(items.length / limitNum),
    currentPage: pageNum,
    pageSize: limitNum,
    data: paginatedItems,
  };
};

module.exports = { generateId, validateBook, paginate };
