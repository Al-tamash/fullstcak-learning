import mongoose from 'mongoose';

// 1. Create the Schema (Blueprint)
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true // No two users can have the same email!
    },
    password: {
        type: String,
        required: [true, 'Please add a password']
    }
}, {
    timestamps: true 
});

// 2. Create and Export the Model
const User = mongoose.model('User', userSchema);
export default User;
