const http = require("http");
const app = require("./src/app");
const { env } = require("./src/config/env");
const { connectDB } = require("./src/config/db");

(async () => {
  try {
    await connectDB(env.MONGO_URI);

    const server = http.createServer(app);
    server.listen(env.PORT, () => {
      console.log(`✅ Server running on http://localhost:${env.PORT}`);
    });

    // Graceful shutdown for production readiness
    const shutdown = (signal) => {
      console.log(`\n${signal} received. Shutting down...`);
      server.close(() => process.exit(0));
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
})();
