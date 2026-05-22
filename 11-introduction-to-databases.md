# 11 - Introduction to Databases

## What You Will Learn
In this lesson, you will learn what databases are, the core differences between Relational (SQL) and Non-Relational (NoSQL) databases, and how to choose the right one for your project.

## Introduction
So far, our backend server forgets everything the second we restart it. If a user registers, their data is lost when the server turns off. 

To make data permanent (Persistent), we need a **Database**. A database is a highly optimized software system designed specifically to store, organize, and retrieve massive amounts of data in milliseconds.

## Why This Concept Is Important
Data is the most valuable asset in the world. As a backend developer, your primary job is protecting, saving, and querying data. Choosing the wrong type of database can cause a company millions of dollars in scaling costs down the line.

## Real-World Example
Imagine you are organizing a **Company Office**.

- **SQL (Relational)**: This is like a giant Excel Spreadsheet. Every employee MUST have a First Name, Last Name, and ID. If you try to add an employee who only has a "Nickname", the system rejects it. It is very strict and organized.
- **NoSQL (Non-Relational)**: This is like a giant Filing Cabinet. You can throw a folder in there with 50 pages, and another folder with just 1 post-it note. It doesn't care. It is flexible, fast, and doesn't force strict rules.

## Detailed Explanation

### 1. SQL / Relational Databases
SQL stands for Structured Query Language. These databases store data in strict **Tables** with **Rows** and **Columns**. They are called "Relational" because different tables connect to each other (e.g., a User table connects to a Posts table using an ID).

*Examples*: PostgreSQL, MySQL, SQLite.
*Why use it*: When your data is highly structured and you need strict rules (like a Banking App where money must be tracked perfectly).
*Pros*: Extremely reliable, great for complex math and relationships.
*Cons*: Hard to change the structure later (if you want to add a new column, you have to update the whole table).

### 2. NoSQL / Non-Relational Databases
NoSQL databases usually store data as **JSON Documents** (just like JavaScript objects!). There are no tables, rows, or columns. Data is stored in **Collections**.

*Examples*: MongoDB, Firebase, Redis.
*Why use it*: When your data is unstructured, changes frequently, or you need to build things very quickly (like a Social Media app or a Startup MVP).
*Pros*: Extremely flexible, easy for JavaScript developers to learn, scales massively.
*Cons*: Can get messy if you aren't careful, bad for highly complex relational queries.

### 3. SQL vs NoSQL Terminology
| SQL (Relational) | NoSQL (MongoDB) |
| :--- | :--- |
| Table | Collection |
| Row | Document |
| Column | Field |
| Join | Lookup / Embedding |

## Syntax / Code Example

**How data looks in SQL (Strict Table):**
| id | name | age | role |
| :--- | :--- | :--- | :--- |
| 1 | Altamash | 25 | Admin |
| 2 | John | 30 | User |

*If you try to insert John without an age, SQL might throw an error!*

**How data looks in NoSQL/MongoDB (Flexible JSON):**
```json
[
  {
    "_id": "64a1b2c3",
    "name": "Altamash",
    "age": 25,
    "role": "Admin",
    "hobbies": ["Coding", "Reading"] // You can store arrays easily!
  },
  {
    "_id": "64a1b2c4",
    "name": "John",
    // Notice John has no age, but has a completely different field.
    // NoSQL doesn't care! It allows it.
    "favoriteColor": "Blue" 
  }
]
```

## Summary
Databases make your data permanent. SQL databases (like PostgreSQL) are strict, table-based, and perfect for apps with complex relationships. NoSQL databases (like MongoDB) are flexible, document-based (JSON), and great for rapid development and unstructured data. As a modern Node.js developer, you should eventually learn both!
