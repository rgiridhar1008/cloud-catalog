import cors from "cors";
import express from "express";
import {
  createApp,
  deleteAppById,
  filterAppsByCategory,
  getAnalytics,
  listApps,
  recommendAppsById,
  searchAppsByName,
  updateAppById
} from "./appService.js";
import { CORS_ORIGIN, PORT } from "./config.js";

const app = express();

app.use(
  cors({
    origin: CORS_ORIGIN === "*" ? true : CORS_ORIGIN.split(",").map((item) => item.trim())
  })
);
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.post("/addApp", async (req, res) => {
  try {
    res.status(201).json(await createApp(req.body));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/getApps", async (_, res) => {
  try {
    res.json(await listApps());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/updateApp", async (req, res) => {
  try {
    res.json(await updateAppById(req.body));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/deleteApp", async (req, res) => {
  try {
    res.json(await deleteAppById(req.query.app_id));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/search", async (req, res) => {
  try {
    res.json(await searchAppsByName(req.query.name));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/filter", async (req, res) => {
  try {
    res.json(await filterAppsByCategory(req.query.category));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/recommend", async (req, res) => {
  try {
    res.json(await recommendAppsById(req.query.app_id));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/analytics", async (_, res) => {
  try {
    res.json(await getAnalytics());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
