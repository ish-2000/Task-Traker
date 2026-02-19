const mongoose = require("mongoose");

/**
 * Central DB connector. Keeps connection logic out of server/app layers.
 */
async function connectDB(mongoUri) {
  mongoose.set("strictQuery", true);

  await mongoose.connect(mongoUri, {
    // No deprecated options here; mongoose v8 uses sensible defaults.
  });

  console.log("✅ MongoDB connected");
}

module.exports = { connectDB };
