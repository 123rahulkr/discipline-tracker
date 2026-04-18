import { useState } from "react";
import { getData, setData, today } from "../utils/storage";

const TEMPLATES = [
  { label: "📚 Study 5h", text: "Study 5 hours" },
  { label: "🏋️ Workout", text: "Complete workout" },
  { label: "🚶 Walk 5km", text: "Walk 5 km" },
  { label: "🔥 NoFap", text: "NoFap — stay clean" },
  { label: "📖 Read 30min", text: "Read for 30 mins" },
  { label: "🚿 Cold shower", text: "Cold shower" },
  { label: "💧 Drink water", text: "Drink 3L water" },
  { label: "😴 Sleep early", text: "Sleep before midnight" },
];

function getChecklist() {
  const d = getData("checklist") || { date: "", tasks: [] };
  // Auto reset if it's a new day
  if (d.date !== today()) return { date: today(), tasks: [] };
  return d;
}

export default function Checklist() {
  const [data, setLocalData] = useState(getChecklist);
  const [input, setInput] = useState("");

  const save = (newData) => {
    setData("checklist", newData);
    setLocalData(newData);
  };

  const addTask = (text) => {
    const t = (text || input).trim();
    if (!t) return;
    save({ ...data, tasks: [...data.tasks, { title: t, done: false }] });
    setInput("");
  };

  const toggleTask = (i) => {
    const tasks = data.tasks.map((t, idx) =>
      idx === i ? { ...t, done: !t.done } : t,
    );
    save({ ...data, tasks });
  };

  const deleteTask = (i) => {
    save({ ...data, tasks: data.tasks.filter((_, idx) => idx !== i) });
  };

  const resetAll = () => {
    save({ ...data, tasks: data.tasks.map((t) => ({ ...t, done: false })) });
  };

  const done = data.tasks.filter((t) => t.done).length;
  const total = data.tasks.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight mb-1">
        Daily <span style={{ color: "#f5a623" }}>Checklist</span>
      </h1>
      <p className="text-xs font-mono-timer mb-8" style={{ color: "#606068" }}>
        // YOUR DISCIPLINE ENGINE · {today()}
      </p>

      <div className="grid grid-cols-2 gap-6">
        {/* Left — Add Tasks */}
        <div>
          {/* Add input */}
          <div className="flex gap-2 mb-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="Add a task..."
              className="flex-1 rounded-lg px-3 py-2 text-sm"
              style={{
                background: "#1a1a1e",
                border: "1px solid #2a2a32",
                color: "#f0f0ee",
              }}
            />
            <button
              onClick={() => addTask()}
              className="px-4 py-2 rounded-lg font-bold text-sm"
              style={{ background: "#f5a623", color: "#000" }}
            >
              + Add
            </button>
          </div>

          {/* Template buttons */}
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-2"
            style={{ color: "#606068" }}
          >
            Quick Templates
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {TEMPLATES.map((t) => (
              <button
                key={t.text}
                onClick={() => addTask(t.text)}
                className="px-3 py-1.5 rounded-full text-xs font-bold transition-all"
                style={{
                  background: "#1a1a1e",
                  border: "1px solid #2a2a32",
                  color: "#a0a0a8",
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Progress summary */}
          <div
            className="rounded-xl p-4"
            style={{ background: "#2a1f06", border: "1px solid #f5a623" }}
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-bold" style={{ color: "#a0a0a8" }}>
                {done} of {total} done
              </span>
              <span
                className="text-3xl font-extrabold tracking-tight"
                style={{ color: "#f5a623" }}
              >
                {pct}%
              </span>
            </div>
            <div className="h-2 rounded-full" style={{ background: "#1a1a1e" }}>
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${pct}%`,
                  background: pct === 100 ? "#3ecf8e" : "#f5a623",
                }}
              />
            </div>
            {pct === 100 && total > 0 && (
              <p
                className="text-xs text-center mt-2 font-bold"
                style={{ color: "#3ecf8e" }}
              >
                🎉 All tasks complete! Incredible discipline!
              </p>
            )}
          </div>

          <button
            onClick={resetAll}
            className="mt-3 w-full py-2 rounded-lg font-bold text-sm"
            style={{
              background: "#2a0d0d",
              border: "1px solid #f56565",
              color: "#f56565",
            }}
          >
            ↺ Uncheck All
          </button>
        </div>

        {/* Right — Task List */}
        <div>
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Today's Tasks
          </div>

          {data.tasks.length === 0 ? (
            <div
              className="rounded-xl p-6 text-center"
              style={{ background: "#141416", border: "1px solid #2a2a32" }}
            >
              <p className="text-3xl mb-2">📋</p>
              <p className="text-sm" style={{ color: "#606068" }}>
                No tasks yet. Add some above or use the quick templates!
              </p>
            </div>
          ) : (
            data.tasks.map((task, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg mb-2 transition-all"
                style={{
                  background: task.done ? "#0a2018" : "#1a1a1e",
                  border: `1px solid ${task.done ? "#3ecf8e" : "#2a2a32"}`,
                  opacity: task.done ? 0.75 : 1,
                }}
              >
                {/* Checkbox */}
                <button
                  onClick={() => toggleTask(i)}
                  className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-all"
                  style={{
                    background: task.done ? "#3ecf8e" : "transparent",
                    border: `2px solid ${task.done ? "#3ecf8e" : "#2a2a32"}`,
                  }}
                >
                  {task.done && (
                    <span
                      className="text-xs font-bold"
                      style={{ color: "#000" }}
                    >
                      ✓
                    </span>
                  )}
                </button>

                {/* Task title */}
                <span
                  className="flex-1 text-sm font-semibold"
                  style={{
                    color: task.done ? "#606068" : "#f0f0ee",
                    textDecoration: task.done ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </span>

                {/* Delete */}
                <button
                  onClick={() => deleteTask(i)}
                  style={{
                    color: "#606068",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 14,
                  }}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
