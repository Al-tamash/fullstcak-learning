# 17 - Password Security

## What You Will Learn
In this lesson, you will learn the most critical rule of backend development: NEVER save plain text passwords in a database. You will understand the difference between Encryption and Hashing, and how to use `bcrypt` and "Salts".

## Introduction
If your database gets hacked (which happens to even the biggest companies), the hackers will steal all your users' passwords. If you saved a user's password as exactly what they typed (e.g., `"myPassword123"`), the hacker can instantly log into their bank, their email, and their social media. 

To prevent this, we scramble passwords before saving them using a one-way math algorithm called **Hashing**.

## Why This Concept Is Important
Saving plain-text passwords in a database is a fireable offense in the tech industry. It is illegal under many privacy laws (like GDPR). You must know how to properly hash passwords to protect your users.

## Real-World Example
Imagine you have a **Secret Message**.

- **Encryption**: You put the message in a box and lock it with a key. You give the box to a friend. If they have the key, they can open the box and read the original message. *(Can be reversed).*
- **Hashing**: You put the message in a massive Blender and turn it on. What comes out is a pile of dust. Nobody on earth can look at that dust and rebuild the original paper. *(Cannot be reversed).*

## Detailed Explanation

### 1. Hashing
Hashing is a mathematical algorithm that takes an input (a password) and turns it into a long string of random characters.
- If you hash `"apple"`, you get: `xg412bx...`
- If you hash `"apple"` again, you get the exact same `xg412bx...`
- But you can NEVER take `xg412bx...` and decrypt it back into `"apple"`. 

*Meaning*: A one-way scrambled string.
*Why it is used*: So even if the database is hacked, the hacker only gets dust, not the real password.

### 2. Rainbow Tables
Hackers are smart. They know that `"password123"` always hashes to `ab12xx`. So, they created massive dictionaries (called Rainbow Tables) of millions of pre-hashed common passwords. If your database gets hacked, they just compare your hashes to their dictionary to find a match.

### 3. Salting
To defeat Rainbow Tables, we use **Salts**. 
A "Salt" is a random string of text we glue to the user's password *before* we hash it.
- Altamash's password: `"apple"`
- We add a random salt: `"apple" + "djw82na"` = `"appledjw82na"`
- We hash that combined string. Now, even if two users have the exact same password, their hashes will look completely different because they got different salts!

## Syntax / Code Example

In Node.js, we use a standard NPM package called `bcrypt` to do all the heavy lifting for us.
Install it: `npm install bcrypt`

```js
import bcrypt from 'express';

// --- 1. REGISTERING A NEW USER ---
async function registerUser(plainTextPassword) {
    
    // Step 1: Generate the Salt
    // '10' is the salt rounds (how many times the blender runs). 
    // Higher is more secure, but slower. 10 is standard.
    const salt = await bcrypt.genSalt(10);
    
    // Step 2: Hash the password WITH the salt
    const hashedPassword = await bcrypt.hash(plainTextPassword, salt);
    
    // Step 3: Save 'hashedPassword' to the database, NOT plainTextPassword!
    console.log("Original:", plainTextPassword);
    console.log("Saved to DB:", hashedPassword); 
    // Looks like: $2b$10$X1aL.Tq42...
}

// --- 2. LOGGING IN A USER ---
async function loginUser(typedPassword, passwordFromDatabase) {
    
    // Step 1: We CANNOT decrypt the password from the database.
    // Instead, bcrypt hashes the typedPassword and compares the two hashes!
    const isMatch = await bcrypt.compare(typedPassword, passwordFromDatabase);
    
    if (isMatch) {
        console.log("Login Successful! Handing out JWT...");
    } else {
        console.log("Invalid Password!");
    }
}
```

## Summary
Never save passwords as plain text. Do not use Encryption (which can be unlocked). Use **Hashing** (which is one-way). To protect against hackers using pre-computed dictionaries, use an NPM package like `bcrypt` which automatically applies **Salts** (random data) to the password before hashing it.
