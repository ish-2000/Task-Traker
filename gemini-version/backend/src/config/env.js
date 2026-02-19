const dotenv = require("dotenv");
dotenv.config();

const required = ["PORT", "MONGO_URI"];

for (const key of required) {
  if (!process.env[key]) {
    // Fail fast: production best practice
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const env = {
  PORT: Number(process.env.PORT) || 5000,
  MONGO_URI: process.env.MONGO_URI,
};

module.exports = { env };
