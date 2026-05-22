# 03 - Introduction to Node.js

## What You Will Learn
In this lesson, you will learn what Node.js is, why it was created, and how it allows JavaScript to run outside of the web browser. You will also learn about the V8 Engine and "Non-blocking" code.

## Introduction
For a very long time, JavaScript could only live inside a web browser (like Google Chrome). It was strictly a "Frontend" language. If you wanted to build a backend server, you had to use languages like PHP, Java, or Python.

In 2009, a developer named Ryan Dahl had a brilliant idea: *What if we take the JavaScript engine out of Google Chrome and put it directly on our computers?* 

That is exactly what Node.js is. Node.js is **not** a new language. It is simply a wrapper that lets you run JavaScript on your computer (or a server) instead of in a browser.

## Why This Concept Is Important
To build backends with JavaScript, you must use Node.js. Understanding how it works will help you write faster, more efficient code and help you pass job interviews (interviewers love asking about Node.js architecture!).

## Real-World Example
Imagine a very busy **Fast Food Restaurant**.

- **Traditional Servers (like PHP)**: They work like a restaurant with 10 cashiers. If a cashier takes an order that takes 5 minutes to cook, that cashier stands still and waits. They are **blocked** from helping the next customer. If 10 customers have slow orders, the restaurant completely freezes!
- **Node.js (Non-blocking)**: It works like a restaurant with **1 Super-Manager**. The manager takes your order, passes the ticket to the kitchen, and *immediately* turns to the next customer in line. When your food is ready, the kitchen rings a bell, and the manager gives it to you. The manager is never **blocked** from taking new orders.

## Detailed Explanation

### 1. JavaScript Runtime Environment
A "Runtime" is simply a program that reads your code and executes it. 

*Meaning*: The environment where your code runs.
*Why it is used*: JavaScript by itself is just text. It needs a runtime to read the text and make the computer actually do things.
*Where it is used*: Browsers have their own runtime. Node.js provides a runtime for your operating system.

### 2. The V8 Engine
Inside Google Chrome, there is an engine called V8. Its job is to translate human-readable JavaScript code into machine code (1s and 0s) that the computer processor understands.

*Meaning*: Google's super-fast JavaScript translator.
*Why it is used*: Because computers don't understand English or JavaScript, they only understand binary math.
*Where it is used*: Inside Chrome, and inside Node.js.

### 3. Non-Blocking I/O (Asynchronous)
I/O stands for Input/Output (like reading a file from a hard drive or fetching data from a database). "Non-blocking" means Node.js will not stop and wait for a slow task to finish. It will start the slow task in the background and continue running the rest of your code.

*Meaning*: Doing multiple things at the same time without freezing.
*Why it is used*: It makes Node.js incredibly fast and capable of handling thousands of users at exactly the same time.

## Syntax / Code Example

Because Node.js runs on your computer, you suddenly have access to your computer's files! You cannot do this in a browser for security reasons.

```js
// An example of running Node.js code to read a file from the computer

const fs = require('fs'); // 'fs' stands for File System

console.log("1. Starting to read the file...");

// Node tells the computer to read the file, but DOES NOT WAIT for it.
fs.readFile('secret-data.txt', 'utf8', function(error, data) {
    // This function runs later, when the file is finally ready
    console.log("3. File reading finished! Here is the data: " + data);
});

// This prints immediately, proving Node is non-blocking!
console.log("2. Doing other work while the file is being read...");
```

**Expected Output:**
```
1. Starting to read the file...
2. Doing other work while the file is being read...
3. File reading finished! Here is the data: Hello World!
```

## Summary
Node.js is a runtime that allows you to execute JavaScript on a server instead of a browser. It is powered by Google's V8 engine and uses a "non-blocking" architecture, making it incredibly fast and perfect for modern web applications.
