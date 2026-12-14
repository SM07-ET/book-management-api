# Book Management API

## 1. About the Project
This is a RESTful API built for a small community library in Addis Ababa. The librarian currently manages book information manually. This backend application allows another program to retrieve, search, add, update, and delete books through HTTP requests. The data is seeded from a local JSON file and maintained in memory while the server is running.

## 2. Features
- Retrieve all books.
- Filter books by genre (case-insensitive).
- Retrieve a specific book by ID.
- Add new books (with server-generated IDs).
- Replace existing book information (PUT).
- Partially update existing book information (PATCH).
- Delete books.
- Health check endpoint.
- Robust input validation and error handling.

## 3. Technologies Used
- **JavaScript** (ES Modules)
- **Node.js** (v22.9 or later)
- **Express.js**
- **node:fs/promises** (for asynchronous file reading)
- **node:path** (for constructing absolute file paths)
- **process.env** (for environment configuration)

## 4. How to Run
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm ci
   ```
3. (Optional) Create a `.env` file in the root directory and add your custom port:
   ```text
   PORT=3000
   ```
4. Start the server:
   ```bash
   npm start
   ```
   The server defaults to port `3000` if no `.env` file is provided.

## 5. API Routes

| Method | Endpoint | Purpose | Request Body | Success Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/health` | Server health check | None | `200 OK` |
| `GET` | `/books` | Get all books (optional `?genre=`) | None | `200 OK` |
| `GET` | `/books/:id` | Get a single book by ID | None | `200 OK` |
| `POST` | `/books` | Create a new book | `{title, author, genre}` | `201 Created` |
| `PUT` | `/books/:id` | Replace all fields of a book | `{title, author, genre}` | `200 OK` |
| `PATCH` | `/books/:id` | Partially update a book | Any combination of `{title, author, genre}` | `200 OK` |
| `DELETE` | `/books/:id` | Delete a book | None | `204 No Content` |

## 6. Example Requests and Responses

### `POST /books` (Create)
**Request Body:**
```json
{
  "title": "The Beautiful Things That Heaven Bears",
  "author": "Dinaw Mengestu",
  "genre": "Fiction"
}
```
**Response (`201 Created`):**
```json
{
  "id": 5,
  "title": "The Beautiful Things That Heaven Bears",
  "author": "Dinaw Mengestu",
  "genre": "Fiction"
}
```

### `PUT /books/5` (Replace)
**Request Body:**
```json
{
  "title": "Updated Title",
  "author": "Dinaw Mengestu",
  "genre": "Historical"
}
```
**Response (`200 OK`):**
```json
{
  "id": 5,
  "title": "Updated Title",
  "author": "Dinaw Mengestu",
  "genre": "Historical"
}
```

### `PATCH /books/5` (Partial Update)
**Request Body:**
```json
{
  "genre": "Fiction"
}
```
**Response (`200 OK`):**
```json
{
  "id": 5,
  "title": "Updated Title",
  "author": "Dinaw Mengestu",
  "genre": "Fiction"
}
```

### `DELETE /books/5` (Delete)
**Response:** `204 No Content` (Empty Body)

### `400 Bad Request` Example (Missing Fields)
**Request Body:**
```json
{
  "title": "Missing Author and Genre"
}
```
**Response (`400 Bad Request`):**
```json
{
  "error": "title, author, and genre are required and must be non-empty strings"
}
```

### `404 Not Found` Example
**Request:** `GET /books/999`  
**Response (`404 Not Found`):**
```json
{
  "error": "Book not found"
}
```

## 7. Week 3 Concepts Demonstrated
- **Node.js vs Browser JavaScript:** This project runs on the server side. We use `node:fs/promises` to read files from the hard drive, which is something browser JavaScript cannot do.
- **Asynchronous File Operations:** In `books.js`, we use `await fs.readFile(...)` to load the JSON data without blocking the event loop when the server starts.
- **ES Modules:** The entire project uses `import` and `export` statements (enabled by `"type": "module"` in `package.json`) and includes local `.js` extensions in imports, as required.
- **process.env and Configuration:** `config.js` reads `process.env.PORT`, validates it as a number, and falls back to `3000`.
- **npm and package.json:** We used `npm` to install Express, documented scripts like `npm start`, and generated a `package-lock.json` for reproducible builds.
- **Node.js Built-in Modules:** We used `node:path` and `node:url` to construct absolute paths to `books.json` so the app works regardless of the terminal's working directory.
- **Express Middleware and Routing:** `app.js` uses `express.json()` middleware to parse request bodies and separates routes cleanly.
- **HTTP Methods & Resource Design:** We implemented `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` routes pointing to the `/books` resource hierarchy.

## 8. Limitations
Book data is only stored in memory (a JavaScript array) while the server is running. Changes made through the API will reset when the server restarts because they are not written back to the local JSON file. This is by design to meet the project requirements.
