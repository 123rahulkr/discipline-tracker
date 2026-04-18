import { useState, useEffect } from "react";
import { getData, setData } from "../utils/storage";

function fmt12(t) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${ampm}`;
}

function isCurrentBlock(start, end) {
  const now = new Date();
  const nowM = now.getHours() * 60 + now.getMinutes();
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return nowM >= sh * 60 + sm && nowM < eh * 60 + em;
}

export default function Timetable() {
  const [data, setLocalData] = useState(
    () => getData("timetable") || { blocks: [] },
  );
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [activity, setActivity] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  // Live clock — updates every second
  useEffect(() => {
    const tick = () => setCurrentTime(new Date().toLocaleTimeString());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const save = (newData) => {
    setData("timetable", newData);
    setLocalData(newData);
  };

  const addBlock = () => {
    if (!start || !end || !activity.trim()) return;
    const blocks = [...data.blocks, { start, end, activity }].sort((a, b) =>
      a.start.localeCompare(b.start),
    ); // always sorted by time
    save({ blocks });
    setStart("");
    setEnd("");
    setActivity("");
  };

  const deleteBlock = (i) => {
    save({ blocks: data.blocks.filter((_, idx) => idx !== i) });
  };

  const currentBlock = data.blocks.find((b) => isCurrentBlock(b.start, b.end));

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight mb-1">
        Daily <span style={{ color: "#a78bfa" }}>Timetable</span>
      </h1>
      <p className="text-xs font-mono-timer mb-8" style={{ color: "#606068" }}>
        // STRUCTURE YOUR DAY · OWN YOUR TIME
      </p>

      <div className="grid grid-cols-2 gap-6">
        {/* Left — Add Block */}
        <div>
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Add Time Block
          </div>

          <div
            className="rounded-xl p-5 mb-4"
            style={{ background: "#141416", border: "1px solid #2a2a32" }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1">
                <label
                  className="text-xs mb-1 block font-mono-timer"
                  style={{ color: "#606068" }}
                >
                  START
                </label>
                <input
                  type="time"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-sm"
                  style={{
                    background: "#1a1a1e",
                    border: "1px solid #2a2a32",
                    color: "#f0f0ee",
                  }}
                />
              </div>
              <span className="mt-4" style={{ color: "#606068" }}>
                →
              </span>
              <div className="flex-1">
                <label
                  className="text-xs mb-1 block font-mono-timer"
                  style={{ color: "#606068" }}
                >
                  END
                </label>
                <input
                  type="time"
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-sm"
                  style={{
                    background: "#1a1a1e",
                    border: "1px solid #2a2a32",
                    color: "#f0f0ee",
                  }}
                />
              </div>
            </div>

            <input
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addBlock()}
              placeholder="Activity (Study, Gym, Coding...)"
              className="w-full rounded-lg px-3 py-2 text-sm mb-3"
              style={{
                background: "#1a1a1e",
                border: "1px solid #2a2a32",
                color: "#f0f0ee",
              }}
            />

            <button
              onClick={addBlock}
              className="w-full py-2 rounded-lg font-bold text-sm"
              style={{
                background: "#1a1030",
                border: "1px solid #a78bfa",
                color: "#a78bfa",
              }}
            >
              + Add Block
            </button>
          </div>

          {/* Quick templates */}
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-2"
            style={{ color: "#606068" }}
          >
            Quick Add
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { s: "06:00", e: "08:00", a: "Study" },
              { s: "08:00", e: "09:00", a: "Workout" },
              { s: "09:00", e: "09:30", a: "Morning Walk" },
              { s: "22:00", e: "24:00", a: "Coding" },
              { s: "23:00", e: "23:30", a: "Reading" },
            ].map((t, i) => (
              <button
                key={i}
                onClick={() => {
                  setStart(t.s);
                  setEnd(t.e);
                  setActivity(t.a);
                }}
                className="px-3 py-1 rounded-full text-xs font-bold"
                style={{
                  background: "#1a1a1e",
                  border: "1px solid #2a2a32",
                  color: "#a0a0a8",
                }}
              >
                {t.a}
              </button>
            ))}
          </div>
        </div>

        {/* Right — Schedule */}
        <div>
          {/* Live clock */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: "#3ecf8e", boxShadow: "0 0 6px #3ecf8e" }}
            />
            <span
              className="text-xs font-mono-timer"
              style={{ color: "#3ecf8e" }}
            >
              {currentTime}
            </span>
            {currentBlock && (
              <span
                className="px-2 py-0.5 rounded-full text-xs font-bold"
                style={{
                  background: "#2a1f06",
                  border: "1px solid #f5a623",
                  color: "#f5a623",
                }}
              >
                Now: {currentBlock.activity}
              </span>
            )}
          </div>

          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Schedule ({data.blocks.length} blocks)
          </div>

          {data.blocks.length === 0 ? (
            <p className="text-sm" style={{ color: "#606068" }}>
              No blocks yet. Add your first one!
            </p>
          ) : (
            data.blocks.map((b, i) => {
              const active = isCurrentBlock(b.start, b.end);
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-lg mb-2 transition-all"
                  style={{
                    background: active ? "#2a1f06" : "#1a1a1e",
                    border: `1px solid ${active ? "#f5a623" : "#2a2a32"}`,
                  }}
                >
                  {active && (
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: "#f5a623" }}
                    />
                  )}
                  <div
                    className="font-mono-timer text-xs min-w-[110px]"
                    style={{ color: "#606068" }}
                  >
                    {fmt12(b.start)} – {fmt12(b.end)}
                  </div>
                  <div
                    className="flex-1 font-bold text-sm"
                    style={{ color: active ? "#f5a623" : "#f0f0ee" }}
                  >
                    {b.activity}
                  </div>
                  <button
                    onClick={() => deleteBlock(i)}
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
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
