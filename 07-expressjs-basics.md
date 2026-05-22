# 07 - Express.js Basics

## What You Will Learn
In this lesson, you will learn what Express.js is, why it is the standard for Node.js backends, and how to create your very first web server with basic routing.

## Introduction
While Node.js is powerful, building a backend using *only* raw Node.js (with the core `http` module) is very difficult and requires writing hundreds of lines of complex code just to handle simple tasks.

To make our lives easier, a developer created a package called **Express.js**. It is the most popular, fast, and minimalist framework for building web applications and APIs in Node.js.

## Why This Concept Is Important
Express.js is the backbone of the "MERN" stack (MongoDB, Express, React, Node). Almost every Node.js backend job you apply for will expect you to be highly proficient in Express.

## Real-World Example
Imagine you want to build a **Car**.

- **Raw Node.js**: Gives you metal, rubber, and bolts. You have to build the engine, the steering wheel, and the seats entirely from scratch before you can even start driving.
- **Express.js**: Gives you a fully assembled chassis. It gives you a steering wheel, an engine, and pedals. You just have to decide what color to paint it and where to drive it. 

Express abstracts away the hard parts so you can focus on building features.

## Detailed Explanation

### 1. Framework
Express is a framework. 

*Meaning*: A pre-written structure that dictates how you should build your application.
*Why it is used*: It provides built-in tools for routing, handling requests, and managing servers safely.
*Where it is used*: Installed via NPM (`npm install express`) and imported into your main file.

### 2. Routing
When a client sends an HTTP request (like typing a URL into a browser), the Server needs to know exactly what code to execute. This is called routing.

*Meaning*: Connecting a specific URL path (like `/about`) and an HTTP Method (like `GET`) to a specific JavaScript function.
*Why it is used*: To ensure that going to `/users` returns user data, and going to `/products` returns product data.

### 3. Request (`req`) and Response (`res`)
Every route function in Express automatically gives you two massive objects: `req` and `res`.
- **`req` (Request)**: Contains all the data the user sent *to* the server (e.g., their IP address, browser type, or form data like a typed password).
- **`res` (Response)**: The tool you use to send data *back* to the user (e.g., sending HTML, text, or JSON data).

## Syntax / Code Example

Here is how you create a fully functioning web server in just 10 lines of code!

```js
// 1. Import Express
import express from 'express';

// 2. Initialize the Express application
const app = express();
const PORT = 3000; // The "door" our server will listen on

// 3. Define a Route (When user GETs the homepage '/')
app.get('/', (req, res) => {
    // We use the 'res' object to send a response back
    res.send('Hello World! Welcome to my Express Server.');
});

// Another Route (When user GETs '/profile')
app.get('/profile', (req, res) => {
    // Sending JSON data (Very common in APIs!)
    res.json({ name: "Altamash", role: "Developer" });
});

// 4. Start the server
app.listen(PORT, () => {
    console.log(`Server is running live on http://localhost:${PORT}`);
});
```

**How to run it:**
1. Save this in `index.js`.
2. Run `node index.js` in your terminal.
3. Open your browser and type `http://localhost:3000`. You will see your server's response!

## Summary
Express.js simplifies Node.js backend development by providing easy-to-use tools for server creation and routing. We use `app.get()`, `app.post()`, etc., to define Routes, and we rely on the powerful `req` and `res` objects to communicate with the Client.
