import { useState } from "react";
import { getData, setData } from "../utils/storage";
import StatCard from "../components/StatCard";

function calcStreak(startDate) {
  if (!startDate) return 0;
  return Math.floor((Date.now() - new Date(startDate)) / 86400000);
}

function getMsg(days) {
  if (days === 0) return "Start your journey today.";
  if (days < 3) return "The hardest days. Keep pushing.";
  if (days < 7) return "First week is the toughest. You got this!";
  if (days < 30) return "Building real discipline. Stay locked in.";
  if (days < 90) return "Over a month! You are a machine.";
  return "🏆 Legend tier. Unbreakable discipline.";
}

const milestones = [3, 7, 14, 21, 30, 60, 90, 180, 365];

export default function NoFap() {
  const [data, setLocalData] = useState(
    () => getData("nofap") || { startDate: null, best: 0 },
  );
  const streak = calcStreak(data.startDate);

  const save = (newData) => {
    setData("nofap", newData);
    setLocalData(newData);
  };

  const handleReset = () => {
    if (!confirm("Reset your streak?")) return;
    save({
      startDate: new Date().toISOString(),
      best: Math.max(streak, data.best),
    });
  };

  const handleStart = () => {
    if (!data.startDate) save({ startDate: new Date().toISOString(), best: 0 });
  };

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight mb-1">
        NoFap <span style={{ color: "#f5a623" }}>Streak</span>
      </h1>
      <p className="text-xs font-mono-timer mb-8" style={{ color: "#606068" }}>
        // STAY CONSISTENT · BUILD DISCIPLINE
      </p>

      <div className="grid grid-cols-2 gap-6">
        <div>
          {/* Big streak display */}
          <div
            className="rounded-xl p-8 text-center mb-4"
            style={{ background: "#2a1f06", border: "1px solid #f5a623" }}
          >
            <div className="text-5xl mb-2">🔥</div>
            <div
              className="text-8xl font-extrabold tracking-tight leading-none"
              style={{ color: "#f5a623" }}
            >
              {streak}
            </div>
            <div
              className="text-xs font-mono-timer mt-2"
              style={{ color: "#a0a0a8" }}
            >
              CURRENT STREAK (DAYS)
            </div>
            <div className="mt-3 font-semibold text-base">{getMsg(streak)}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <StatCard
              label="Best Streak"
              value={`${Math.max(streak, data.best)}d`}
              color="#f5a623"
            />
            <StatCard
              label="Started"
              value={
                data.startDate
                  ? new Date(data.startDate).toLocaleDateString()
                  : "—"
              }
              color="#a0a0a8"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="flex-1 py-2 rounded-lg font-bold text-sm transition-all"
              style={{
                background: "#2a0d0d",
                border: "1px solid #f56565",
                color: "#f56565",
              }}
            >
              💀 Reset Streak
            </button>
            <button
              onClick={handleStart}
              className="flex-1 py-2 rounded-lg font-bold text-sm transition-all"
              style={{
                background: "#0a2018",
                border: "1px solid #3ecf8e",
                color: "#3ecf8e",
              }}
            >
              ✓ Start / Confirm
            </button>
          </div>
        </div>

        {/* Milestones */}
        <div>
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Milestones
          </div>
          {milestones.map((m) => {
            const done = streak >= m;
            return (
              <div
                key={m}
                className="flex items-center gap-3 p-3 rounded-lg mb-2"
                style={{
                  background: "#1a1a1e",
                  border: `1px solid ${done ? "#3ecf8e" : "#2a2a32"}`,
                }}
              >
                <div
                  className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 text-xs font-bold"
                  style={{
                    background: done ? "#3ecf8e" : "#2a2a32",
                    color: done ? "#000" : "#606068",
                  }}
                >
                  {done ? "✓" : ""}
                </div>
                <div>
                  <div className="font-bold text-sm">
                    {m} Days {done ? "🎉" : ""}
                  </div>
                  <div className="text-xs" style={{ color: "#606068" }}>
                    {m < 7
                      ? "Bronze"
                      : m < 30
                        ? "Silver"
                        : m < 90
                          ? "Gold"
                          : "Legend"}{" "}
                    Milestone
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
