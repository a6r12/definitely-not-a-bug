import React, { useState } from "react";
import TasksTab from "./TasksTab.jsx";
import DateCalculatorTab from "./DateCalculatorTab.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Сервис кучи полезностей</h1>
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setActiveTab("tasks")}>Заметки</button>
        <button onClick={() => setActiveTab("dates")}>Калькулятор дат</button>
      </div>

      {activeTab === "tasks" && <TasksTab />}
      {activeTab === "dates" && <DateCalculatorTab />}
    </div>
  );
}

export default App;
