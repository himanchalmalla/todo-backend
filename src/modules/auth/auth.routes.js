// Routes For User Authentication

// Imports
import express from 'express';
import { validate } from '../../common/middleware/validate.middleware.js';
import { registerUserValidation } from './auth.validation.js';
import { checkConnection, createUser, login, me } from './auth.controller.js';
import authMiddleware from '../../common/middleware/auth.middleware.js';

const router = express.Router();

/**Public Routes */
router.get('/', checkConnection);

router.post(
    '/register',
    validate(registerUserValidation),
    createUser);

router.post('/login', login);

/**Private Routes */
router.use(authMiddleware);
router.get('/me', me);

export default router;