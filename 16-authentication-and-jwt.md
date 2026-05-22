# 16 - Authentication and JWT

## What You Will Learn
In this lesson, you will learn how Authentication works, the difference between Stateful (Sessions) and Stateless (Tokens) authentication, and how JSON Web Tokens (JWT) operate.

## Introduction
HTTP is "Stateless". This means every time a user refreshes the page or clicks a new link, the server completely forgets who they are. 

If a user logs in, how does the server remember them when they go to their profile page 2 seconds later? We solve this using **Authentication Tokens**. The most modern, scalable way to do this is using **JWT** (JSON Web Tokens).

## Why This Concept Is Important
Every app has users. Every app has a login screen. If you cannot securely authenticate a user and protect their private data, you cannot build a real-world backend application. 

## Real-World Example
Imagine a **Music Festival**.

- **Logging In (The Gate)**: You show the security guard your ID and Ticket (Username and Password). They verify you are real.
- **The Token (The Wristband)**: Once verified, they snap a tamper-proof wristband (JWT) onto your arm.
- **Subsequent Requests**: When you want to enter the VIP Tent, you *don't* pull out your ID and Ticket again. You just show the bouncer your wristband. The bouncer looks at it, sees it's authentic, and lets you in.

## Detailed Explanation

### 1. Sessions vs Tokens
There are two ways to remember users:
- **Sessions (Old/Stateful)**: The server keeps a massive list in its memory of everyone who is logged in. *Problem: If your server restarts, everyone is logged out! It's hard to scale to millions of users.*
- **JWT (Modern/Stateless)**: The server gives the user a cryptographic Token. The server doesn't remember anything! The user holds the token in their browser, and sends it back with every request. The server just does a quick math check to verify the token isn't fake.

### 2. What is a JWT?
A JSON Web Token is a long, scrambled string of text that looks like this:
`xxxxx.yyyyy.zzzzz`

It has 3 parts separated by dots:
1. **Header (`xxxxx`)**: Tells the server what algorithm was used to lock it.
2. **Payload (`yyyyy`)**: The actual data! (e.g., `{ userId: "123", role: "admin" }`). *Warning: Anyone can read this part, so NEVER put passwords in the payload!*
3. **Signature (`zzzzz`)**: The cryptographic seal. It is created using a "Secret Key" that ONLY your backend knows. If a hacker tries to change their role to "admin" in the payload, the Signature breaks, and your backend will reject the token.

### 3. The Authentication Flow
1. User sends `email` and `password` to `/login`.
2. Backend checks the Database. If password matches, backend generates a JWT and sends it back.
3. Frontend saves the JWT (usually in LocalStorage or an HttpOnly Cookie).
4. When the frontend wants to fetch private data, it attaches the JWT to the `Authorization` header of the HTTP request.
5. The backend Middleware verifies the token signature. If valid, it runs `next()`.

## Syntax / Code Example

To use JWT in Node.js, we install the package: `npm install jsonwebtoken`

```js
import jwt from 'jsonwebtoken';

// This must be kept highly secret in your .env file!
const SECRET_KEY = "super_secret_festival_key"; 

// --- 1. GENERATING A TOKEN (After successful login) ---
function loginUser(user) {
    // We put harmless data (like user ID) inside the payload
    const payload = { id: user._id, role: user.role };
    
    // We sign it with our secret key. It expires in 1 hour.
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
    
    return token; // Send this token to the frontend!
}

// --- 2. VERIFYING A TOKEN (Middleware to protect routes) ---
const protectRoute = (req, res, next) => {
    // The frontend sends the token in the Headers
    const token = req.headers.authorization?.split(" ")[1];
    
    if (!token) return res.status(401).json({ message: "No Wristband! Access Denied." });

    try {
        // We ask JWT to verify the signature using our Secret Key
        const decodedPayload = jwt.verify(token, SECRET_KEY);
        
        // It's valid! Attach the user info to the request for the next function
        req.user = decodedPayload; 
        next(); // Let them enter the VIP tent!
        
    } catch (error) {
        // The token was fake, modified, or expired!
        res.status(403).json({ message: "Invalid Wristband!" });
    }
};
```

## Summary
HTTP forgets users instantly. We solve this by issuing a **JWT** (JSON Web Token) upon login. The token holds basic user data and a cryptographic signature. The frontend sends this token with every future request, and the backend uses middleware to instantly verify the signature without needing to query the database every time.
