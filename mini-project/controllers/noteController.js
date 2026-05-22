import Note from '../models/Note.js';

// @desc    Create a new note
// @route   POST /api/notes
export const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        // We inject the logged-in user's ID (req.user.id) into the note when saving!
        const newNote = await Note.create({ 
            title, 
            content,
            user: req.user.id 
        });
        res.status(201).json(newNote);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all notes
// @route   GET /api/notes
export const getNotes = async (req, res) => {
    try {
        // Only fetch notes where the 'user' field matches the logged-in user's ID
        const notes = await Note.find({ user: req.user.id });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
export const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        
        // 1. Find the specific note
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ message: "Note not found" });

        // 2. Check if the logged-in user is the actual owner of this note
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ message: "User not authorized to update this note" });
        }

        // 3. Update the note since ownership is verified
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id, 
            { title, content }, 
            { new: true }
        );

        res.status(200).json(updatedNote);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
export const deleteNote = async (req, res) => {
    try {
        // 1. Find the specific note
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ message: "Note not found" });

        // 2. Check if the logged-in user is the actual owner of this note
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ message: "User not authorized to delete this note" });
        }

        // 3. Delete the note
        await note.deleteOne();

        res.status(200).json({ message: "Note deleted successfully!" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
