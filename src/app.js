import express from "express";
import { fileURLToPath } from "node:url";

function parseId(value) {
  const id = Number(value);
  return /^[1-9]\d*$/.test(value) && Number.isSafeInteger(id) ? id : null;
}

export function createApp(collection) {
  const app = express();
  app.get("/api/adoptions", async (_req, res) => {
    const rows = await collection
      .find({}, { projection: { _id: 0 } })
      .sort({ AdoptionDate: 1, AdoptionID: 1 })
      .toArray();
    res.json(rows);
  });
  app.get("/api/adoptions/:id", async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null)
      return res.status(400).json({ error: "Invalid adoption ID" });
    const row = await collection.findOne(
      { AdoptionID: id },
      { projection: { _id: 0 } },
    );
    if (!row) return res.status(404).json({ error: "Adoption not found" });
    res.json(row);
  });
  app.get("/api/adoptions/university/:id", async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null)
      return res.status(400).json({ error: "Invalid university ID" });
    const rows = await collection
      .find({ UniversityID: id }, { projection: { _id: 0 } })
      .sort({ AdoptionDate: 1, AdoptionID: 1 })
      .toArray();
    res.json(rows);
  });
  app.use("/api", (_req, res) =>
    res.status(404).json({ error: "Route not found" }),
  );
  app.use(express.static(fileURLToPath(new URL("../dist/", import.meta.url))));
  app.use((err, _req, res, next) => {
    if (res.headersSent) return next(err);
    console.error("API error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  });
  return app;
}
