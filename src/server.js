import { MongoClient } from 'mongodb';
import { config } from './config.js';
import { createApp } from './app.js';

const client = new MongoClient(config.mongoUri, {
  serverSelectionTimeoutMS: 5000
});

async function bootstrap() {
  await client.connect();
  const db = client.db(config.dbName);
  const notesCollection = db.collection('notes');
  await notesCollection.createIndex({ updatedAt: -1 });

  const app = createApp({
    notesCollection,
    pingDb: () => db.command({ ping: 1 })
  });

  app.listen(config.port, '0.0.0.0', () => {
    console.log(`Notes API listening on port ${config.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
