# 🎤 Interview Preparation — 30 Questions & Answers

### 1. What is Node.js?
Node.js is a JavaScript runtime built on Google Chrome's V8 engine that allows JavaScript to run outside the browser, typically on a server, using a non-blocking, event-driven I/O model.

### 2. What is Express.js?
Express.js is a lightweight, unopinionated web framework for Node.js that simplifies building APIs and web servers through routing, middleware, and a clean request/response API.

### 3. What is a REST API?
An architectural style for web services that uses standard HTTP methods to operate on resources identified by URLs, is stateless, and typically exchanges data in JSON.

### 4. What does CRUD stand for?
Create, Read, Update, Delete — the four fundamental operations for managing data.

### 5. What is Middleware in Express?
A function with access to `req`, `res`, and `next` that executes during the request-response cycle — used for logging, authentication, validation, parsing, and error handling.

### 6. How does `express.json()` work?
It's built-in middleware that parses incoming requests with a JSON content-type header, converting the raw body into a JavaScript object accessible via `req.body`.

### 7. How does routing work in Express?
Routing maps HTTP methods and URL paths to handler functions, e.g. `app.get('/books', handler)`. `express.Router()` lets you group related routes into modular, mountable route handlers.

### 8. What is the difference between `req.params`, `req.query`, and `req.body`?
`req.params` holds route/URL parameters (e.g. `/books/:id`), `req.query` holds query string parameters (e.g. `?search=x`), and `req.body` holds the parsed request payload (typically from POST/PUT).

### 9. What are the main HTTP methods and what do they do?
GET (retrieve), POST (create), PUT (replace/update), PATCH (partial update), DELETE (remove).

### 10. What is the difference between PUT and PATCH?
PUT typically replaces the entire resource, while PATCH applies a partial update. This project uses PUT but implements it in a partial-update-friendly way for simplicity.

### 11. What do the common HTTP status codes mean?
200 OK (success), 201 Created (resource created), 400 Bad Request (invalid client input), 404 Not Found (resource/route missing), 500 Internal Server Error (unexpected server failure).

### 12. What is JSON and why is it used in APIs?
JSON (JavaScript Object Notation) is a lightweight, text-based data format that's easy for both humans and machines to read/write, and maps naturally to JavaScript objects.

### 13. What is CORS?
Cross-Origin Resource Sharing is a browser security mechanism that restricts web pages from making requests to a different origin (domain/port/protocol) than the one that served the page, unless the server explicitly allows it via response headers.

### 14. How would you enable CORS in an Express app?
By using the `cors` npm package: `app.use(cors())`, or manually setting `Access-Control-Allow-Origin` and related headers.

### 15. What is the `req` object in Express?
An enhanced version of Node's HTTP request object, containing request data like headers, params, query, and body.

### 16. What is the `res` object in Express?
An enhanced version of Node's HTTP response object, used to send data back to the client via methods like `res.send()`, `res.json()`, and `res.status()`.

### 17. How does error handling work in Express?
Express supports special error-handling middleware with four parameters `(err, req, res, next)`. Calling `next(err)` anywhere passes control to this handler, which sends a consistent error response.

### 18. What is a 404 handler and why is it needed?
Middleware placed after all routes that catches any request that didn't match a defined route, returning a proper 404 response instead of leaving the client hanging.

### 19. What are Node.js modules?
Reusable, encapsulated pieces of code. Node uses the CommonJS module system by default (`require`/`module.exports`), though ES Modules (`import`/`export`) are also supported.

### 20. What is `package.json`?
A manifest file describing a Node.js project: its name, version, scripts, dependencies, and metadata — used by npm to manage the project.

### 21. What is npm?
Node Package Manager — a tool and registry for installing, managing, and sharing JavaScript packages/dependencies.

### 22. What is the difference between `dependencies` and `devDependencies`?
`dependencies` are required at runtime (e.g. `express`); `devDependencies` are only needed during development (e.g. `nodemon`, testing libraries).

### 23. Describe Express's request-response/middleware architecture.
A request flows through a chain of middleware functions in the order they're registered; each can modify `req`/`res`, terminate the cycle by sending a response, or call `next()` to continue. Error-handling middleware sits at the end to catch failures.

### 24. What is the Node.js Event Loop?
A mechanism that allows Node.js to perform non-blocking I/O by offloading operations (like file/network I/O) to the system and processing their callbacks once the current stack is clear, enabling asynchronous behavior on a single thread.

### 25. What are callbacks?
Functions passed as arguments to be executed after an asynchronous (or synchronous) operation completes — Node's traditional pattern for handling async code.

### 26. What are Promises?
Objects representing the eventual completion (or failure) of an asynchronous operation, offering `.then()`/`.catch()` chaining as a cleaner alternative to nested callbacks.

### 27. What is async/await?
Syntactic sugar built on Promises that lets asynchronous code be written in a synchronous-looking style, improving readability; `await` pauses execution within an `async` function until the Promise resolves.

### 28. Why is in-memory storage used in this project instead of a database?
To keep the project focused on core Express/REST concepts without the added complexity of database setup — ideal for learning, prototyping, and quick demonstrations. Data resets on server restart, which is a key trade-off versus persistent storage.

### 29. How do you prevent duplicate IDs when creating new resources in an in-memory array?
By computing a new ID dynamically (e.g., finding the current maximum ID and adding 1) rather than using a fixed counter that could collide after deletions or restarts.

### 30. How would you scale this project to use a real database?
Replace the in-memory array in the controller with data-access calls to a database layer (e.g., Mongoose models for MongoDB or Sequelize models for PostgreSQL/MySQL), keeping the routes and controller structure largely the same due to the separation of concerns already in place.

### 31. (Bonus) What is idempotency and which HTTP methods are idempotent?
An idempotent operation produces the same result no matter how many times it's performed. GET, PUT, and DELETE are idempotent; POST is not (each call typically creates a new resource).

### 32. (Bonus) How does this project validate input, and why does that matter?
The `validateBook()` helper checks required fields and types before mutating the in-memory array, returning descriptive error messages with a 400 status. This prevents malformed data from corrupting the data store and gives clients actionable feedback.
