import express from 'express';
import { registerAdapter } from '../controller/adapter.controller.js';

const router = express.Router();

router.post('/register', registerAdapter);

export default router;

