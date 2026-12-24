import { MongoClient } from "mongodb";
import { MONGODB_URI } from "astro:env/server";

const client = new MongoClient(MONGODB_URI);
export const db = client.db("website");
