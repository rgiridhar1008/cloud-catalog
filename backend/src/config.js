import "dotenv/config";

export const TABLE_NAME = process.env.APPLICATIONS_TABLE || "Applications";
export const AWS_REGION = process.env.AWS_REGION || "ap-south-1";
export const USE_MOCK_DATA = process.env.USE_MOCK_DATA === "true";
export const PORT = Number(process.env.PORT || 4000);
export const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";
