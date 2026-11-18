# Lab 2: SQLite database and CRUD routes

**Name:** Marthala Venkata Tejasri
**Registration Number:** 252U1R7062 
**Section:** CSE - FSD - 2B

## Live Deployment

https://adbms-lab-02.onrender.com/

## Test Endpoints

GET All Books: https://adbms-lab-02.onrender.com/books/

GET Book by ID: https://adbms-lab-02.onrender.com/books/1/

## The API is deployed and tested successfully on Render.

## How to run

Run these commands from the `lab-02` folder:

```bash
npm install
npm run dev
```

The server runs locally on port 3000. On a hosting platform it uses the `PORT` environment variable when provided.

## Database

Database file: `database/books.db`  
Table: `book` (id, title, author, price, pages)

The included database contains 10 sample rows. To recreate/populate the database using SQLite CLI, first delete the existing `database/books.db`, then run:

```bash
sqlite3 database/books.db < database/books.sql
```

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/books/` | Get all books |
| GET | `/books/:bookId/` | Get one book by ID |
| POST | `/books/` | Add a book |
| PUT | `/books/:bookId/` | Update a book |
| DELETE | `/books/:bookId/` | Delete a book |

POST and PUT JSON body example:

```json
{
  "title": "Sample Book",
  "author": "Sample Author",
  "price": 350,
  "pages": 200
}
```

## Screenshots


- `get-all-books-01.png`
- `get-all-books-02.png`
- `get-all-books-verify.png`
- `get-single-book.png`
- `post-book-01.png`
- `post-book-verify.png`
- `update-book-01.png`
- `update-verify.png`
- `delete-book-01.png`
- `delete-book-02.png`
- `delete-verify.png`
- `sqlite-table.png`



## To get all books

![Get all books](screenshots/get-all-books-01.png)
![Get all books](screenshots/get-all-books-02.png)
![Get all books](screenshots/get-all-books-verify.png)



## To get a single book by bookId

![Get a book](screenshots/get-single-book.png)


## To create a new book

![Post a book](screenshots/post-book-01.png)
![Post a book](screenshots/post-book-verify.png)


## To update any book

![Update book](screenshots/update-book-01.png)
![Update book](screenshots/update-verify.png)

## To delete any book

![Delete book](screenshots/delete-book-01.png)
![Delete book](screenshots/delete-book-02.png)
![Delete book](screenshots/delete-verify.png)

## The sqlite database CLI

![sqlite book](screenshots/sqlite-table.png)



## Viva Questions

1. Why await the database call?
- We use await to wait for the database operation to complete.
- It ensures the result is available before executing the next statement.
- It helps handle asynchronous operations properly.
- It prevents errors caused by accessing data before it is fetched.


2. What is SQL injection and how do placeholders prevent it?
- SQL injection is a security attack where malicious SQL code is entered through user input.
- It can allow attackers to access, modify, or delete database information.
- Placeholders (?) separate user input from SQL commands.
- They ensure user input is treated as data rather than executable SQL code.


3. When is PUT used instead of POST?
- POST is generally used to create a new resource.
- PUT is used to update or completely replace an existing resource.
- PUT usually targets a specific resource URL using its ID.
- Example: POST /users creates a user, while PUT /users/5 updates user 5.