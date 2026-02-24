const Task = require("../models/Task");
const ApiResponse = require("../utils/ApiResponse");

// @desc    Create new task
// @route   POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(new ApiResponse(true, "Task created", task));
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tasks (with filters)
// @route   GET /api/tasks
exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    let query = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (search) query.title = { $regex: search, $options: "i" };

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.status(200).json(new ApiResponse(true, "Tasks retrieved", tasks));
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
exports.getTaskById = async (req, res, next) => {
  try {
    const task = Task.findById(req.params.id).lean(); // ✅ plain JSON
    if (!task) {
      return res.status(404).json(new ApiResponse(false, "Task not found"));
    }
    return res.status(200).json(new ApiResponse(true, "Task found", task));
  } catch (error) {
    return next(error);
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }
    res.status(200).json(new ApiResponse(true, "Task updated", task));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }
    res.status(200).json(new ApiResponse(true, "Task deleted successfully"));
  } catch (error) {
    next(error);
  }
};
