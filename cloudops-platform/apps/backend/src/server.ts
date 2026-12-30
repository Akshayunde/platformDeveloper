import { app } from './app.js';
import { port } from './config/env.js';

app.listen(port, '127.0.0.1', (error) => {
  if (error) {
    console.error('Unable to start API:', error.message);
    process.exitCode = 1;
    return;
  }
  console.log(`CloudOps API listening at http://localhost:${port}`);
});
