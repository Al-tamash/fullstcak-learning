# 10 - MVC Architecture

## What You Will Learn
In this lesson, you will learn how to properly organize a massive backend codebase using the MVC (Model-View-Controller) architecture pattern.

## Introduction
If you put all your routes, all your database logic, and all your HTML rendering inside a single `server.js` file, your code will become a nightmare to read. 

To solve this, the software industry adopted a design pattern called **MVC**. It forces you to separate your code into three distinct buckets, ensuring your project remains clean, scalable, and easy to debug.

## Why This Concept Is Important
When you join a real company, they will not have everything in one file. They will have hundreds of folders. If you do not understand MVC (or its modern variations), you will be completely lost on your first day of work.

## Real-World Example
Let's go back to the **Restaurant**.

- **Model (The Kitchen & Fridge)**: This handles all the raw data (ingredients). It knows how to talk to the database. It doesn't care about the customer.
- **View (The Plate & Presentation)**: This is what the customer actually sees. In a modern stack, the View is usually your React/Next.js frontend.
- **Controller (The Waiter)**: The middleman. The Waiter takes the customer's request, goes to the Kitchen (Model) to get the food, and then brings it out to the customer's Plate (View).

## Detailed Explanation

### 1. Model (Data Layer)
The Model is strictly responsible for communicating with your Database. 

*Meaning*: The logic that handles fetching, saving, and updating data.
*Why it is used*: If you ever switch from MongoDB to SQL, you only have to change the Model files, not your entire app.
*Where it is used*: Inside a `models/` folder (e.g., `models/User.js`).

### 2. View (Presentation Layer)
The View is what the user sees. 

*Meaning*: The UI (User Interface).
*Why it is used*: To separate design from backend logic.
*Where it is used*: In modern full-stack development, the View is completely separated from the backend (e.g., it lives in a Next.js folder). If you use a template engine like EJS, it lives in a `views/` folder.

### 3. Controller (Logic Layer)
The Controller contains the actual brain of your application. 

*Meaning*: The functions that handle the incoming Request, run the business logic, and send the Response.
*Why it is used*: It keeps your Route files clean. Instead of writing 50 lines of logic inside `app.get()`, you just point `app.get()` to a Controller function.
*Where it is used*: Inside a `controllers/` folder (e.g., `controllers/userController.js`).

## Syntax / Code Example

Here is how a clean folder structure looks using MVC:

```text
/my-backend
  ├── /models
  │     └── userModel.js       <-- Handles Database stuff
  ├── /controllers
  │     └── userController.js  <-- Handles Logic
  ├── /routes
  │     └── userRoutes.js      <-- Handles URLs only
  └── server.js                <-- Entry point
```

**1. `routes/userRoutes.js` (Clean and simple!)**
```js
import express from 'express';
import { getAllUsers } from '../controllers/userController.js';

const router = express.Router();

// The route just points to the controller. It has NO logic inside it!
router.get('/', getAllUsers); 

export default router;
```

**2. `controllers/userController.js` (The Brains)**
```js
import User from '../models/userModel.js'; // Import the model

export const getAllUsers = async (req, res) => {
    try {
        // 1. Controller asks the Model for data
        const users = await User.findFromDatabase(); 
        
        // 2. Controller sends data back to the View/Client
        res.status(200).json(users);
        
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};
```

## Summary
MVC (Model-View-Controller) is a file structure pattern that separates concerns. The **Model** touches the database, the **View** shows the data to the user, and the **Controller** acts as the brain connecting the two. By separating your routes, controllers, and models into different folders, your application remains clean and professional.
