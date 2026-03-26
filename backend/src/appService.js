import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand
} from "@aws-sdk/lib-dynamodb";
import sampleApps from "../sample-data/apps.json" with { type: "json" };
import { v4 as uuidv4 } from "uuid";
import { AWS_REGION, TABLE_NAME, USE_MOCK_DATA } from "./config.js";

const client = new DynamoDBClient({ region: AWS_REGION });
const docClient = DynamoDBDocumentClient.from(client);
let mockApps = [...sampleApps];

const normalizeDependencies = (dependencies) => {
  if (!Array.isArray(dependencies)) {
    return [];
  }

  return dependencies.map((item) => String(item).trim()).filter(Boolean);
};

export const createApp = async (payload) => {
  const item = {
    app_id: payload.app_id || uuidv4(),
    name: String(payload.name || "").trim(),
    version: String(payload.version || "").trim(),
    category: String(payload.category || "").trim(),
    usage_count: Number(payload.usage_count || 0),
    dependencies: normalizeDependencies(payload.dependencies),
    created_at: payload.created_at || new Date().toISOString()
  };

  if (!item.name || !item.version || !item.category) {
    throw new Error("name, version, and category are required");
  }

  if (USE_MOCK_DATA) {
    mockApps.push(item);
    return item;
  }

  await docClient.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: item
    })
  );

  return item;
};

export const listApps = async () => {
  if (USE_MOCK_DATA) {
    return [...mockApps].sort((a, b) => a.name.localeCompare(b.name));
  }

  const response = await docClient.send(
    new ScanCommand({
      TableName: TABLE_NAME
    })
  );

  return (response.Items || []).sort((a, b) => a.name.localeCompare(b.name));
};

export const getAppById = async (appId) => {
  if (USE_MOCK_DATA) {
    return mockApps.find((app) => app.app_id === appId) || null;
  }

  const response = await docClient.send(
    new GetCommand({
      TableName: TABLE_NAME,
      Key: { app_id: appId }
    })
  );

  return response.Item || null;
};

export const updateAppById = async (payload) => {
  if (!payload.app_id) {
    throw new Error("app_id is required");
  }

  if (USE_MOCK_DATA) {
    mockApps = mockApps.map((app) =>
      app.app_id === payload.app_id
        ? {
            ...app,
            name: String(payload.name || "").trim(),
            version: String(payload.version || "").trim(),
            category: String(payload.category || "").trim(),
            usage_count: Number(payload.usage_count || 0),
            dependencies: normalizeDependencies(payload.dependencies)
          }
        : app
    );

    return getAppById(payload.app_id);
  }

  await docClient.send(
    new UpdateCommand({
      TableName: TABLE_NAME,
      Key: { app_id: payload.app_id },
      UpdateExpression:
        "SET #name = :name, version = :version, category = :category, usage_count = :usage_count, dependencies = :dependencies",
      ExpressionAttributeNames: {
        "#name": "name"
      },
      ExpressionAttributeValues: {
        ":name": String(payload.name || "").trim(),
        ":version": String(payload.version || "").trim(),
        ":category": String(payload.category || "").trim(),
        ":usage_count": Number(payload.usage_count || 0),
        ":dependencies": normalizeDependencies(payload.dependencies)
      }
    })
  );

  return getAppById(payload.app_id);
};

export const deleteAppById = async (appId) => {
  if (!appId) {
    throw new Error("app_id is required");
  }

  if (USE_MOCK_DATA) {
    mockApps = mockApps.filter((app) => app.app_id !== appId);
    return { message: "Application deleted successfully" };
  }

  await docClient.send(
    new DeleteCommand({
      TableName: TABLE_NAME,
      Key: { app_id: appId }
    })
  );

  return { message: "Application deleted successfully" };
};

export const searchAppsByName = async (name) => {
  const apps = await listApps();
  const query = String(name || "").trim().toLowerCase();
  return apps.filter((app) => app.name.toLowerCase().includes(query));
};

export const filterAppsByCategory = async (category) => {
  const apps = await listApps();
  const selected = String(category || "").trim().toLowerCase();
  return apps.filter((app) => app.category.toLowerCase() === selected);
};

export const recommendAppsById = async (appId) => {
  const selectedApp = await getAppById(appId);

  if (!selectedApp) {
    throw new Error("Selected application not found");
  }

  const apps = await listApps();

  return apps
    .filter(
      (app) =>
        app.app_id !== selectedApp.app_id &&
        app.category.toLowerCase() === selectedApp.category.toLowerCase()
    )
    .sort((a, b) => Number(b.usage_count) - Number(a.usage_count))
    .slice(0, 3);
};

export const getAnalytics = async () => {
  const apps = await listApps();
  const categoryCounts = {};

  for (const app of apps) {
    categoryCounts[app.category] = (categoryCounts[app.category] || 0) + 1;
  }

  return {
    totalApps: apps.length,
    mostUsedApps: [...apps]
      .sort((a, b) => Number(b.usage_count) - Number(a.usage_count))
      .slice(0, 5)
      .map((app) => ({
        name: app.name,
        usage_count: Number(app.usage_count)
      })),
    categoryDistribution: Object.entries(categoryCounts).map(([category, count]) => ({
      category,
      count
    }))
  };
};
