# 📖 Project Explanation — Concepts & Code Walkthrough

## Core Concepts

**Node.js** is a JavaScript runtime built on Chrome's V8 engine that lets you run JavaScript outside the browser, on a server. It uses a non-blocking, event-driven I/O model, which makes it efficient for building network applications like APIs.

**Express.js** is a minimal, flexible web framework for Node.js. It simplifies routing, middleware handling, and request/response management, so you don't have to write raw HTTP-handling code.

**REST API (Representational State Transfer)** is an architectural style for designing networked applications. It uses standard HTTP methods (GET, POST, PUT, DELETE) to operate on "resources" (like `/books`), and each request is stateless — the server doesn't store client session state between requests.

**CRUD** stands for **Create, Read, Update, Delete** — the four basic operations you can perform on data. In this project:
- Create → `POST /books`
- Read → `GET /books`, `GET /books/:id`
- Update → `PUT /books/:id`
- Delete → `DELETE /books/:id`

**Middleware** is a function that runs *between* the incoming request and the final response. It has access to `req`, `res`, and `next()`. Middleware can log requests, parse bodies, authenticate users, validate input, or handle errors. Call `next()` to pass control to the next middleware/route, or don't call it (and send a response) to end the cycle there.

**`express.json()`** is built-in Express middleware that parses incoming requests with a `Content-Type: application/json` header and populates `req.body` with the parsed JavaScript object. Without it, `req.body` would be `undefined`.

**Routing** is how an application responds to a client request to a specific endpoint (URL path + HTTP method). In this project, `express.Router()` is used in `routes/books.js` to group all `/books`-related routes together, then mounted onto the main app with `app.use('/books', booksRouter)`.

**Request (`req`) and Response (`res`) objects**:
- `req` contains data about the incoming request: `req.params` (URL parameters like `:id`), `req.query` (query string like `?search=`), `req.body` (parsed JSON body).
- `res` is used to send data back: `res.status(code).json(data)` sets the HTTP status code and sends a JSON response.

**HTTP Methods** map to CRUD actions: GET (read), POST (create), PUT (update/replace), DELETE (remove). Each is idempotent or not in specific ways — e.g., PUT is idempotent (calling it repeatedly with the same data yields the same result), POST is not.

**HTTP Status Codes** communicate the outcome of a request:
- `2xx` = success (200 OK, 201 Created)
- `4xx` = client error (400 Bad Request, 404 Not Found)
- `5xx` = server error (500 Internal Server Error)

**In-memory data storage** means data lives only in a JavaScript array/variable in RAM while the server process is running. It's fast and simple but **not persistent** — data resets whenever the server restarts. This is fine for learning/prototyping; production apps use a real database.

---

## File-by-File Walkthrough

### `server.js`
The application's entry point. It:
1. Creates the Express app (`express()`).
2. Applies global middleware (`express.json()`, custom `logger`).
3. Mounts the `/books` router.
4. Registers a 404 handler for unmatched routes.
5. Registers the global `errorHandler` (must be last).
6. Starts the server with `app.listen(PORT, ...)`.

### `routes/books.js`
Defines the URL paths for the books resource and delegates each to a controller function. Keeps routing declarative and separate from business logic.

### `controllers/booksController.js`
Contains the actual logic for each endpoint:
- `getAllBooks` — filtering (search/author/genre), sorting, and pagination logic.
- `getBookById` — finds a single book, handles invalid/missing IDs.
- `createBook` — validates input, generates a new ID, pushes to the array, returns 201.
- `updateBook` — finds the book, validates partial input, merges changes, updates `updatedAt`.
- `deleteBook` — finds and removes the book with `Array.splice()`.

The `books` array here **is** the in-memory "database."

### `middleware/logger.js`
A simple custom middleware that logs every incoming request's timestamp, method, and URL to the console — useful for debugging and monitoring.

### `middleware/errorHandler.js`
Express recognizes error-handling middleware by its **4 parameters**: `(err, req, res, next)`. Any error passed via `next(err)` (or thrown in an async handler wrapped properly) lands here, where it's logged and a consistent JSON error response is returned.

### `utils/helper.js`
Reusable helper functions:
- `generateId()` — computes the next unique ID by finding the current max ID and adding 1 (prevents duplicate IDs even after deletions).
- `validateBook()` — checks required fields and types, returns an array of error strings.
- `paginate()` — slices an array based on `page`/`limit` and returns pagination metadata.

---

This separation of concerns (routes → controllers → middleware → utils) mirrors how production Express applications are typically structured, making the codebase easier to test, extend, and maintain.
