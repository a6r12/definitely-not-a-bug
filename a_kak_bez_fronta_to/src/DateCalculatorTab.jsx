import React, { useState } from "react";

export default function DateCalculatorTab() {
  const [days, setDays] = useState("");
  const [result, setResult] = useState(null);

  const today = new Date().toISOString().split("T")[0]; // Текущая дата YYYY-MM-DD

  const calculate = () => {
    const daysNumber = Number(days);
    if (isNaN(daysNumber)) return alert("Введите число");
    fetch(`http://localhost:3000/date-calculator?days=${daysNumber}`)
      .then((res) => res.json())
      .then(setResult)
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Калькулятор дат</h2>

      <div style={{ marginBottom: 8 }}>
        <input
          type="text"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          placeholder="Количество дней (+/-)"
          style={{ padding: 8, minWidth: 150 }}
        />
        <button onClick={calculate} style={{ padding: "8px 12px", marginLeft: 8 }}>
          Посчитать
        </button>
      </div>

      {/* Текущая дата */}
      <div style={{ marginBottom: 12, fontStyle: "italic", color: "#555" }}>
        Сегодняшняя дата: {today}
      </div>

      {/* Результат */}
      {result && (
        <div>
          Результат: <strong>{result}</strong>
        </div>
      )}
    </div>
  );
}
