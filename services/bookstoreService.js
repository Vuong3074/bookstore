const axios = require('axios');
const { BASE_URL } = require('../config/config');

async function getAllBooksAsyncCallback(callback) {
  try {
    const res = await axios.get(`${BASE_URL}/books`);
    callback(null, res.data);
  } catch (err) {
    callback(err, null);
  }
}

function searchByISBNUsingPromises(isbn) {
  return axios.get(`${BASE_URL}/books/isbn/${isbn}`)
    .then(res => res.data)
    .catch(err => { throw err; });
}

async function searchByAuthorUsingAsyncAwait(author) {
  const res = await axios.get(`${BASE_URL}/books/author/${author}`);
  return res.data;
}

async function searchByTitleUsingAsyncAwait(title) {
  const res = await axios.get(`${BASE_URL}/books/title/${title}`);
  return res.data;
}

module.exports = {
  getAllBooksAsyncCallback,
  searchByISBNUsingPromises,
  searchByAuthorUsingAsyncAwait,
  searchByTitleUsingAsyncAwait
};