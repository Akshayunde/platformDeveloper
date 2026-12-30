import { config } from 'dotenv';
import { fileURLToPath } from 'node:url';

const result = config({
  path: fileURLToPath(new URL('../../../../.env', import.meta.url)),
  quiet: true,
});
if (result.error && (result.error as NodeJS.ErrnoException).code !== 'ENOENT')
  throw result.error;
const value = process.env.PORT ?? '5000';
if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 65535)
  throw new Error('PORT must be an integer from 1 to 65535');
export const port = Number(value);
