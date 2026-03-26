import "dotenv/config";
import { readFile } from "fs/promises";
import { createApp } from "./appService.js";
import { USE_MOCK_DATA } from "./config.js";

const seed = async () => {
  if (USE_MOCK_DATA) {
    throw new Error("Set USE_MOCK_DATA=false before seeding DynamoDB");
  }

  const raw = await readFile(new URL("../sample-data/apps.json", import.meta.url), "utf-8");
  const apps = JSON.parse(raw);

  for (const app of apps) {
    await createApp(app);
  }

  console.log(`Seeded ${apps.length} applications successfully`);
};

seed().catch((error) => {
  console.error("Failed to seed sample data:", error.message);
  process.exit(1);
});
