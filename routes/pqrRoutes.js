import express from 'express';
import { sendPQR } from '../controllers/pqrController.js'; 

const router = express.Router();

router.post('/send-pqrs', sendPQR);

export default router;