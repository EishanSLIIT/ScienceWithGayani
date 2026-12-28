import "server-only";
import { MongoClient } from "mongodb";
import { counterWrite, type Counter, type Submission } from "./submission";

// Reuse the pool for the lifetime of a warm Node.js process.
// A failed first connection must not prevent the next request from retrying.
let pending: Promise<MongoClient> | undefined;
function clientFor(uri: string) {
  if (!pending) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 4500,
      connectTimeoutMS: 4500,
      socketTimeoutMS: 6500,
      waitQueueTimeoutMS: 3000,
    });
    pending = client.connect().catch(async (error) => {
      pending = undefined;
      await client.close().catch(() => {});
      throw error;
    });
  }
  return pending;
}
export async function addAttempt(uri: string, body: Submission) {
  const dbName = process.env.MONGODB_DB?.trim() || "science_with_gayani";
  const client = await clientFor(uri);
  const { filter, update } = counterWrite(body);
  await client
    .db(dbName)
    .collection<Counter>("quiz_totals")
    .updateOne(filter, update, { upsert: true });
}
