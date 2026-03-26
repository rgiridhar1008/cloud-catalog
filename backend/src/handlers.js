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

const response = (statusCode, data) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Methods": "*"
  },
  body: JSON.stringify(data)
});

const parseBody = (event) => {
  if (!event.body) {
    return {};
  }

  return typeof event.body === "string" ? JSON.parse(event.body) : event.body;
};

const getQueryParam = (event, key) => event?.queryStringParameters?.[key] || "";

export const addApp = async (event) => {
  try {
    return response(201, await createApp(parseBody(event)));
  } catch (error) {
    return response(400, { error: error.message });
  }
};

export const getApps = async () => {
  try {
    return response(200, await listApps());
  } catch (error) {
    return response(500, { error: error.message });
  }
};

export const updateApp = async (event) => {
  try {
    return response(200, await updateAppById(parseBody(event)));
  } catch (error) {
    return response(400, { error: error.message });
  }
};

export const deleteApp = async (event) => {
  try {
    return response(200, await deleteAppById(getQueryParam(event, "app_id")));
  } catch (error) {
    return response(400, { error: error.message });
  }
};

export const searchApps = async (event) => {
  try {
    return response(200, await searchAppsByName(getQueryParam(event, "name")));
  } catch (error) {
    return response(500, { error: error.message });
  }
};

export const filterApps = async (event) => {
  try {
    return response(200, await filterAppsByCategory(getQueryParam(event, "category")));
  } catch (error) {
    return response(500, { error: error.message });
  }
};

export const recommendApps = async (event) => {
  try {
    return response(200, await recommendAppsById(getQueryParam(event, "app_id")));
  } catch (error) {
    return response(400, { error: error.message });
  }
};

export const analytics = async () => {
  try {
    return response(200, await getAnalytics());
  } catch (error) {
    return response(500, { error: error.message });
  }
};
