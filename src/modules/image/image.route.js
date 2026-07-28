import express from 'express';
import { getSignedUrl } from './image.controller.js';


const router = express.Router();

router.get('/image-signature', getSignedUrl);

export default router;