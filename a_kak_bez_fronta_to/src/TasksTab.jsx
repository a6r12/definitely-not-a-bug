import React, { useState, useEffect } from "react";

export default function TaskTab() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editTitles, setEditTitles] = useState({}); // локальные изменения
  const [sortDesc, setSortDesc] = useState(true); // сортировка по дате

  const fetchTasks = () => {
    fetch("http://localhost:3000/tasks")
      .then((res) => res.json())
      .then((data) => {
        // сразу сортируем при загрузке
        const sorted = [...data].sort((a, b) =>
          sortDesc
            ? new Date(b.createdAt) - new Date(a.createdAt)
            : new Date(a.createdAt) - new Date(b.createdAt)
        );
        setTasks(sorted);
      })
      .catch((err) => console.error("Ошибка загрузки задач:", err));
  };

  useEffect(() => {
    fetchTasks();
  }, [sortDesc]); // пересортировать при смене направления

  const addTask = () => {
    const title = newTask.trim();
    if (!title) return;
    fetch("http://localhost:3000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
      .then((res) => res.json())
      .then((task) => {
        const updatedTasks = [...tasks, task].sort((a, b) =>
          sortDesc
            ? new Date(b.createdAt) - new Date(a.createdAt)
            : new Date(a.createdAt) - new Date(b.createdAt)
        );
        setTasks(updatedTasks);
        setNewTask("");
      })
      .catch((err) => console.error("Ошибка добавления:", err));
  };

  const saveTask = (id) => {
    const title = editTitles[id]?.trim();
    if (!title) return;
    fetch(`http://localhost:3000/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Не удалось обновить");
        return res.json();
      })
      .then((updated) => {
        const updatedTasks = tasks.map((t) =>
          t.id === updated.id ? updated : t
        );
        setTasks(
          updatedTasks.sort((a, b) =>
            sortDesc
              ? new Date(b.createdAt) - new Date(a.createdAt)
              : new Date(a.createdAt) - new Date(b.createdAt)
          )
        );
        setEditTitles((prev) => {
          const copy = { ...prev };
          delete copy[id];
          return copy;
        });
      })
      .catch((err) => console.error("Ошибка обновления:", err));
  };

  const toggleTask = (task) => {
    fetch(`http://localhost:3000/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed }),
    })
      .then((res) => res.json())
      .then((updated) =>
        setTasks(
          tasks
            .map((t) => (t.id === updated.id ? updated : t))
            .sort((a, b) =>
              sortDesc
                ? new Date(b.createdAt) - new Date(a.createdAt)
                : new Date(a.createdAt) - new Date(b.createdAt)
            )
        )
      )
      .catch((err) => console.error("Ошибка обновления:", err));
  };

  const deleteTask = (id) => {
    fetch(`http://localhost:3000/tasks/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Не удалось удалить");
        setTasks(tasks.filter((t) => t.id !== id));
      })
      .catch((err) => console.error("Ошибка удаления:", err));
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Задачи</h2>

      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 12,
          alignItems: "center",
        }}
      >
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Новая задача"
          style={{ padding: 8, minWidth: 250 }}
        />
        <button onClick={addTask} style={{ padding: "8px 12px" }}>
          Добавить
        </button>
      </div>

      <div style={{ marginBottom: 12 }}>
        <button onClick={() => setSortDesc(!sortDesc)}>
          Сортировать: {sortDesc ? "Сначала новые" : "Сначала старые"}
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              padding: 8,
              borderBottom: "1px solid #eee",
            }}
          >
            <input
              type="checkbox"
              checked={!!task.completed}
              onChange={() => toggleTask(task)}
            />
            <input
              type="text"
              value={editTitles[task.id] ?? task.title}
              onChange={(e) =>
                setEditTitles((prev) => ({
                  ...prev,
                  [task.id]: e.target.value,
                }))
              }
              style={{
                flex: 1,
                padding: 8,
                border: "1px solid #ccc",
                borderRadius: 4,
                whiteSpace: "normal",
                overflowWrap: "break-word",
              }}
            />
            <button
              onClick={() => saveTask(task.id)}
              style={{ padding: "6px 10px" }}
            >
              Сохранить
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              style={{ padding: "6px 10px" }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
