import express from 'express';
import {
  getAllBooks,
  getBookById,
  createBook,
  replaceBook,
  updateBook,
  deleteBook,
} from './books.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/books', (req, res) => {
  const genre = req.query.genre;
  
  if (genre !== undefined && genre.trim() === '') {
    return res.status(400).json({ error: 'Genre filter cannot be empty' });
  }

  const books = getAllBooks(genre);
  res.status(200).json(books);
});

app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  
  if (isNaN(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid book ID' });
  }

  const book = getBookById(id);
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  res.status(200).json(book);
});

app.post('/books', (req, res) => {
  const { title, author, genre, ...extraFields } = req.body;

  if (Object.keys(extraFields).length > 0 || req.body.id !== undefined) {
    return res.status(400).json({ error: 'Request contains unsupported fields or IDs' });
  }

  if (!title || typeof title !== 'string' || !title.trim() ||
      !author || typeof author !== 'string' || !author.trim() ||
      !genre || typeof genre !== 'string' || !genre.trim()) {
    return res.status(400).json({ error: 'title, author, and genre are required and must be non-empty strings' });
  }

  const newBook = createBook(title.trim(), author.trim(), genre.trim());

  res.location(`/books/${newBook.id}`);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id) || id < 1) return res.status(400).json({ error: 'Invalid book ID' });

  const { title, author, genre, ...extraFields } = req.body;

  if (Object.keys(extraFields).length > 0 || req.body.id !== undefined) {
    return res.status(400).json({ error: 'Request contains unsupported fields or IDs' });
  }

  if (!title || typeof title !== 'string' || !title.trim() ||
      !author || typeof author !== 'string' || !author.trim() ||
      !genre || typeof genre !== 'string' || !genre.trim()) {
    return res.status(400).json({ error: 'title, author, and genre are required and must be non-empty strings' });
  }

  const updatedBook = replaceBook(id, title.trim(), author.trim(), genre.trim());
  
  if (!updatedBook) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.status(200).json(updatedBook);
});

app.patch('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id) || id < 1) return res.status(400).json({ error: 'Invalid book ID' });

  const { title, author, genre, ...extraFields } = req.body;

  if (Object.keys(extraFields).length > 0 || req.body.id !== undefined) {
    return res.status(400).json({ error: 'Request contains unsupported fields or IDs' });
  }

  if (title === undefined && author === undefined && genre === undefined) {
    return res.status(400).json({ error: 'At least one field (title, author, or genre) is required' });
  }

  const updates = {};
  
  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) return res.status(400).json({ error: 'title must be a non-empty string' });
    updates.title = title.trim();
  }
  if (author !== undefined) {
    if (typeof author !== 'string' || !author.trim()) return res.status(400).json({ error: 'author must be a non-empty string' });
    updates.author = author.trim();
  }
  if (genre !== undefined) {
    if (typeof genre !== 'string' || !genre.trim()) return res.status(400).json({ error: 'genre must be a non-empty string' });
    updates.genre = genre.trim();
  }

  const updatedBook = updateBook(id, updates);
  
  if (!updatedBook) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.status(200).json(updatedBook);
});

app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id) || id < 1) return res.status(400).json({ error: 'Invalid book ID' });

  const success = deleteBook(id);
  
  if (!success) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.status(204).end();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Malformed JSON in request body' });
  }
  
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

export default app;