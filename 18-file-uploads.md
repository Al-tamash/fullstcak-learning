# 18 - File Uploads

## What You Will Learn
In this lesson, you will learn how to handle File Uploads (like images or PDFs) in Express using a middleware called Multer, and the difference between storing files locally versus in the cloud.

## Introduction
So far, our backend only understands text data (JSON). If a user tries to upload a Profile Picture, JSON cannot handle it. An image is a massive block of binary data. 

To send files from the Frontend to the Backend, the HTTP request must change its format to `multipart/form-data`. Because Express doesn't understand this format by default, we have to install a special middleware to translate it.

## Why This Concept Is Important
Every modern app has profile pictures, document uploads, or video sharing. Knowing how to safely accept, validate, and store files is a core backend skill.

## Real-World Example
Imagine the **Post Office**.

- **JSON Data**: Sending a Postcard. The mailman can easily read the text on the back, sort it quickly, and deliver it.
- **File Upload**: Mailing a Heavy Package. The post office cannot treat it like a postcard. It needs a special label (`multipart/form-data`), and it goes to a special processing facility (Multer) to be weighed, checked for dangerous items, and stored properly.

## Detailed Explanation

### 1. `multipart/form-data`
When you submit a normal HTML form, the browser sends text. But if your form has an `<input type="file">`, you must tell the browser to chop the file into "multiple parts" so it can be sent over the internet.

*Meaning*: The specific HTTP encoding type required for file uploads.

### 2. Multer Middleware
Multer is the industry-standard NPM package for handling `multipart/form-data` in Express.

*Meaning*: A middleware that intercepts incoming files, reads them, and saves them to a folder on your server.
*Why it is used*: Express literally cannot read files without it.

### 3. Local vs Cloud Storage
Once Multer grabs the file, where do you put it?
- **Local Storage**: Saving the image directly inside your project folder (e.g., `/public/images`). *Problem: When you deploy your server to a cloud host (like Render or Vercel), they often wipe your hard drive every time the server restarts. Your users' images will disappear!*
- **Cloud Storage (S3 / Cloudinary)**: The professional way. Your backend receives the file, and immediately forwards it to an Amazon AWS S3 bucket or Cloudinary. The cloud saves the image safely forever and gives you a permanent URL string back. You save that URL string in MongoDB.

## Syntax / Code Example

Here is how you accept a single image upload and save it locally using Multer:

Install it: `npm install multer`

```js
import express from 'express';
import multer from 'multer';
import path from 'path';

const app = express();

// --- 1. CONFIGURE MULTER ---
// Tell Multer where to save the files and what to name them
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/') // Save to a folder called 'uploads'
    },
    filename: function (req, file, cb) {
        // Add a timestamp to the name so files don't overwrite each other
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, uniqueSuffix + path.extname(file.originalname))
    }
})

const upload = multer({ storage: storage });


// --- 2. THE UPLOAD ROUTE ---
// We inject the Multer middleware directly into the route!
// 'profilePic' is the exact name of the field coming from the frontend form
app.post('/api/upload', upload.single('profilePic'), (req, res) => {
    
    // Because Multer ran, we now have access to 'req.file'!
    if (!req.file) {
        return res.status(400).send("No file uploaded.");
    }
    
    console.log("File saved at:", req.file.path);
    
    // In a real app, you would save 'req.file.path' to MongoDB here!
    res.status(200).json({ 
        message: "File uploaded successfully!",
        fileUrl: `/${req.file.path}`
    });
});

app.listen(3000, () => console.log("Server ready for uploads!"));
```

## Summary
Sending files over the internet requires changing the HTTP format to `multipart/form-data`. Because Express cannot read this by default, we use the **Multer** middleware. Multer catches the file, saves it, and attaches info about the file to `req.file`. While local storage is easy for learning, professional backends forward files to Cloud Services (like AWS S3) and only save the URL string in the database.
