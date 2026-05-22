# 13 - Mongoose ODM

## What You Will Learn
In this lesson, you will learn how to connect your Express server to MongoDB using a powerful library called Mongoose. You will learn about Schemas, Models, and why Mongoose is critical for data validation.

## Introduction
In the last lesson, we learned that MongoDB is incredibly flexible. It is *so* flexible that if a user tries to sign up without a password, MongoDB will happily save the user anyway! 

This is dangerous. We need a way to enforce strict rules before data reaches the database. To solve this, we use an NPM package called **Mongoose**.

## Why This Concept Is Important
If you use raw MongoDB in production, your database will eventually fill up with corrupted, missing, or badly formatted data. Mongoose acts as a protective shield, guaranteeing that your data is clean before it is saved.

## Real-World Example
Imagine a highly exclusive **Nightclub** (The Database).

- **Raw MongoDB**: The club has no doors and no security. Anyone can walk in wearing anything.
- **Mongoose**: The giant, strict Bouncer standing outside the door. He holds a specific checklist (The Schema). 
  - "Are you over 18?"
  - "Are you wearing a tie?"
  - If you fail the checklist, he throws you out (Returns an Error) and you cannot enter the club.

## Detailed Explanation

### 1. ODM (Object Data Modeling)
Mongoose is an ODM. 

*Meaning*: A library that translates objects in code into documents in a database.
*Why it is used*: So you can write simple JavaScript to interact with the database instead of writing complex database queries.

### 2. Schema (The Rulebook)
A Schema is the strict set of rules you define for your data.

*Meaning*: A blueprint.
*Why it is used*: To force validation. For example, forcing the `email` field to be a String, forcing `age` to be a Number, and making `password` a *required* field.

### 3. Model
A Model is a wrapper around the Schema. It takes the blueprint and turns it into a functional tool that can actually talk to the database.

*Meaning*: A JavaScript class representing a specific Collection in MongoDB.
*Why it is used*: Models provide built-in functions like `User.find()`, `User.create()`, and `User.findByIdAndDelete()`.

## Syntax / Code Example

First, you install it: `npm install mongoose`

**1. Creating the Mongoose Model (`models/User.js`)**
```js
import mongoose from 'mongoose';

// 1. Create the Blueprint (Schema)
const userSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true, // Bouncer rule: MUST have a username
        unique: true    // Bouncer rule: Nobody else can have this name
    },
    age: { 
        type: Number, 
        default: 18     // If they don't provide an age, set it to 18
    },
    email: { type: String, required: true }
});

// 2. Turn the Schema into a Model and Export it
const User = mongoose.model('User', userSchema);
export default User;
```

**2. Connecting and using it in Express (`server.js`)**
```js
import express from 'express';
import mongoose from 'mongoose';
import User from './models/User.js';

const app = express();
app.use(express.json());

// 1. Connect to MongoDB using Mongoose
mongoose.connect('mongodb://localhost:27017/my_app')
    .then(() => console.log("Connected to MongoDB!"))
    .catch((err) => console.log("Database Error:", err));

// 2. Using the Model in a Route
app.post('/api/users', async (req, res) => {
    try {
        // Mongoose takes the request body, checks it against the Schema rules,
        // and if it passes, saves it to the database!
        const newUser = await User.create(req.body); 
        res.status(201).json(newUser);
        
    } catch (error) {
        // If the Bouncer (Mongoose) rejects the data, it throws an error here.
        res.status(400).json({ message: error.message });
    }
});

app.listen(3000, () => console.log("Server running."));
```

## Summary
Mongoose is the standard way to interact with MongoDB in Node.js. It allows us to create **Schemas** (blueprints/rules) and **Models** (tools to query the database). It ensures that all data entering our database is strictly validated, keeping our backend secure and bug-free.
