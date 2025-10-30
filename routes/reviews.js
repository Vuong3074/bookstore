const express = require('express');
const router = express.Router();
const {
  getReviews,
  addOrUpdateReview,
  deleteReview
} = require('../controllers/reviewsController');
const auth = require('../middleware/auth');

router.get('/:isbn', getReviews); // Task 5
router.put('/:isbn', auth, addOrUpdateReview); // Task 8
router.delete('/:isbn', auth, deleteReview); // Task 9

module.exports = router;