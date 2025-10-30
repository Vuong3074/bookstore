const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;
const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());

app.use('/books', require('./routes/books'));
app.use('/users', require('./routes/users'));
app.use('/reviews', require('./routes/reviews'));

app.get('/', (req, res) => {
  res.send('Book Store Node.js API is running!');
});

app.listen(PORT, () => console.log(`Server started at http://localhost:${PORT}`));