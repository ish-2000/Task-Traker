const mongoose = require("mongoose");

const PRIORITIES = ["LOW", "MEDIUM", "HIGH"];
const STATUSES = ["TODO", "IN_PROGRESS", "DONE"];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    priority: {
      type: String,
      enum: {
        values: PRIORITIES,
        message: "Priority must be LOW, MEDIUM, or HIGH",
      },
      default: "MEDIUM",
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: "Status must be TODO, IN_PROGRESS, or DONE",
      },
      default: "TODO",
    },
    dueDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

taskSchema.index({ title: "text", description: "text" });

const Task = mongoose.model("Task", taskSchema);

module.exports = { Task, PRIORITIES, STATUSES };
