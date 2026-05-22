# Level 3: Authentication & Security Explained 🔒

Adding Authentication changes everything. Let's break down exactly what we just did and why.

## The Problem
Before this upgrade, our API was "Public". Anyone could send a `DELETE` request to `/api/notes/:id` and destroy data without permission. We needed to put a lock on the door.

## 1. The Setup (`User.js` & `bcrypt`)
We created a `User` model. But here is the golden rule of backend development: **Never save plain-text passwords**. 
If we save `"password123"` in the database, and hackers steal our database, our users' lives are ruined. 
- In `authController.js`, when a user registers, we use `bcrypt.hash()` to scramble the password into meaningless dust (e.g., `$2a$10$w...`). 
- When they login later, we use `bcrypt.compare()` to check if what they typed matches the dust.

## 2. The Golden Ticket (`JWT`)
HTTP is stateless. When a user logs in, the server immediately forgets who they are 1 millisecond later.
To fix this, we generate a **JSON Web Token (JWT)**.
Think of a JWT like a **VIP Wristband** at a concert.
1. The user logs in (shows their ID/Password to the ticket booth).
2. The server says "You are real" and hands them a cryptographically signed Token (the Wristband).
3. The server forgets them.

## 3. The Bouncer (`authMiddleware.js`)
Now the user wants to fetch their notes (`GET /api/notes`). They don't send their password again. They just send the JWT Wristband in the Headers of their request.

Our `protect` middleware acts as the **Bouncer** at the VIP door.
- It intercepts the request *before* it reaches the Controller.
- It checks the Header for a Token.
- It uses `jwt.verify()` with our `JWT_SECRET` to ensure the wristband wasn't forged or faked by a hacker.
- If it is real, the Bouncer lets the user pass (`next()`). If it is fake, the Bouncer throws them out (`401 Not Authorized`).

## 4. The Lock (`noteRoutes.js`)
We went into our `noteRoutes.js` and physically placed the Bouncer (`protect`) in front of every single route. 
Now, if you try to fetch notes in Postman without sending a Token, you will get rejected!

### How to test this in Postman:
1. `POST` to `http://localhost:5000/api/auth/register` to create a user. Copy the `token` string you receive.
2. Go to your `GET /api/notes` request.
3. Click the **"Authorization"** tab in Postman.
4. Select **"Bearer Token"**.
5. Paste your token in the box and hit Send. The Bouncer will let you in!
