import express from "express";
import { EvidenceStore } from "../evidence/store.js";
const app = express();
const store = new EvidenceStore(process.env.DB || "./evidence/sentinel-evidence.sqlite");

app.get("/api/findings", (req, res) => {
  res.json(store.allFindings());
});

app.listen(3000, () => console.log("API listening on :3000"));
