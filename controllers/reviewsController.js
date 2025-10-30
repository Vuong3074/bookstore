const reviews = {};

exports.getReviews = (req, res) => {
  const isbn = req.params.isbn;
  res.json(reviews[isbn] || []);
};

exports.addOrUpdateReview = (req, res) => {
  const isbn = req.params.isbn;
  const { review } = req.body;
  const username = req.user.username;

  if (!reviews[isbn]) reviews[isbn] = [];
  const existing = reviews[isbn].find(r => r.username === username);

  if (existing) {
    existing.review = review;
  } else {
    reviews[isbn].push({ username, review });
  }

  res.json({ message: 'Review added/updated' });
};

exports.deleteReview = (req, res) => {
  const isbn = req.params.isbn;
  const username = req.user.username;

  if (!reviews[isbn]) return res.status(404).json({ message: 'No reviews found' });

  reviews[isbn] = reviews[isbn].filter(r => r.username !== username);
  res.json({ message: 'Review deleted' });
};