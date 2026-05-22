# 12 - MongoDB Basics

## What You Will Learn
In this lesson, you will dive into MongoDB, the most popular NoSQL database for Node.js. You will learn how data is structured using BSON, Collections, and Documents, and the basic logic of CRUD operations.

## Introduction
When building a Node.js backend, MongoDB is the most natural database to choose. Why? Because Node.js uses JavaScript objects, and MongoDB stores data as JavaScript objects (technically BSON, which is Binary JSON). 

This means you don't have to translate your data. You can take an object from your Express server and drop it straight into MongoDB without any friction.

## Why This Concept Is Important
MongoDB powers millions of modern web applications. Understanding its core concepts is required before we can connect it to our Express server in the next lesson.

## Real-World Example
Imagine a **Library's Storage Room**.

- **Cluster (The Building)**: The actual server or cloud computer holding your databases.
- **Database (A specific room)**: You might have one room for "Fiction Books" and one room for "Science Books".
- **Collection (A bookshelf)**: Inside the Science room, you have a specific shelf just for "Biology".
- **Document (A single book)**: A single book on that shelf containing all the specific text and images.

## Detailed Explanation

### 1. BSON (Binary JSON)
While MongoDB looks exactly like JSON when you write it, under the hood it saves it as BSON. 

*Meaning*: Binary representation of JSON.
*Why it is used*: JSON is just text, which is slow to search. BSON converts it to binary (1s and 0s) making it much faster and allowing for extra data types (like actual Dates and Images).

### 2. The _id Field
Every single time you save a new Document into MongoDB, Mongo automatically generates a totally unique, random string called an `ObjectId` and assigns it to a field named `_id`.

*Meaning*: The unique primary key for a document.
*Why it is used*: If you have two users named "Altamash", you need a way to tell them apart. The `_id` guarantees uniqueness.

### 3. Collections and Documents
- **Database Name**: `school_app`
  - **Collection**: `students`
    - **Document 1**: `{ _id: "123", name: "Altamash", grade: "A" }`
    - **Document 2**: `{ _id: "124", name: "Rahul", grade: "B" }`
  - **Collection**: `teachers`
    - **Document 1**: `{ _id: "999", name: "Mr. Smith", subject: "Math" }`

### 4. Basic CRUD Operations in Mongo Shell
MongoDB has its own query language to perform CRUD (Create, Read, Update, Delete). 

* **Create**: `insertOne()` or `insertMany()`
* **Read**: `find()` or `findOne()`
* **Update**: `updateOne()` or `updateMany()`
* **Delete**: `deleteOne()` or `deleteMany()`

## Syntax / Code Example

If you were typing directly into the MongoDB database terminal, here is how the commands look:

```javascript
// 1. CREATE: Add a new user to the "users" collection
db.users.insertOne({
    name: "Altamash",
    role: "Developer",
    skills: ["Node.js", "MongoDB"]
})

// 2. READ: Find all users who are Developers
// The object inside find() is the "filter"
db.users.find({ role: "Developer" })

// 3. UPDATE: Find Altamash and add "Express" to his skills
// $set is a special Mongo operator that modifies data
db.users.updateOne(
    { name: "Altamash" }, // Step 1: Find him
    { $set: { age: 25 } } // Step 2: Update him
)

// 4. DELETE: Remove the user John
db.users.deleteOne({ name: "John" })
```

## Summary
MongoDB is a NoSQL database that stores data in flexible, JSON-like Documents grouped into Collections. Every document automatically gets a unique `_id`. Because it is so similar to raw JavaScript objects, it is incredibly easy and fast to use with Node.js backends.
