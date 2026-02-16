import express from 'express';
import { sendCredentials } from '../controllers/credentialController.js'; 
const router = express.Router();

router.post('/send-credentials', sendCredentials);

export default router;
