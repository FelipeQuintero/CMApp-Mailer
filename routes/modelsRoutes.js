import express from 'express';
import { sendModels } from '../controllers/modelsController.js';

const router = express.Router();

router.post('/send-app-emails', sendModels);

export default router;