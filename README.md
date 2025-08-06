# Node.js Bookstore API

A simple RESTful API for managing a collection of books, built with Node.js and Express.  
This project is intended for learning and practicing Node.js backend development.

## Features
- List all books
- Get details of a specific book by ID
- Add a new book
- Update an existing book
- Delete a book
- Request logging and error handling middleware *(important)*

## API Endpoints

### Get all books
```
GET /api/books
```
Returns a list of all books.

### Get a book by ID
```
GET /api/books/:id
```
Returns the book with the specified ID.

### Add a new book
```
POST /api/books
```
Body (JSON):
```json
{
  "title": "Book Title",
  "author": "Author Name",
  "year": 2024
}
```

### Update a book
```
PUT /api/books/:id
```
Body (JSON):
```json
{
  "title": "New Title",
  "author": "New Author",
  "year": 2025
}
```

### Delete a book
```
DELETE /api/books/:id
```
Deletes the book with the specified ID.

## Setup & Usage

1. Install dependencies:
   ```
   pnpm install
   ```
2. Start the server:
   ```
   pnpm start
   ```
   The server will run on `http://localhost:5000`.

