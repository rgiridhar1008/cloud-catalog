import axios from "axios";

const baseURL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:4000").replace(/\/$/, "");

const api = axios.create({
  baseURL
});

export const getApps = async () => (await api.get("/getApps")).data;
export const addApp = async (payload) => (await api.post("/addApp", payload)).data;
export const updateApp = async (payload) => (await api.put("/updateApp", payload)).data;
export const deleteApp = async (appId) =>
  (await api.delete("/deleteApp", { params: { app_id: appId } })).data;
export const searchApps = async (name) => (await api.get("/search", { params: { name } })).data;
export const filterApps = async (category) =>
  (await api.get("/filter", { params: { category } })).data;
export const getRecommendations = async (appId) =>
  (await api.get("/recommend", { params: { app_id: appId } })).data;
export const getAnalytics = async () => (await api.get("/analytics")).data;
