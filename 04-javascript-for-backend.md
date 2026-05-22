# 04 - JavaScript for Backend

## What You Will Learn
In this lesson, you will learn the most critical JavaScript concepts required for Backend development: Asynchronous logic using Callbacks, Promises, and Async/Await.

## Introduction
In the last lesson, we learned that Node.js is "Non-blocking" (Asynchronous). Because Node.js doesn't stop and wait for slow tasks (like fetching from a database), we need a way to tell our code: *"Hey, go do this slow task, and whenever you finish, let me know so I can send the data to the user."*

To handle this, JavaScript uses three main techniques: Callbacks (old), Promises (newer), and Async/Await (modern).

## Why This Concept Is Important
If you don't understand Async/Await, your backend will break. You will try to send data to the frontend before the database has even finished fetching it. Mastering this is the #1 skill for a JavaScript Backend Developer.

## Real-World Example
Imagine you go to a **Coffee Shop**.

- **Synchronous (Blocking)**: You order coffee. You stand at the register waiting. Nobody else can order until your coffee is done. (Bad!)
- **Callback**: You order coffee. The barista asks for your name. You sit down. When the coffee is ready, the barista yells your name (calls you back).
- **Promise**: You order coffee. The cashier gives you a little electronic buzzer. You have a "Promise" that eventually, the buzzer will ring (Resolved) or the machine breaks (Rejected). 
- **Async/Await**: You are reading a book (Async code block). You order coffee. You `await` the coffee. To your brain, the code reads cleanly step-by-step, but in reality, you aren't blocking the rest of the store.

## Detailed Explanation

### 1. Callbacks (The Old Way)
A callback is simply a function passed inside another function as an argument. The outer function does its job, and then "calls back" the inner function when it is done.

*Meaning*: A function executed after another function finishes.
*Why it is used*: To handle asynchronous tasks.
*Where it is used*: Older Node.js code and old libraries. (We try to avoid it now because it leads to "Callback Hell"—messy, deeply nested code).

### 2. Promises (The Better Way)
A Promise is a JavaScript object that represents the eventual completion (or failure) of a background task. It can be in 3 states:
1. **Pending**: Still working on it.
2. **Fulfilled (Resolved)**: Success! Here is your data.
3. **Rejected**: Failed! Here is the error.

*Meaning*: An object holding a future value.
*Why it is used*: It makes asynchronous code cleaner and easier to read than callbacks.
*Where it is used*: Almost everywhere in modern JavaScript.

### 3. Async / Await (The Best Way)
`async` and `await` are special keywords built on top of Promises. They make asynchronous code look like normal, step-by-step synchronous code. 

*Meaning*: Syntactic sugar over Promises.
*Why it is used*: It makes backend code extremely clean, easy to read, and easy to find errors in using `try/catch`.
*Where it is used*: You will use this in 99% of your database queries and API calls.

## Syntax / Code Example

Here is how the exact same database query looks in all three styles. Notice how much cleaner Async/Await is at the end!

```js
// Fake Database Function
function fetchUserFromDatabase() { /* ... */ }

// --- 1. THE CALLBACK WAY (Messy) ---
fetchUserFromDatabase("Altamash", function(error, user) {
    if (error) {
        console.log("Error finding user!");
    } else {
        console.log("Found user: " + user.name);
    }
});


// --- 2. THE PROMISE WAY (Better) ---
// Uses .then() for success and .catch() for errors
fetchUserFromDatabase("Altamash")
    .then(user => {
        console.log("Found user: " + user.name);
    })
    .catch(error => {
        console.log("Error finding user!");
    });


// --- 3. THE ASYNC/AWAIT WAY (Industry Standard) ---
// You must wrap await inside an async function!
async function getUser() {
    try {
        // Code pauses here ONLY for this function until DB finishes
        const user = await fetchUserFromDatabase("Altamash");
        console.log("Found user: " + user.name);
        
    } catch (error) {
        console.log("Error finding user!");
    }
}

getUser(); // Run the function
```

## Summary
Because Node.js runs tasks in the background, we must use `async` and `await` to handle data that takes time to fetch. Instead of freezing the server, Node will handle other users' requests while it waits for your data to resolve.
