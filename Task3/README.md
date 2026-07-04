# 📚 Book Management REST API

A professional, internship-ready **RESTful API** built with **Node.js** and **Express.js** to perform full CRUD operations on a collection of books — no database required. All data is stored in an **in-memory array**.

---

## 🎯 Objective

Build a clean, modular, well-documented REST API demonstrating solid backend fundamentals: routing, middleware, validation, error handling, and CRUD operations — suitable for a web development internship submission.

---

## ✨ Features

- Full CRUD: Create, Read, Update, Delete books
- In-memory data storage (no DB setup needed)
- Search books by title
- Filter books by author and/or genre
- Sort books alphabetically (asc/desc)
- Pagination (`page`, `limit`)
- Auto-generated unique IDs
- `createdAt` / `updatedAt` timestamps
- Input validation with descriptive error messages
- Duplicate ID prevention
- Custom request logging middleware
- Centralized/global error-handling middleware
- 404 handler for unknown routes
- Correct HTTP status codes throughout
- Modular folder structure (routes / controllers / middleware / utils)

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web framework / routing |
| JavaScript ES6+ | Language features (arrow functions, destructuring, spread) |
| Postman | API testing |
| Git & GitHub | Version control & hosting |

---

## 📁 Folder Structure

```
Book-Management-API/
│
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
├── routes/
│   └── books.js
├── controllers/
│   └── booksController.js
├── middleware/
│   ├── errorHandler.js
│   └── logger.js
├── utils/
│   └── helper.js
├── README.md
├── screenshots/
└── Postman Collection.json
```

---

## ⚙️ Installation

1. Clone the repository
   ```bash
   git clone https://github.com/<your-username>/book-management-api.git
   cd book-management-api
   ```

2. Install dependencies
   ```bash
   npm install
   ```

## 📦 Dependencies

- `express` — web framework
- `nodemon` (dev dependency) — auto-restart during development

---

## ▶️ How to Run

```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```

Server runs by default at:
```
http://localhost:5000
```

---

## 📡 API Endpoints

### 1. Get All Books
- **Method:** `GET`
- **Endpoint:** `/books`
- **Description:** Returns all books. Supports optional query params.

**Query Parameters (all optional):**
| Param | Description | Example |
|---|---|---|
| `search` | Search by title (partial, case-insensitive) | `?search=habit` |
| `author` | Filter by exact author | `?author=James Clear` |
| `genre` | Filter by exact genre | `?genre=Fantasy` |
| `sort` | Sort alphabetically by title (`asc`/`desc`) | `?sort=asc` |
| `page` | Page number for pagination | `?page=1` |
| `limit` | Items per page | `?limit=5` |

**Response (200):**
```json
{
  "success": true,
  "totalBooks": 3,
  "totalMatched": 3,
  "currentPage": 1,
  "totalPages": 1,
  "pageSize": 10,
  "data": [ { "id": 1, "title": "Atomic Habits", "...": "..." } ]
}
```

---

### 2. Get Book By ID
- **Method:** `GET`
- **Endpoint:** `/books/:id`

**Response (200):**
```json
{ "success": true, "data": { "id": 1, "title": "Atomic Habits" } }
```

**Response (404):**
```json
{ "success": false, "message": "Book with ID 99 not found." }
```

---

### 3. Create Book
- **Method:** `POST`
- **Endpoint:** `/books`

**Request Body:**
```json
{
  "title": "Deep Work",
  "author": "Cal Newport",
  "genre": "Productivity",
  "publishedYear": 2016,
  "availability": true
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Book created successfully.",
  "data": {
    "id": 4,
    "title": "Deep Work",
    "author": "Cal Newport",
    "genre": "Productivity",
    "publishedYear": 2016,
    "availability": true,
    "createdAt": "2026-01-01T10:00:00.000Z",
    "updatedAt": "2026-01-01T10:00:00.000Z"
  }
}
```

**Response (400 - validation error):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Title is required and must be a non-empty string."]
}
```

---

### 4. Update Book
- **Method:** `PUT`
- **Endpoint:** `/books/:id`

**Request Body (partial updates allowed):**
```json
{ "availability": false }
```

**Response (200):**
```json
{
  "success": true,
  "message": "Book updated successfully.",
  "data": { "id": 1, "availability": false, "updatedAt": "2026-01-01T10:05:00.000Z" }
}
```

---

### 5. Delete Book
- **Method:** `DELETE`
- **Endpoint:** `/books/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Book deleted successfully.",
  "data": { "id": 1, "title": "Atomic Habits" }
}
```

---

## 🔢 HTTP Status Codes Used

| Code | Meaning | Used When |
|---|---|---|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Invalid ID format, missing/invalid fields |
| 404 | Not Found | Book or route doesn't exist |
| 500 | Internal Server Error | Unexpected server error |

---

## 🧪 Testing with Postman

1. Import `Postman Collection.json` into Postman (`File > Import`).
2. Set the collection variable `baseUrl` to `http://localhost:5000` (already default).
3. Run requests in this order to test the full flow:
   - **GET** `/books` → confirm the 3 seeded books are returned
   - **POST** `/books` → create a new book, note the returned `id`
   - **GET** `/books/:id` → fetch the new book by its id
   - **PUT** `/books/:id` → update a field (e.g. `availability`)
   - **DELETE** `/books/:id` → delete the book, then GET again to confirm 404
4. Test error handling:
   - GET `/books/abc` → expect `400 Bad Request`
   - GET `/books/999` → expect `404 Not Found`
   - POST `/books` with an empty body → expect `400` with validation errors
   - GET `/unknown-route` → expect `404 Not Found`

---

## 📸 Screenshots

Add your Postman testing screenshots inside the `/screenshots` folder and reference them here, e.g.:

```
![Get All Books](screenshots/get-all-books.png)
```

---

## 🎓 Learning Outcomes

- Understanding REST architecture and CRUD principles
- Building modular Express applications (routes/controllers/middleware separation of concerns)
- Writing and using custom Express middleware
- Implementing centralized error handling
- Input validation and defensive programming
- Working with in-memory data structures as a lightweight persistence layer
- API testing using Postman
- Preparing a project for professional GitHub submission

---

## 🚀 Future Enhancements

- Integrate a real database (MongoDB/PostgreSQL) with Mongoose/Sequelize
- Add user authentication (JWT) and role-based access control
- Add automated tests (Jest + Supertest)
- Add Swagger/OpenAPI documentation
- Add rate limiting and security headers (helmet, express-rate-limit)
- Dockerize the application
- Add CI/CD pipeline (GitHub Actions)

---

## 👤 Author

**Your Name**
GitHub: [your-username](https://github.com/your-username)

## 📄 License

This project is licensed under the **MIT License**.
