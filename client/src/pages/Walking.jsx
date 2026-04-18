import { useState } from "react";
import { getData, setData, today } from "../utils/storage";
import StatCard from "../components/StatCard";

const DAILY_GOAL = 5; // km

export default function Walking() {
  const [data, setLocalData] = useState(
    () => getData("walk") || { entries: [] },
  );
  const [km, setKm] = useState("");
  const [steps, setSteps] = useState("");

  const save = (newData) => {
    setData("walk", newData);
    setLocalData(newData);
  };

  const logWalk = () => {
    const kmVal = parseFloat(km) || 0;
    const stepsVal = parseInt(steps) || 0;
    if (!kmVal && !stepsVal) return;
    save({
      entries: [
        {
          date: today(),
          km: kmVal,
          steps: stepsVal,
          time: new Date().toLocaleTimeString(),
        },
        ...data.entries,
      ],
    });
    setKm("");
    setSteps("");
  };

  const deleteEntry = (i) => {
    save({ entries: data.entries.filter((_, idx) => idx !== i) });
  };

  const todayKm = data.entries
    .filter((e) => e.date === today())
    .reduce((a, e) => a + e.km, 0);
  const todaySteps = data.entries
    .filter((e) => e.date === today())
    .reduce((a, e) => a + e.steps, 0);
  const weekKm = data.entries.slice(0, 20).reduce((a, e) => a + e.km, 0);
  const pct = Math.min((todayKm / DAILY_GOAL) * 100, 100);

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight mb-1">
        Walking <span style={{ color: "#2dd4bf" }}>Tracker</span>
      </h1>
      <p className="text-xs font-mono-timer mb-8" style={{ color: "#606068" }}>
        // MOVE YOUR BODY · STAY ACTIVE
      </p>

      <div className="grid grid-cols-2 gap-6">
        {/* Left — Log Walk */}
        <div>
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Log Walk
          </div>

          <div
            className="rounded-xl p-5 mb-4"
            style={{ background: "#141416", border: "1px solid #2a2a32" }}
          >
            {/* Big KM input */}
            <input
              type="number"
              value={km}
              onChange={(e) => setKm(e.target.value)}
              placeholder="0.0"
              step="0.1"
              className="w-full rounded-xl px-6 py-4 text-center text-5xl font-extrabold font-mono-timer mb-1"
              style={{
                background: "#072220",
                border: "1px solid #2dd4bf",
                color: "#2dd4bf",
              }}
            />
            <p
              className="text-xs text-center font-mono-timer mb-4"
              style={{ color: "#606068" }}
            >
              KILOMETERS
            </p>

            <input
              type="number"
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              placeholder="Steps (optional)"
              className="w-full rounded-lg px-3 py-2 text-sm mb-3"
              style={{
                background: "#1a1a1e",
                border: "1px solid #2a2a32",
                color: "#f0f0ee",
              }}
            />

            <button
              onClick={logWalk}
              className="w-full py-2 rounded-lg font-bold text-sm"
              style={{ background: "#f5a623", color: "#000" }}
            >
              + Log Walk
            </button>
          </div>

          {/* Progress toward goal */}
          <div
            className="rounded-xl p-4"
            style={{ background: "#072220", border: "1px solid #2dd4bf" }}
          >
            <div className="flex justify-between text-sm mb-2">
              <span style={{ color: "#a0a0a8" }}>Daily Goal</span>
              <span className="font-bold" style={{ color: "#2dd4bf" }}>
                {todayKm.toFixed(1)} / {DAILY_GOAL} km
              </span>
            </div>
            <div className="h-3 rounded-full" style={{ background: "#0d2e2b" }}>
              <div
                className="h-3 rounded-full transition-all"
                style={{ width: `${pct}%`, background: "#2dd4bf" }}
              />
            </div>
            <p
              className="text-xs mt-2 text-center font-mono-timer"
              style={{ color: "#606068" }}
            >
              {pct >= 100
                ? "🎉 GOAL REACHED!"
                : `${(DAILY_GOAL - todayKm).toFixed(1)} km remaining`}
            </p>
          </div>
        </div>

        {/* Right — Stats + Log */}
        <div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <StatCard
              label="Today"
              value={`${todayKm.toFixed(1)} km`}
              color="#2dd4bf"
            />
            <StatCard
              label="This Week"
              value={`${weekKm.toFixed(1)} km`}
              color="#2dd4bf"
            />
            <StatCard
              label="Steps Today"
              value={todaySteps.toLocaleString()}
              color="#a78bfa"
            />
            <StatCard
              label="Entries"
              value={data.entries.length}
              color="#a0a0a8"
            />
          </div>

          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Walk History
          </div>

          {data.entries.length === 0 ? (
            <p className="text-sm" style={{ color: "#606068" }}>
              No walks logged yet.
            </p>
          ) : (
            data.entries.slice(0, 6).map((e, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg mb-2"
                style={{ background: "#1a1a1e", border: "1px solid #2a2a32" }}
              >
                <div className="flex-1">
                  <div className="font-bold text-sm">
                    {e.km.toFixed(1)} km
                    {e.steps ? (
                      <span
                        className="ml-2 text-xs"
                        style={{ color: "#606068" }}
                      >
                        · {e.steps.toLocaleString()} steps
                      </span>
                    ) : (
                      ""
                    )}
                  </div>
                  <div
                    className="text-xs font-mono-timer"
                    style={{ color: "#606068" }}
                  >
                    {e.date === today() ? "Today" : e.date} · {e.time}
                  </div>
                </div>
                <button
                  onClick={() => deleteEntry(i)}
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
