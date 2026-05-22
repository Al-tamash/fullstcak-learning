import mongoose from 'mongoose';

// 1. Create the Schema (Blueprint)
const noteSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User' // This tells Mongoose that this ID belongs to the User collection!
    },
    title: {
        type: String,
        required: [true, 'Please add a title to your note']
    },
    content: {
        type: String,
        required: [true, 'Please add some content to your note']
    }
}, {
    // This tells Mongoose to automatically add 'createdAt' and 'updatedAt' dates
    timestamps: true 
});

// 2. Create and Export the Model
// 'Note' is the name of the model. Mongoose will create a collection called 'notes' automatically!
const Note = mongoose.model('Note', noteSchema);
export default Note;
