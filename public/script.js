// script.js
document.addEventListener('DOMContentLoaded', () => {
  const bookList = document.getElementById('book-list');
  if (bookList) {
    fetch('/books')
      .then(res => res.json())
      .then(data => {
        data.forEach(book => {
          const div = document.createElement('div');
          div.innerHTML = `<strong>${book.title}</strong><br>
                           Tác giả: ${book.author}<br>
                           ISBN: ${book.isbn}<hr>`;
          bookList.appendChild(div);
        });
      })
      .catch(err => {
        bookList.innerHTML = '<p style="color:red;">Không thể tải sách.</p>';
        console.error(err);
      });
  }
});