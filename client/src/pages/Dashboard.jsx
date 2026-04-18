import { getData, today, formatSecs } from "../utils/storage";
import StatCard from "../components/StatCard";

function calcStreak(startDate) {
  if (!startDate) return 0;
  return Math.floor((Date.now() - new Date(startDate)) / 86400000);
}

const quotes = [
  "Discipline is the bridge between goals and accomplishment.",
  "Win the morning, win the day.",
  "Suffer the pain of discipline or suffer the pain of regret.",
  "Your future self is watching. Don't let him down.",
];
export default function Dashboard() {
  const nofap = getData("nofap") || {};
  const study = getData("study") || { sessions: [] };
  const walk = getData("walk") || { entries: [] };
  const workout = getData("workout") || { days: {} };
  const timetable = getData("timetable") || { blocks: [] };
  const checklist = getData("checklist") || { tasks: [] };

  const streak = calcStreak(nofap.startDate);
  const todaySecs = study.sessions
    .filter((s) => s.date === today())
    .reduce((a, s) => a + s.secs, 0);
  const todayKm = walk.entries
    .filter((e) => e.date === today())
    .reduce((a, e) => a + e.km, 0);
  const woDone = (workout.days[today()] || {}).done || false;

  const doneTasks = checklist.tasks.filter((t) => t.done).length;
  const totalTasks = checklist.tasks.length;
  const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const quote = quotes[new Date().getDay() % quotes.length];

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight mb-1">Dashboard</h1>
      <p className="text-xs font-mono-timer mb-8" style={{ color: "#606068" }}>
        //{" "}
        {new Date().toLocaleDateString("en-IN", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-3 mb-8">
        <StatCard label="🔥 NoFap" value={`${streak}d`} color="#f5a623" />
        <StatCard
          label="📚 Study"
          value={formatSecs(todaySecs)}
          color="#5b9cf6"
        />
        <StatCard
          label="🚶 Walk"
          value={`${todayKm.toFixed(1)}km`}
          color="#2dd4bf"
        />
        <StatCard
          label="🏋️ Workout"
          value={woDone ? "Done ✅" : "Pending"}
          color={woDone ? "#3ecf8e" : "#f56565"}
        />
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Today's Schedule */}
        <div>
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Today's Schedule
          </div>
          <div
            className="rounded-xl p-4"
            style={{ background: "#141416", border: "1px solid #2a2a32" }}
          >
            {timetable.blocks.length === 0 ? (
              <p className="text-sm" style={{ color: "#606068" }}>
                No schedule set. Go to Timetable!
              </p>
            ) : (
              timetable.blocks.slice(0, 5).map((b, i) => (
                <div
                  key={i}
                  className="flex gap-3 py-2 text-sm"
                  style={{ borderBottom: "1px solid #2a2a32" }}
                >
                  <span
                    className="font-mono-timer text-xs"
                    style={{ color: "#606068", minWidth: 90 }}
                  >
                    {b.start} – {b.end}
                  </span>
                  <span className="font-bold">{b.activity}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Checklist Progress */}
        <div>
          <div
            className="text-xs font-mono-timer uppercase tracking-widest mb-3"
            style={{ color: "#606068" }}
          >
            Task Progress
          </div>
          <div
            className="rounded-xl p-4"
            style={{ background: "#141416", border: "1px solid #2a2a32" }}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm" style={{ color: "#a0a0a8" }}>
                {doneTasks}/{totalTasks} tasks
              </span>
              <span
                className="text-xl font-extrabold"
                style={{ color: "#f5a623" }}
              >
                {pct}%
              </span>
            </div>
            {/* Progress Bar */}
            <div
              className="h-2 rounded-full mb-4"
              style={{ background: "#2a2a32" }}
            >
              <div
                className="h-2 rounded-full transition-all"
                style={{ width: `${pct}%`, background: "#f5a623" }}
              />
            </div>
            {checklist.tasks.slice(0, 5).map((t, i) => (
              <div
                key={i}
                className="flex items-center gap-2 py-1 text-sm"
                style={{ borderBottom: "1px solid #2a2a32" }}
              >
                <span style={{ color: t.done ? "#3ecf8e" : "#f56565" }}>
                  {t.done ? "✓" : "✕"}
                </span>
                <span
                  style={{
                    color: t.done ? "#606068" : "#f0f0ee",
                    textDecoration: t.done ? "line-through" : "none",
                  }}
                >
                  {t.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quote */}
      <div
        className="rounded-xl p-5"
        style={{ background: "#2a1f06", border: "1px solid #f5a623" }}
      >
        <p className="font-bold text-base" style={{ color: "#f5a623" }}>
          "{quote}"
        </p>
      </div>
    </div>
  );
}
