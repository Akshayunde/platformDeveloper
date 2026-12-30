import express from 'express';
import { api } from './routes/index.js';

export const app = express();
app.disable('x-powered-by');
app.use('/api/v1', api);
app.use((_request, response) => {
  response.status(404).json({ error: 'Not found' });
});
