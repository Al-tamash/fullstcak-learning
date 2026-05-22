# 14 - SQL Basics

## What You Will Learn
In this lesson, you will learn the fundamentals of Relational Databases and SQL (Structured Query Language). You will learn how to write basic queries to SELECT, INSERT, UPDATE, and DELETE data.

## Introduction
While MongoDB (NoSQL) is great for fast, flexible development, the majority of large enterprise companies (Banks, Hospitals, Airlines) still use **SQL** databases like PostgreSQL or MySQL. 

Why? Because SQL databases are incredibly strict. Data is stored in rigid Tables, and relationships between those tables are strictly enforced. To talk to these databases, we must speak a specific language: SQL.

## Why This Concept Is Important
Even as a Node.js developer who loves MongoDB, you will inevitably encounter a SQL database in your career. Knowing basic SQL queries is a mandatory requirement for almost all Senior Backend roles.

## Real-World Example
Imagine an **Excel Spreadsheet System**.

- **Database**: The entire Excel file (`Company_Data.xlsx`).
- **Table**: A specific sheet at the bottom (e.g., `Employees`, `Departments`).
- **Rows/Records**: A horizontal line representing one single person (Altamash, IT Dept, $5000).
- **Columns**: Vertical lines representing the strict data fields (Name, Department, Salary).
- **SQL**: The language you use to yell at the spreadsheet to give you the data you want.

## Detailed Explanation

### 1. The Syntax of SQL
SQL reads almost like plain English. It is not case-sensitive, but developers traditionally capitalize the **KEYWORDS** to make them easy to read.

### 2. CRUD Operations in SQL

#### Create (INSERT)
To add a new row to a table, we use `INSERT INTO`.

```sql
-- Insert a new user into the 'users' table
INSERT INTO users (name, email, age) 
VALUES ('Altamash', 'altamash@example.com', 25);
```

#### Read (SELECT)
To fetch data, we use `SELECT`. This is the most common SQL command.
The `*` symbol means "everything" or "all columns".

```sql
-- Fetch ALL columns for ALL users
SELECT * FROM users;

-- Fetch ONLY the name and email columns
SELECT name, email FROM users;

-- Fetch only users who are older than 18 (Using WHERE)
SELECT * FROM users WHERE age > 18;
```

#### Update (UPDATE)
To modify existing data, we use `UPDATE`. 
*(Warning: If you forget the `WHERE` clause, you will update EVERY row in the entire table!)*

```sql
-- Change Altamash's age to 26
UPDATE users 
SET age = 26 
WHERE name = 'Altamash';
```

#### Delete (DELETE)
To remove a row entirely, use `DELETE`.
*(Warning: Again, if you forget `WHERE`, you will delete the whole table!)*

```sql
-- Delete the user named John
DELETE FROM users 
WHERE name = 'John';
```

### 3. Primary and Foreign Keys
This is how tables connect to each other.
- **Primary Key (PK)**: A unique ID for a row in its *own* table (e.g., User ID 1).
- **Foreign Key (FK)**: A column in *another* table that points back to the Primary Key (e.g., a Post table has a column `author_id` that equals 1).

### 4. JOINs
Because data is split across multiple tables, we use `JOIN` to bring it back together.

```sql
-- Fetch the User's name AND the Title of the Post they wrote
SELECT users.name, posts.title
FROM users
JOIN posts ON users.id = posts.author_id;
```

## Summary
SQL is a powerful language used to interact with Relational Databases. It uses plain-English commands like `SELECT`, `INSERT`, `UPDATE`, and `DELETE` to manage strictly formatted Tables. Using Primary Keys and `JOIN`s, SQL can connect complex data relationships efficiently.
