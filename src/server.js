import { MongoClient } from "mongodb";
import { createApp } from "./app.js";

const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27018";
const database = process.env.MONGODB_DB ?? "adoptions";
const port = Number(process.env.PORT ?? 3090);
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
let server;

try {
  await client.connect();
  const collection = client.db(database).collection("adoptions");
  server = createApp(collection).listen(port, "127.0.0.1");
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  console.log(
    "Adoptions API listening on http://127.0.0.1:" + server.address().port,
  );
} catch (err) {
  console.error("Unable to start the API:", err.message);
  await client.close();
  process.exitCode = 1;
}

if (server && server.listening) {
  const stop = async () => {
    await new Promise((resolve) => server.close(resolve));
    await client.close();
  };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}
