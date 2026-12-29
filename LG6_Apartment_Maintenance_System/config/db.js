
const { MongoClient } = require("mongodb");

let client;
let db;

async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing. Check your .env file.");
  }

  if (db) return db;

  client = new MongoClient(uri);

  await client.connect();

  db = client.db();

  console.log("MongoDB connected successfully");

  return db;
}

function getDB() {
  if (!db) {
    throw new Error("Database is not connected.");
  }

  return db;
}

module.exports = {
  connectDB,
  getDB
};
