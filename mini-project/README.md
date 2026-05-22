# Mini Notes API 📝

A simple, fast, and fully functional REST API built to understand the core concepts of Backend Development. This project demonstrates how to connect Node.js, Express.js, and MongoDB using Mongoose.

## 🚀 Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Atlas/Local)
- **ODM (Object Data Modeling):** Mongoose
- **Environment Management:** dotenv

---

## 🧠 Developer Approach: How This Project Was Built

As a backend developer, before writing a single line of code, I break the project down into logical layers. Here is the step-by-step approach taken to architect this Mini Notes API:

### Step 1: Environment & Dependency Setup (`package.json` & `.env`)
**Approach:** A backend should never have hardcoded secrets (like database passwords or port numbers).
- **Action:** I initialized the project using `npm init -y` and installed the necessary packages (`express`, `mongoose`, `dotenv`).
- **Security:** I created a `.env` file to securely store the `PORT` and `MONGO_URI`. This ensures that if the code is uploaded to GitHub, the database password remains completely hidden.

### Step 2: The Database Connection (`db.js`)
**Approach:** The database connection logic should be isolated from the main server logic.
- **Action:** I created a dedicated `db.js` file. Using Mongoose, I wrote an asynchronous function to connect to MongoDB using the URI from the `.env` file.
- **Error Handling:** If the database fails to connect, the `try/catch` block catches the error and deliberately stops the server (`process.exit(1)`). It is dangerous to run a backend server if its database is offline.

### Step 3: Data Modeling & Validation (`models/Note.js`)
**Approach:** Never trust data coming from the client (Frontend/Postman). We must validate it before saving it.
- **Action:** I created a Mongoose Schema to act as a strict blueprint. 
- **Validation:** I enforced that every Note *must* have a `title` and `content` (both Strings). I also enabled `timestamps: true` so MongoDB automatically tracks exactly when a note was created or updated without me having to write extra code.

### Step 4: Server Initialization & Middleware (`server.js`)
**Approach:** The server acts as the central hub. It needs to know how to read incoming data.
- **Action:** I initialized the Express application and connected the database.
- **Middleware:** I added `app.use(express.json())`. This is a critical step! Without this middleware, the server cannot read the JSON data sent from Postman.

### Step 5: Building the RESTful API Routes (CRUD)
**Approach:** APIs should follow standard REST principles using proper HTTP verbs and Status Codes.
- **Create (POST):** Receives the title and content. Passes it to the Mongoose Model to save. Returns `201 Created`.
- **Read (GET):** Uses `Note.find()` to fetch all records from MongoDB. Returns `200 OK`.
- **Update (PUT):** Uses `findByIdAndUpdate()`. I specifically used the `{ new: true }` option so Mongoose returns the newly updated document instead of the old one.
- **Delete (DELETE):** Uses `findByIdAndDelete()`. Returns a success message.

**Error Handling:** Every single route is wrapped in a `try/catch` block. If the database crashes or the user sends bad data, the server catches it and returns a `400` or `500` JSON error instead of crashing the entire application.

---

## 🛠️ How to Run Locally

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Setup Environment Variables:**
   Open the `.env` file and replace the placeholder `MONGO_URI` with your actual MongoDB connection string.

3. **Start the Server:**
   ```bash
   npm run dev
   ```
   *(The server will use `nodemon` to automatically restart whenever you save changes to a file).*

4. **Test the API endpoints:**
   Use Postman to test the endpoints at `http://localhost:5000/api/notes`.
