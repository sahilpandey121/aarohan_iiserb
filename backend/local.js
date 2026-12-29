// Standalone development database. Never connects to the configured production database.
const { MongoMemoryServer } = require('mongodb-memory-server-core');
const { mkdirSync } = require('node:fs');
const { join } = require('node:path');
const { randomBytes } = require('node:crypto');

async function start() {
  const dbPath = process.env.NODE_ENV === 'test' ? undefined : join(__dirname, '.local-db');
  if (dbPath) mkdirSync(dbPath, { recursive: true });
  const db = await MongoMemoryServer.create({
    instance: { dbPath, storageEngine: 'wiredTiger', ip: '127.0.0.1' },
  });
  process.env.MONGO_URI = db.getUri('aarohan_local');
  process.env.JWT_SECRET = randomBytes(32).toString('hex');
  process.env.HOST = '127.0.0.1';
  require('./index');
}
start().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

