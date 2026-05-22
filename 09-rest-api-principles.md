# 09 - REST API Principles

## What You Will Learn
In this lesson, you will learn what an API is, what makes it "RESTful", and how to use standard HTTP Methods (GET, POST, PUT, DELETE) and Status Codes.

## Introduction
We know that the Frontend and the Backend talk to each other. But *how* do they talk? Do they speak English? Do they send emails? No, they use an **API** (Application Programming Interface). 

In the modern web, almost all APIs follow a strict set of design rules called **REST** (Representational State Transfer). If you build your server following these rules, you are building a "REST API".

## Why This Concept Is Important
If you do not follow REST rules, other developers will hate using your backend. REST is the global standard. If you understand REST, you can build an API that an iPhone app, an Android app, and a React website can all connect to at the exact same time without breaking.

## Real-World Example
Imagine a **Public Library**.

- **API**: The Librarian. You cannot just walk in and steal books. You must ask the Librarian to do it for you using a specific language.
- **GET**: You ask the Librarian to *find* a book for you.
- **POST**: You bring a brand new book to *donate* to the library.
- **PUT**: You bring an updated version of a book to *replace* an old one.
- **DELETE**: You ask the Librarian to *destroy* a book.

## Detailed Explanation

### 1. What is an API?
An API is simply a bridge that allows two different pieces of software to talk to each other. 

*Meaning*: Application Programming Interface.
*Why it is used*: So the frontend React code doesn't have to know *how* the database works. It just asks the API, and the API does the hard work.

### 2. HTTP Methods (CRUD)
REST APIs map directly to **CRUD** operations (Create, Read, Update, Delete). You use different HTTP "verbs" depending on what you want to do.

- **`GET` (Read)**: Used to fetch data. (Never use this to send passwords, as GET requests are visible in the URL).
- **`POST` (Create)**: Used to send new data to the server (like registering a new user).
- **`PUT` / `PATCH` (Update)**: Used to modify existing data. (PUT replaces everything; PATCH updates just one small piece).
- **`DELETE` (Delete)**: Used to remove data.

### 3. HTTP Status Codes
When the server replies, it includes a 3-digit number called a Status Code so the frontend instantly knows if it worked or failed.
- **`200 OK`**: Everything went perfectly.
- **`201 Created`**: You successfully `POST`ed new data.
- **`400 Bad Request`**: The user messed up (e.g., they forgot to type their email).
- **`401 Unauthorized`**: You need to log in first.
- **`404 Not Found`**: The data or route does not exist.
- **`500 Internal Server Error`**: The backend developer (you) wrote bad code and the server crashed!

## Syntax / Code Example

Here is how a proper REST API looks in Express:

```js
import express from 'express';
const app = express();
app.use(express.json());

// Fake database
let users = [{ id: 1, name: "Altamash" }];

// 1. GET (Read All)
app.get('/api/users', (req, res) => {
    res.status(200).json(users);
});

// 2. POST (Create)
app.post('/api/users', (req, res) => {
    const newUser = req.body;
    users.push(newUser);
    // Send 201 Created status!
    res.status(201).json({ message: "User added successfully", user: newUser });
});

// 3. DELETE (Destroy)
// Notice the ':id' - this is a URL Parameter!
app.delete('/api/users/:id', (req, res) => {
    const userId = req.params.id;
    // Logic to delete user...
    res.status(200).json({ message: `User ${userId} deleted.` });
});

app.listen(3000, () => console.log("REST API running..."));
```

## Summary
A REST API uses standard HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) to perform CRUD operations on data. It always replies with standard HTTP Status Codes so the client knows exactly what happened. Building a clean REST API allows any frontend application to easily connect to your backend.
