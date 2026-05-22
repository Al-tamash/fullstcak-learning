# 19 - API Security

## What You Will Learn
In this lesson, you will learn the most common ways hackers attack a Node.js server and the simple Middleware tools you can install to stop them. We will cover CORS, Helmet, Rate Limiting, and Injection Attacks.

## Introduction
Once you deploy your server to the public internet, it will be attacked. There are automated bots scanning the internet 24/7 looking for weak Express servers to exploit. 

As a Backend Developer, you must be paranoid. You cannot trust the data the user sends you, and you must build walls around your server.

## Why This Concept Is Important
A security breach can destroy a company overnight. If you build an API without basic security middleware, you leave the door wide open for hackers to crash your server or steal your database.

## Real-World Example
Imagine a **Medieval Castle**.

- **CORS (Drawbridge)**: Only lets people from friendly kingdoms cross the moat.
- **Helmet (Guard Armor)**: Hides the fact that your guards are wearing cheap metal, making it harder for enemies to know where to shoot.
- **Rate Limiting (Moat Gate)**: Only allows 5 horses per minute. Prevents a stampede from breaking the door down.
- **Data Sanitization (Wagon Inspection)**: Checks every wagon entering the castle. If a wagon says "Apples", but is secretly full of explosives (Code Injection), the guards throw it in the moat.

## Detailed Explanation

### 1. CORS (Cross-Origin Resource Sharing)
By default, web browsers block frontend websites from talking to backend APIs that are on different domains. (e.g., `www.my-react-app.com` cannot talk to `api.my-backend.com`). 
*Fix*: We install the `cors` package to explicitly tell the browser, "It's okay, I trust this specific frontend domain."

### 2. Rate Limiting (Preventing DDoS)
A hacker can write a script to send 10,000 requests per second to your `/login` route. Your server will run out of memory and crash.
*Fix*: We install `express-rate-limit` to say, "One IP address can only make 100 requests per 15 minutes. If they make 101, block them automatically."

### 3. Helmet (Hiding Metadata)
Express sends hidden HTTP headers in every response that literally say: `X-Powered-By: Express`. You are telling hackers exactly what software you use, making it easy for them to look up known Express weaknesses!
*Fix*: We install `helmet`, which automatically hides these headers and adds 10+ new security headers.

### 4. NoSQL / SQL Injection
If a hacker types `{"$gt": ""}` into a MongoDB password field instead of a real password, they can trick the database into evaluating it as a command ("Password is Greater Than empty string = True"), logging them in without a password!
*Fix*: We install `express-mongo-sanitize` to strip out dangerous characters (like `$`) from user input.

## Syntax / Code Example

Here is how you make your Express app 10x more secure with just 5 lines of middleware:

```bash
npm install cors helmet express-rate-limit express-mongo-sanitize
```

```js
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';

const app = express();

// 1. Helmet: Put on the armor first! (Hides Express headers)
app.use(helmet());

// 2. CORS: Lower the drawbridge for specific websites
app.use(cors({
    origin: 'https://my-react-frontend.com' // ONLY allow this website
}));

// 3. Data Sanitization: Check the wagons for explosives
app.use(express.json()); // Parse JSON first
app.use(mongoSanitize()); // Instantly remove any '$' or '.' from req.body

// 4. Rate Limiting: Prevent stampedes
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per window
    message: "Too many requests, please try again later."
});

// Apply rate limiter to all routes
app.use(limiter);

// --- Normal Routes below this ---
app.get('/api/data', (req, res) => {
    res.send("Secure data!");
});

app.listen(3000, () => console.log("Secure server running."));
```

## Summary
Never trust the client. Always assume you will be attacked. By installing basic middleware like `cors`, `helmet`, `express-rate-limit`, and data sanitizers, you build a massive wall around your Node.js server that protects against 90% of common automated attacks.
