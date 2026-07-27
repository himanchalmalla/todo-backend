import express from 'express';

const router = express.Router();

import { updateUserProfile } from './user.controller.js';


router.put('/update-profile', updateUserProfile);

export default router;