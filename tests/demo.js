const {
  getAllBooksAsyncCallback,
  searchByISBNUsingPromises,
  searchByAuthorUsingAsyncAwait,
  searchByTitleUsingAsyncAwait
} = require('../services/bookstoreService');

async function demo() {
  // Task 10
  getAllBooksAsyncCallback((err, data) => {
    if (err) console.error('Task 10 error:', err.message);
    else console.log('Task 10 - All Books:', data);
  });

  // Task 11
  searchByISBNUsingPromises('9780143126560')
    .then(data => console.log('Task 11 - Book by ISBN:', data))
    .catch(err => console.error('Task 11 error:', err.message));

  // Task 12
  const author = 'J.K. Rowling';
  const booksByAuthor = await searchByAuthorUsingAsyncAwait(author);
  console.log('Task 12 - Books by Author:', booksByAuthor);

  // Task 13
  const title = 'The Hobbit';
  const booksByTitle = await searchByTitleUsingAsyncAwait(title);
  console.log('Task 13 - Books by Title:', booksByTitle);
}

demo();