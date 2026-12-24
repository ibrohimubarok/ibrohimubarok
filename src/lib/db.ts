import { MongoClient, type Db } from "mongodb";
import { MONGODB_URI } from "astro:env/server";

export async function withDb<T>(fn: (db: Db) => Promise<T>): Promise<T> {
  const client = new MongoClient(MONGODB_URI);
  try {
    return await fn(client.db("website"));
  } finally {
    await client.close();
  }
}
