import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const booksFilePath = path.join(__dirname, 'books.json');

let books = [];
let nextId = 1;

export async function loadBooks() {
  try {
    const data = await fs.readFile(booksFilePath, 'utf-8');
    books = JSON.parse(data);

    if (books.length > 0) {
      const highestId = Math.max(...books.map(book => book.id));
      nextId = highestId + 1;
    }
  } catch (error) {
    console.error("❌ ERROR: Could not load books.json.");
    console.error("Make sure the file exists and contains valid JSON.");
    throw error; 
  }
}

export function getAllBooks(genre) {
  if (genre) {
    return books.filter(b => b.genre.toLowerCase() === genre.toLowerCase());
  }
  return books;
}

export function getBookById(id) {
  return books.find(b => b.id === id);
}

export function createBook(title, author, genre) {
  const newBook = { id: nextId, title, author, genre };
  nextId++; 
  books.push(newBook);
  return newBook;
}

export function replaceBook(id, title, author, genre) {
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return null;

  books[index] = { id, title, author, genre };
  return books[index];
}

export function updateBook(id, updates) {
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return null;

  books[index] = { ...books[index], ...updates };
  return books[index];
}

export function deleteBook(id) {
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return false;

  books.splice(index, 1); 
  return true;
}