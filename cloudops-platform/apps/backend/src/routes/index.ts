import { Router } from 'express';
import { getHealth } from '../controllers/health.js';

export const api = Router();
api.get('/health', getHealth);
