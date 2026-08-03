import app from './app';
import { env } from './config/env';

const PORT = env.PORT || 5000;
const HOST = '0.0.0.0';

const server = app.listen(PORT, HOST, () => {
  console.log(`==================================================`);
  console.log(` AI Code Grading & Doubt Portal API Server`);
  console.log(` Environment: ${env.NODE_ENV}`);
  console.log(` Listening on: http://${HOST}:${PORT}`);
  console.log(` Code Sandbox: ${env.CODE_EXECUTION_PROVIDER}`);
  console.log(` AI Provider: ${env.AI_PROVIDER}`);
  console.log(`==================================================`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});
