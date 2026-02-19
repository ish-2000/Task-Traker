const { Task, PRIORITIES, STATUSES } = require("../models/task.model");
const { apiResponse } = require("../utils/apiResponse");
const { AppError } = require("../utils/errors");
const { validateObjectId } = require("../utils/validateObjectId");

/**
 * Input validation for controllers (no deprecated libs; keeps logic explicit).
 */
function validateTaskPayload(payload, { partial = false } = {}) {
  const errors = [];

  const has = (k) => Object.prototype.hasOwnProperty.call(payload, k);

  if (!partial || has("title")) {
    if (!payload.title || typeof payload.title !== "string") {
      errors.push({ field: "title", message: "Title is required" });
    } else if (payload.title.trim().length < 3) {
      errors.push({
        field: "title",
        message: "Title must be at least 3 characters",
      });
    }
  }

  if (has("priority")) {
    if (!PRIORITIES.includes(payload.priority)) {
      errors.push({
        field: "priority",
        message: "Priority must be LOW, MEDIUM, or HIGH",
      });
    }
  }

  if (has("status")) {
    if (!STATUSES.includes(payload.status)) {
      errors.push({
        field: "status",
        message: "Status must be TODO, IN_PROGRESS, or DONE",
      });
    }
  }

  if (has("dueDate") && payload.dueDate !== null && payload.dueDate !== "") {
    const d = new Date(payload.dueDate);
    if (Number.isNaN(d.getTime())) {
      errors.push({
        field: "dueDate",
        message: "dueDate must be a valid date if provided",
      });
    }
  }

  return errors;
}

/**
 * POST /api/tasks
 */
async function createTask(req, res, next) {
  try {
    const errors = validateTaskPayload(req.body, { partial: false });
    if (errors.length) throw new AppError("Validation failed", 400, errors);

    const { title, description, priority, status, dueDate } = req.body;

    const task = await Task.create({
      title: title.trim(),
      description: typeof description === "string" ? description.trim() : "",
      priority,
      status,
      dueDate: dueDate ? new Date(dueDate) : null,
    });

    return res.status(201).json(
      apiResponse({
        success: true,
        message: "Task created",
        data: task,
      }),
    );
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/tasks?status=&priority=&search=
 */
async function getTasks(req, res, next) {
  try {
    const { status, priority, search } = req.query;

    const filter = {};

    if (status) {
      if (!STATUSES.includes(status)) {
        throw new AppError("Invalid status filter", 400, [
          {
            field: "status",
            message: "Status must be TODO, IN_PROGRESS, or DONE",
          },
        ]);
      }
      filter.status = status;
    }

    if (priority) {
      if (!PRIORITIES.includes(priority)) {
        throw new AppError("Invalid priority filter", 400, [
          {
            field: "priority",
            message: "Priority must be LOW, MEDIUM, or HIGH",
          },
        ]);
      }
      filter.priority = priority;
    }

    if (search && typeof search === "string" && search.trim().length > 0) {
      // Text search on indexed fields
      filter.$text = { $search: search.trim() };
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 }).lean();

    return res.status(200).json(
      apiResponse({
        success: true,
        message: "Tasks fetched",
        data: tasks,
      }),
    );
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/tasks/:id
 */
async function getTaskById(req, res, next) {
  try {
    const { id } = req.params;
    validateObjectId(id);

    const task = await Task.findById(id).lean();
    if (!task) throw new AppError("Task not found", 404);

    return res.status(200).json(
      apiResponse({
        success: true,
        message: "Task fetched",
        data: task,
      }),
    );
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/tasks/:id
 */
async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    validateObjectId(id);

    const errors = validateTaskPayload(req.body, { partial: true });
    if (errors.length) throw new AppError("Validation failed", 400, errors);

    const update = {};
    if (req.body.title !== undefined)
      update.title = String(req.body.title).trim();
    if (req.body.description !== undefined)
      update.description =
        typeof req.body.description === "string"
          ? req.body.description.trim()
          : "";
    if (req.body.priority !== undefined) update.priority = req.body.priority;
    if (req.body.status !== undefined) update.status = req.body.status;

    if (req.body.dueDate !== undefined) {
      if (req.body.dueDate === null || req.body.dueDate === "")
        update.dueDate = null;
      else update.dueDate = new Date(req.body.dueDate);
    }

    const task = await Task.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });

    if (!task) throw new AppError("Task not found", 404);

    return res.status(200).json(
      apiResponse({
        success: true,
        message: "Task updated",
        data: task,
      }),
    );
  } catch (err) {
    return next(err);
  }
}

/**
 * DELETE /api/tasks/:id
 */
async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;
    validateObjectId(id);

    const task = await Task.findByIdAndDelete(id);
    if (!task) throw new AppError("Task not found", 404);

    return res.status(200).json(
      apiResponse({
        success: true,
        message: "Task deleted",
        data: { id },
      }),
    );
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
