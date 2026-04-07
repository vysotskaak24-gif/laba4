const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));
app.use(express.json());

let books = [
  { id: 1, title: 'Книга 1', author: 'Автор 1', year: 2020 },
  { id: 2, title: 'Книга 2', author: 'Автор 2', year: 2021 },
  { id: 3, title: 'Книга 3', author: 'Автор 3', year: 2022 }
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/books', (req, res) => {
  res.sendFile(path.join(__dirname, 'books.html'));
});

app.get('/contacts', (req, res) => {
  res.sendFile(path.join(__dirname, 'contacts.html'));
});

app.get('/api/books', (req, res) => {
  res.json(books);
});

app.post('/api/books', (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ error: 'Всі поля обов\'язкові' });
  }
  const newBook = {
    id: books.length + 1,
    title,
    author,
    year: parseInt(year)
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.delete('/api/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex(book => book.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Книга не знайдена' });
  }
  books.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});