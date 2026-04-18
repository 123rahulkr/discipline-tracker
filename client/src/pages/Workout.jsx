import { useState } from "react";
import { getData, setData, today } from "../utils/storage";
import StatCard from "../components/StatCard";

export default function Workout() {
  const [data, setLocalData] = useState(
    () => getData("workout") || { days: {} },
  );
  const [name, setName] = useState("");
  const [reps, setReps] = useState("");
  const [unit, setUnit] = useState("reps");
  const [icon, setIcon] = useState("💪");

  const todayData = data.days[today()] || { exercises: [], done: false };

  const save = (newData) => {
    setData("workout", newData);
    setLocalData(newData);
  };

  const addExercise = () => {
    if (!name.trim() || !reps) return;
    const updated = {
      ...data,
      days: {
        ...data.days,
        [today()]: {
          ...todayData,
          exercises: [...todayData.exercises, { name, reps, unit, icon }],
        },
      },
    };
    save(updated);
    setName("");
    setReps("");
  };

  const deleteExercise = (i) => {
    const exercises = todayData.exercises.filter((_, idx) => idx !== i);
    save({
      ...data,
      days: { ...data.days, [today()]: { ...todayData, exercises } },
    });
  };

  const markDone = () => {
    save({
      ...data,
      days: { ...data.days, [today()]: { ...todayData, done: true } },
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight mb-1">
        Workout <span style={{ color: "#3ecf8e" }}>Log</span>
      </h1>
      <p className="text-xs font-mono-timer mb-8" style={{ color: "#606068" }}>
        // BUILD STRENGTH · TRACK PROGRESS
      </p>

      <div className="grid grid-cols-2 gap-6">
        {/* Left — Add Exercise */}
        <div>
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Log Exercise
          </div>

          <div
            className="rounded-xl p-5 mb-4"
            style={{ background: "#141416", border: "1px solid #2a2a32" }}
          >
            {/* Exercise type icons */}
            <div className="flex gap-2 mb-3">
              {["💪", "🏃", "🧘", "⚽", "🚴"].map((ic) => (
                <button
                  key={ic}
                  onClick={() => setIcon(ic)}
                  className="w-10 h-10 rounded-lg text-lg transition-all"
                  style={{
                    background: icon === ic ? "#0a2018" : "#1a1a1e",
                    border: `1px solid ${icon === ic ? "#3ecf8e" : "#2a2a32"}`,
                  }}
                >
                  {ic}
                </button>
              ))}
            </div>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Exercise name (e.g. Pushups)"
              className="w-full rounded-lg px-3 py-2 text-sm mb-3"
              style={{
                background: "#1a1a1e",
                border: "1px solid #2a2a32",
                color: "#f0f0ee",
              }}
            />

            <div className="flex gap-2 mb-3">
              <input
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                placeholder="Amount"
                className="flex-1 rounded-lg px-3 py-2 text-sm"
                style={{
                  background: "#1a1a1e",
                  border: "1px solid #2a2a32",
                  color: "#f0f0ee",
                }}
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="rounded-lg px-3 py-2 text-sm"
                style={{
                  background: "#1a1a1e",
                  border: "1px solid #2a2a32",
                  color: "#f0f0ee",
                }}
              >
                <option>reps</option>
                <option>sets</option>
                <option>mins</option>
                <option>km</option>
              </select>
            </div>

            <button
              onClick={addExercise}
              className="w-full py-2 rounded-lg font-bold text-sm"
              style={{
                background: "#0a2018",
                border: "1px solid #3ecf8e",
                color: "#3ecf8e",
              }}
            >
              + Log Exercise
            </button>
          </div>

          {/* Mark Done */}
          <button
            onClick={markDone}
            disabled={todayData.done}
            className="w-full py-3 rounded-xl font-bold text-sm transition-all"
            style={{
              background: todayData.done ? "#0a2018" : "#f5a623",
              border: `1px solid ${todayData.done ? "#3ecf8e" : "#f5a623"}`,
              color: todayData.done ? "#3ecf8e" : "#000",
              opacity: todayData.done ? 0.8 : 1,
            }}
          >
            {todayData.done ? "✅ Workout Complete!" : "Mark Workout Done ✅"}
          </button>
        </div>

        {/* Right — Today's Log */}
        <div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <StatCard
              label="Exercises"
              value={todayData.exercises.length}
              color="#3ecf8e"
            />
            <StatCard
              label="Status"
              value={todayData.done ? "Done ✅" : "In Progress"}
              color={todayData.done ? "#3ecf8e" : "#f5a623"}
            />
          </div>

          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Today's Exercises
          </div>

          {todayData.exercises.length === 0 ? (
            <p className="text-sm" style={{ color: "#606068" }}>
              No exercises logged yet.
            </p>
          ) : (
            todayData.exercises.map((ex, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg mb-2"
                style={{ background: "#1a1a1e", border: "1px solid #2a2a32" }}
              >
                <span className="text-2xl">{ex.icon}</span>
                <div className="flex-1">
                  <div className="font-bold text-sm">{ex.name}</div>
                  <div
                    className="text-xs font-mono-timer"
                    style={{ color: "#606068" }}
                  >
                    {ex.reps} {ex.unit}
                  </div>
                </div>
                <button
                  onClick={() => deleteExercise(i)}
                  className="text-sm px-2 py-1 rounded"
                  style={{
                    color: "#606068",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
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
