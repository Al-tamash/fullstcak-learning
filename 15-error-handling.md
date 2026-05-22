# 15 - Error Handling

## What You Will Learn
In this lesson, you will learn why servers crash, how to gracefully catch errors using `try/catch`, and how to build a Global Error Handler in Express.

## Introduction
In the real world, things break. Databases go offline, users send the wrong data, and third-party APIs timeout. 

If your backend code encounters an error and you haven't written code to handle it, your entire Node.js server will crash. Every other user on the website will be disconnected. Proper Error Handling prevents the server from crashing and sends a polite error message back to the frontend instead.

## Why This Concept Is Important
Junior developers write code that works when everything goes perfectly. Senior developers write code that survives when everything goes wrong. Proper error handling makes your API reliable and easy for frontend developers to use.

## Real-World Example
Imagine a **Circus Acrobat (Your Code)**.

- **Without Error Handling**: The acrobat slips from the tightrope, hits the ground, and dies. The entire circus shuts down, and all the customers are sent home. (Server Crash).
- **With Error Handling (`try/catch`)**: The acrobat slips, but falls safely into a massive safety net. The announcer says, "Sorry folks, slight technical difficulty!" and the next act begins immediately. (Graceful Error Response).

## Detailed Explanation

### 1. Try / Catch Blocks
In JavaScript, when you are doing something dangerous (like fetching from a database using `async/await`), you should wrap it in a `try/catch` block.

*Meaning*: "Try" to run this code. If it explodes, instantly jump to the "Catch" block and run that code instead.

### 2. Global Error Handling Middleware
Instead of writing `res.status(500).send("Error")` in 100 different route files, Express allows you to create one giant safety net at the very bottom of your application. If any route fails, you pass the error to this global middleware.

## Syntax / Code Example

Here is how you handle errors professionally in an Express app:

```js
import express from 'express';
const app = express();
app.use(express.json());

// --- 1. A DANGEROUS ROUTE ---
app.get('/api/data', async (req, res, next) => {
    try {
        // Attempt something dangerous
        const data = await Database.fetchImportantData();
        res.status(200).json(data);
        
    } catch (error) {
        // If it fails, the code jumps here!
        // Instead of crashing, we pass the error to the 'next' pipeline
        next(error); 
    }
});

// --- 2. ANOTHER ROUTE (Manually throwing an error) ---
app.post('/api/register', (req, res, next) => {
    const { email } = req.body;
    
    if (!email) {
        // We caught a user mistake! Create a custom error.
        const myError = new Error("Email is required!");
        myError.statusCode = 400; // Bad Request
        return next(myError);     // Throw it to the safety net
    }
    
    res.status(201).json({ message: "Registered!" });
});


// --- 3. THE GLOBAL ERROR HANDLER (The Safety Net) ---
// This middleware MUST have 4 arguments: (err, req, res, next)
// You place this at the VERY BOTTOM of your server.js file!
app.use((err, req, res, next) => {
    
    // Determine the status code (default to 500 if not specified)
    const statusCode = err.statusCode || 500;
    
    // Log the error for the backend team to see
    console.error("[ERROR CAUGHT]:", err.message);
    
    // Send a polite JSON response to the frontend React app
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

app.listen(3000, () => console.log("Server running with safety nets!"));
```

## Summary
Never leave asynchronous or database code naked; always wrap it in `try/catch`. When an error is caught, use `next(error)` to pass it down to a **Global Error Handling Middleware**. This keeps your code clean, prevents your server from completely crashing, and ensures the frontend always receives a predictable JSON error message.
