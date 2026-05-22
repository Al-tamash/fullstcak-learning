import express from 'express';
import { createNote, getNotes, updateNote, deleteNote } from '../controllers/noteController.js';
// Import the protective Bouncer!
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// We place the 'protect' middleware right in the middle!
// Now, before createNote ever runs, the protect function checks for a valid JWT.
router.post('/', protect, createNote);
router.get('/', protect, getNotes);
router.put('/:id', protect, updateNote);
router.delete('/:id', protect, deleteNote);

export default router;
