# 05 - Node.js Modules

## What You Will Learn
In this lesson, you will learn what a module is, the difference between CommonJS and ES Modules, and how to use Node's built-in core modules like `fs`, `path`, and `http`.

## Introduction
If you put your entire backend application into one single `index.js` file, it would eventually grow to 10,000 lines of code. It would be impossible to read, debug, or maintain.

To fix this, we split our code into multiple smaller files. In Node.js, every file is considered a **Module**. You can export logic from one file and import it into another.

## Why This Concept Is Important
Organizing code cleanly is what separates junior developers from senior architects. Understanding how to link files together safely ensures your backend scales properly as your project grows.

## Real-World Example
Imagine a **Mechanic's Garage**.

If you tried to hold every single tool in your hands at all times, you wouldn't be able to work. Instead, you have different **Toolboxes** (Modules). 
- One toolbox is for changing oil (`oilModule.js`).
- One toolbox is for changing tires (`tireModule.js`).
When you need to fix a tire, you just `import` the tire toolbox for that specific job.

## Detailed Explanation

### 1. CommonJS (`require`)
When Node.js was first created in 2009, JavaScript didn't have an official way to import files. So, Node created its own system called **CommonJS**. 

*Meaning*: The traditional way of importing files in Node.js.
*Why it is used*: To share code between files.
*Where it is used*: In older Node.js projects. It uses the words `require` and `module.exports`.

### 2. ES Modules (`import`)
Years later, modern JavaScript (ES6) introduced a global standard for importing files called ES Modules (ESM). This is exactly how you import files in React and Next.js! 

*Meaning*: The modern, standard way of importing files in JavaScript.
*Why it is used*: It is standard across both Frontend (React) and Backend. 
*Where it is used*: In modern Node.js projects (including this course!). It uses the words `import` and `export`.

*Note: To use modern ES Modules in Node.js, you must add `"type": "module"` inside your `package.json` file.*

### 3. Core Modules
Node.js comes with pre-built toolboxes installed by default. You don't have to download them.
- **`fs` (File System)**: Used to read, write, and delete files on the computer.
- **`path`**: Used to safely join folder paths together (because Windows uses `\` and Mac uses `/`).
- **`http`**: Used to create a raw web server. (Though we will use Express.js for this later).

## Syntax / Code Example

Here is how you split code into two files using modern **ES Modules**:

**File 1: `mathUtils.js`**
```js
// We create some functions
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;

// We EXPORT the functions so other files can use them
export { add, subtract };
```

**File 2: `index.js`**
```js
// We IMPORT the functions from the other file
import { add, subtract } from './mathUtils.js';

// We import a CORE module from Node.js (no path needed)
import fs from 'fs'; 

// Now we can use the imported functions!
const result = add(10, 5);
console.log("The result is: " + result);

// Using the core fs module to write a file
fs.writeFileSync('result.txt', `The result was ${result}`);
```

## Summary
Modules are just separate JavaScript files. They allow us to organize our code by keeping related logic grouped together. We use `export` to share code, and `import` to bring it into the file where we need it. Node.js also provides core modules out-of-the-box for interacting with the computer.
