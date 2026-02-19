const mongoose = require("mongoose");
const { AppError } = require("./errors");

function validateObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid task id", 400);
  }
}

module.exports = { validateObjectId };
