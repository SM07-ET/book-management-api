import app from './app.js';
import { config } from './config.js';
import { loadBooks } from './books.js';

async function startServer() {
  try {
    await loadBooks();
    console.log('✅ Books loaded into memory successfully.');

    app.listen(config.port, () => {
      console.log(`🚀 Server is running on http://localhost:${config.port}`);
      console.log(`Test the health check at http://localhost:${config.port}/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start the server:', error.message);
    process.exit(1);
  }
}

startServer();