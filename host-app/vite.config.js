import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const remoteUrl = env.VITE_REMOTE_APP_URL || 'http://localhost:5001';

  return {
    plugins: [
      react(),
      federation({
        name: 'host_app',
        remotes: {
          remoteApp: `${remoteUrl}/assets/remoteEntry.js`,
        },
        shared: ['react', 'react-dom'],
      }),
    ],
    build: {
      target: 'esnext',
    },
  };
});
