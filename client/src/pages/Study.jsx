import { useState, useEffect, useRef } from "react";
import { getData, setData, today, formatSecs } from "../utils/storage";
import StatCard from "../components/StatCard";

export default function Study() {
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const [subject, setSubject] = useState("General");
  const [newSub, setNewSub] = useState("");
  const [data, setLocalData] = useState(
    () =>
      getData("study") || { sessions: [], subjects: ["MERN", "DSA", "Math"] },
  );
  const interval = useRef(null);

  useEffect(() => {
    if (running) {
      interval.current = setInterval(() => setSecs((s) => s + 1), 1000);
    } else {
      clearInterval(interval.current);
    }
    return () => clearInterval(interval.current);
  }, [running]);

  const fmt = (s) => {
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  const save = (d) => {
    setData("study", d);
    setLocalData(d);
  };

  const handleReset = () => {
    setRunning(false);
    if (secs > 60) {
      const updated = {
        ...data,
        sessions: [
          {
            date: today(),
            subject,
            secs,
            time: new Date().toLocaleTimeString(),
          },
          ...data.sessions,
        ],
      };
      save(updated);
    }
    setSecs(0);
  };

  const addSubject = () => {
    if (!newSub.trim()) return;
    if (!data.subjects.includes(newSub.trim())) {
      const updated = { ...data, subjects: [...data.subjects, newSub.trim()] };
      save(updated);
    }
    setNewSub("");
  };

  const todaySecs = data.sessions
    .filter((s) => s.date === today())
    .reduce((a, s) => a + s.secs, 0);
  const weekSecs = data.sessions.reduce((a, s) => a + s.secs, 0);

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight mb-1">
        Study <span style={{ color: "#5b9cf6" }}>Tracker</span>
      </h1>
      <p className="text-xs font-mono-timer mb-8" style={{ color: "#606068" }}>
        // TRACK FOCUS · BUILD KNOWLEDGE
      </p>

      <div className="grid grid-cols-2 gap-6">
        <div>
          {/* Timer */}
          <div
            className="rounded-xl p-6 text-center mb-4 font-mono-timer text-6xl font-bold tracking-tight"
            style={{
              background: "#0d1a2e",
              border: "1px solid #5b9cf6",
              color: "#5b9cf6",
            }}
          >
            {fmt(secs)}
          </div>

          <div className="flex gap-3 justify-center mb-6">
            <button
              onClick={() => setRunning((r) => !r)}
              className="px-6 py-2 rounded-lg font-bold text-sm"
              style={{
                background: running ? "#2a0d0d" : "#0a2018",
                border: `1px solid ${running ? "#f56565" : "#3ecf8e"}`,
                color: running ? "#f56565" : "#3ecf8e",
              }}
            >
              {running ? "⏸ Pause" : "▶ Start"}
            </button>
            <button
              onClick={handleReset}
              className="px-6 py-2 rounded-lg font-bold text-sm"
              style={{
                background: "#1a1a1e",
                border: "1px solid #2a2a32",
                color: "#a0a0a8",
              }}
            >
              ↺ Save & Reset
            </button>
          </div>

          {/* Subjects */}
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-2"
            style={{ color: "#606068" }}
          >
            Subject
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {data.subjects.map((s) => (
              <button
                key={s}
                onClick={() => setSubject(s)}
                className="px-3 py-1 rounded-full text-xs font-bold transition-all"
                style={{
                  background: subject === s ? "#0d1a2e" : "#1a1a1e",
                  border: `1px solid ${subject === s ? "#5b9cf6" : "#2a2a32"}`,
                  color: subject === s ? "#5b9cf6" : "#a0a0a8",
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={newSub}
              onChange={(e) => setNewSub(e.target.value)}
              placeholder="Add subject..."
              className="flex-1 rounded-lg px-3 py-2 text-sm"
              style={{
                background: "#1a1a1e",
                border: "1px solid #2a2a32",
                color: "#f0f0ee",
              }}
            />
            <button
              onClick={addSubject}
              className="px-4 py-2 rounded-lg font-bold text-sm"
              style={{ background: "#f5a623", color: "#000" }}
            >
              + Add
            </button>
          </div>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <StatCard
              label="Today"
              value={formatSecs(todaySecs)}
              color="#5b9cf6"
            />
            <StatCard
              label="All Time"
              value={formatSecs(weekSecs)}
              color="#5b9cf6"
            />
          </div>
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Today's Sessions
          </div>
          {data.sessions
            .filter((s) => s.date === today())
            .slice(0, 6)
            .map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg mb-2"
                style={{ background: "#1a1a1e", border: "1px solid #2a2a32" }}
              >
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{
                    background: "#0d1a2e",
                    border: "1px solid #5b9cf6",
                    color: "#5b9cf6",
                  }}
                >
                  {s.subject}
                </span>
                <span className="flex-1 font-bold text-sm">
                  {formatSecs(s.secs)}
                </span>
                <span
                  className="text-xs font-mono-timer"
                  style={{ color: "#606068" }}
                >
                  {s.time}
                </span>
              </div>
            ))}
          {data.sessions.filter((s) => s.date === today()).length === 0 && (
            <p className="text-sm" style={{ color: "#606068" }}>
              No sessions yet. Start the timer!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
