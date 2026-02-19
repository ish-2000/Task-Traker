const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please add a task title"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
    },
    description: String,
    priority: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "MEDIUM",
    },
    status: {
      type: String,
      enum: ["TODO", "IN_PROGRESS", "DONE"],
      default: "TODO",
    },
    dueDate: {
      type: Date,
      validate: {
        validator: (v) => !v || !isNaN(Date.parse(v)),
        message: "Please provide a valid date",
      },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Task", TaskSchema);
