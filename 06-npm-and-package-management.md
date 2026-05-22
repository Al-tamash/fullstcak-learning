# 06 - NPM and Package Management

## What You Will Learn
In this lesson, you will learn what NPM is, how to use it to install open-source code, what the `package.json` file does, and why the `node_modules` folder is so massive.

## Introduction
If you want to build a feature that resizes an image, you *could* spend 5 weeks writing complicated math algorithms from scratch. Or... you could just download code that another developer has already written and shared for free online! 

This is where NPM (Node Package Manager) comes in. It is the world's largest library of free code packages. 

## Why This Concept Is Important
In modern backend development, you almost never build everything from scratch. You will constantly be installing libraries for databases, security, authentication, and more. Understanding `package.json` is critical for collaborating with other developers.

## Real-World Example
Imagine you are building a **Custom Car**.

- **Building from scratch**: You mine your own metal, smelt it, and build an engine bolt by bolt. (Too slow!)
- **Using NPM**: You go to an auto-parts store. You buy an engine built by Honda, tires built by Michelin, and a stereo built by Sony. You just connect them together. 

NPM is the auto-parts store for developers.

## Detailed Explanation

### 1. NPM (Node Package Manager)
When you install Node.js on your computer, it automatically installs a tool called `npm` into your computer's terminal. 

*Meaning*: A command-line tool and an online database of free code.
*Why it is used*: To easily download, update, and manage third-party code.
*Where it is used*: In your terminal/command prompt. (e.g., `npm install express`).

### 2. package.json
Before you can install any packages, your project needs a "manifest" or a recipe book. You create this file by running `npm init -y` in your terminal.

*Meaning*: A file that records metadata about your project.
*Why it is used*: It keeps a strict list of exactly which packages (and what versions) your project needs to run. This way, if you share your code with a friend, they know exactly what to download.
*Where it is used*: At the root (top level) of your backend folder.

### 3. node_modules Folder
When you type `npm install bcrypt` to install a security package, where does the code actually go? It goes into a folder that NPM creates automatically called `node_modules`.

*Meaning*: The folder that holds all the downloaded third-party code.
*Why it is used*: Node.js looks here automatically when you try to `import` a third-party package.
*Where it is used*: Inside your project folder. **Important: Never upload `node_modules` to GitHub! It is too heavy. Just upload `package.json`, and other developers can run `npm install` to recreate the folder.**

### 4. Dependencies vs DevDependencies
Inside `package.json`, you will see your installed packages listed.
- **Dependencies**: Code your app NEEDS to run in production (like Express or a Database driver).
- **DevDependencies**: Code you only need while *developing* on your laptop (like testing tools or auto-reloaders like `nodemon`).

## Syntax / Code Example

**Terminal Commands:**
```bash
# 1. Initialize a new Node project (creates package.json)
npm init -y

# 2. Install a normal dependency (e.g., the Express framework)
npm install express

# 3. Install a developer dependency (e.g., nodemon to auto-restart the server)
npm install nodemon --save-dev
```

**What your `package.json` file looks like after running those commands:**
```json
{
  "name": "my-backend-app",
  "version": "1.0.0",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

*Note the "scripts" section! You can run `npm run dev` in your terminal, and it will execute the command `nodemon index.js` for you.*

## Summary
NPM allows us to leverage the open-source community to build apps faster. `package.json` acts as a blueprint listing all the parts our app needs, and the heavy `node_modules` folder holds the actual downloaded code. Always remember: upload the blueprint, never upload the `node_modules`!
