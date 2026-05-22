# Database Relationships Explained 🤝

When you use NoSQL databases like MongoDB, "Collections" (like Users and Notes) don't naturally talk to each other. They exist in separate universes. 

To build a professional app, we must create a **Relationship** between them. 

## 1. The Reference (Schema)
In `models/Note.js`, we added a new field:
```javascript
user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
}
```
This is the NoSQL equivalent of a "Foreign Key". We are telling Mongoose: *"Hey, every Note must carry the ID stamp of the User who created it."*

## 2. Reading Data (`Note.find`)
Before, `Note.find()` returned *every* note in the entire database. Imagine if Instagram loaded every photo ever uploaded by every user on your home screen!
Now, we use `Note.find({ user: req.user.id })`. 
Because the `protect` middleware already verified who the user is from their JWT Token, it secretly attached their ID to `req.user.id`. We just use that ID to filter the database.

## 3. The Security Check (Authorization vs Authentication)
- **Authentication** is proving WHO you are (Logging in).
- **Authorization** is proving WHAT you are allowed to touch.

Even if you are logged in (Authenticated), you are not allowed to update or delete my note (Not Authorized).
In `updateNote` and `deleteNote`, we added this check:
```javascript
if (note.user.toString() !== req.user.id) {
    return res.status(401).json({ message: "User not authorized" });
}
```
If Hacker Dave (ID `123`) tries to delete a note owned by Altamash (ID `456`), the server compares the IDs. `123 !== 456`. The server immediately kicks the hacker out!

### Test it in Postman!
1. Login to get your Token.
2. Send a `POST` request to create a new Note.
3. Send a `GET` request. You will only see the Notes you just created! (The old notes from earlier today might disappear because they don't have your User ID attached to them).
