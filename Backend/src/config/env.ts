import dotenv from "dotenv";

dotenv.config();

const envVarables = ["PORT", "NODE_ENV"];

for (const variable of envVarables) {
  if (!process.env[variable]) {
    throw new Error(`Missing environment variable: ${variable}`);
  }
}

const port = Number(process.env.PORT);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid port number...");
}

export const env = {
  PORT: port,
  NODE_ENV: process.env.NODE_ENV as "development" | "production" | "test",
};
