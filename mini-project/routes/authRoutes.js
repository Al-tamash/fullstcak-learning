import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';

const router = express.Router();

// Route for creating a new account
router.post('/register', registerUser);

// Route for logging in
router.post('/login', loginUser);

export default router;
