import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const envDir = fileURLToPath(new URL('../../', import.meta.url));
function port(value: string) {
  if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 65535)
    throw new Error('Ports must be integers from 1 to 65535');
  return Number(value);
}
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, '');
  const backend = port(env.PORT ?? '5000');
  const frontend = port(env.FRONTEND_PORT ?? '5173');
  if (backend === frontend)
    throw new Error('Use distinct backend and frontend ports');
  return {
    envDir,
    plugins: [react()],
    server: {
      port: frontend,
      strictPort: true,
      proxy: { '/api': `http://127.0.0.1:${backend}` },
    },
  };
});
