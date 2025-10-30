const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle
} = require('../controllers/booksController');

router.get('/', getAllBooks); // Task 1
router.get('/isbn/:isbn', getBookByISBN); // Task 2
router.get('/author/:author', getBooksByAuthor); // Task 3
router.get('/title/:title', getBooksByTitle); // Task 4

module.exports = router;