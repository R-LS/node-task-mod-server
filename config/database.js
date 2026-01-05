import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

const dbName = "nodetask";
let taskCollection;

export async function connectToDatabase() {
  try {
    await client.connect();
    console.log("Connected to MongoDB successfully");
    const db = client.db(dbName);
    taskCollection = db.collection("tasks");
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
}

export function getTaskCollection() {
  return taskCollection;
}

export function getClient() {
    return client;
}
