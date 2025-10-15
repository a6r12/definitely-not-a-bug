import * as tasksService from "../services/tasksService.js";

// GET /tasks - дай все таски
export const getAllTasks = (req, res, next) => {
  res.json(tasksService.getAll());
};

// GET /tasks/id - дай таски по идентификатору
export const getTaskById = (req, res, next) => {
  const task = tasksService.getTaskById(Number(req.params.id));
  if (!task) return next({ status: 400, message: "Task not found" });
  res.json(task);
};

// POST /tasks - запиши таску
export const addTask = (req, res, next) => {
  const { title, completed } = req.body;
  if (!title || title.trim() === "") {
    return next({
      status: 400,
      message: "Validation failed: title is required",
    });
  }
  const addTask = tasksService.createTask(title, completed);
  res.status(201).json(addTask);
};

// PUT /tasks/id - обнови таску по идентификатору
export const updateTask = (req, res, next) => {
  const task = tasksService.updateTask(Number(req.params.id), req.body);
  if (!task) return next({ status: 400, message: "Task not found" });
  res.json(task);
};

// DELETE /tasks/id - удали таску по идентификатору
export const deleteTaskById = (req, res, next) => {
  const succes = tasksService.deleteById(Number(req.params.id));
  if (!succes) return next({ status: 400, message: "Task not found" });
  res.status(200).json({ message: "task deleted" });
};
