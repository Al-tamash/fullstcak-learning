# 08 - Middlewares in Express

## What You Will Learn
In this lesson, you will learn the core concept that powers Express.js: Middlewares. You will learn what they are, how the `next()` function works, and how to use built-in and custom middlewares.

## Introduction
When a Client sends a request to your Express server, that request doesn't just instantly hit your route function (`app.get`). Instead, it travels through a pipeline. 

You can place security checks, data parsers, or logging tools inside this pipeline. These tools that sit in the "middle" of the request and the final response are called **Middlewares**.

## Why This Concept Is Important
If you don't understand middlewares, you cannot secure your backend or parse data sent from the frontend. Everything in Express—from authentication to error handling—is built using middlewares. 

## Real-World Example
Imagine you are at an **Airport**.

1. **Request**: You arrive at the airport doors holding a ticket. 
2. **Middleware 1 (ID Check)**: A guard checks your Passport. If it's valid, he says "Next". If it's fake, he kicks you out (Response sent early).
3. **Middleware 2 (X-Ray Scanner)**: Your bags are scanned. If safe, you move "Next". If a weapon is found, you are arrested (Response sent early).
4. **Final Route (The Airplane)**: Only if you pass all the checks in the middle do you finally reach your destination.

## Detailed Explanation

### 1. What is Middleware?
Middleware is simply a JavaScript function that has access to the Request object (`req`), the Response object (`res`), and a special function called `next`.

*Meaning*: Functions that execute during the lifecycle of a request to the Express server.
*Why it is used*: To modify requests, check permissions, log data, or catch errors before reaching the final code.
*Where it is used*: Registered in Express using `app.use()`.

### 2. The `next()` Function
If a middleware finishes its job and everything is okay, it **must** call `next()`. If it forgets to call `next()`, the request is frozen forever, and the user's browser will just spin infinitely.

### 3. Types of Middleware
1. **Built-in**: Comes with Express. (e.g., `express.json()` which tells Express to understand JSON data).
2. **Custom**: Code you write yourself (e.g., a function to log the time of every request).
3. **Third-party**: Installed via NPM (e.g., `cors` to handle security, or `morgan` for professional logging).

## Syntax / Code Example

Here is how you write and use Middlewares in your server:

```js
import express from 'express';
const app = express();

// --- 1. BUILT-IN MIDDLEWARE ---
// This tells Express: "If the user sends JSON data, parse it so I can read it in req.body"
app.use(express.json());


// --- 2. CUSTOM MIDDLEWARE (Logger) ---
// Notice the 'next' parameter!
const loggerMiddleware = (req, res, next) => {
    console.log(`[LOG] Someone requested: ${req.url} at ${new Date()}`);
    
    // IMPORTANT: Move to the next step in the pipeline
    next(); 
};

// Apply the custom middleware globally (to all routes)
app.use(loggerMiddleware);


// --- 3. CUSTOM MIDDLEWARE (Security Check) ---
const requireVIP = (req, res, next) => {
    const isVIP = req.query.vip === "true"; // Checking URL for ?vip=true
    
    if (isVIP) {
        next(); // They are VIP, let them through
    } else {
        // They are NOT VIP. Stop the pipeline and send an error!
        // Notice we do NOT call next() here.
        res.status(403).send("Error: You are not a VIP!"); 
    }
};


// --- ROUTES ---
app.get('/', (req, res) => {
    res.send("Welcome to the public homepage.");
});

// We can apply middleware specifically to ONE route!
app.get('/secret', requireVIP, (req, res) => {
    res.send("Welcome to the secret VIP area.");
});

app.listen(3000, () => console.log("Server running..."));
```

## Summary
Middlewares are functions that sit between the incoming request and your final route. They can inspect, modify, or block the request entirely. Always remember: a middleware must either send a response (like an error) OR call `next()` to pass control to the next function in the pipeline!
