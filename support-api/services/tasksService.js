let tasks = [];
let indexId = 1;

export const getAll = () => {
  return tasks;
};

export const getTaskById = (id) => {
  return tasks.find((currentTasks) => {
    return currentTasks.id === id;
  });
};

export const createTask = (title, completed = false) => {
  const now = new Date().toISOString();
  const newTask = {
    id: indexId++,
    title,
    completed,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  return newTask;
};

export const updateTask = (id, data) => {
  const task = getTaskById(id);
  if (!task) return null;
  if (data.title !== undefined) task.title = data.title;
  if (data.completed !== undefined) task.completed = data.completed;
  task.updatedAt = new Date().toISOString();
  return task;
};

export const deleteById = (id) => {
  const index = tasks.findIndex((t) => {
    return t.id === id;
  });

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  return true;
};
