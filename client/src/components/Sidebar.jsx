import { useApp } from "../context/AppContext";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "◉" },
  { id: "nofap", label: "NoFap", icon: "🔥" },
  { id: "study", label: "Study", icon: "📚" },
  { id: "workout", label: "Workout", icon: "🏋️" },
  { id: "walk", label: "Walking", icon: "🚶" },
  { id: "timetable", label: "Timetable", icon: "📅" },
  { id: "checklist", label: "Checklist", icon: "✅" },
];

export default function Sidebar() {
  const { activePage, setActivePage } = useApp();

  return (
    <aside
      className="fixed top-0 left-0 h-screen w-52 flex flex-col"
      style={{ background: "#141416", borderRight: "1px solid #2a2a32" }}
    >
      {/* Logo */}
      <div className="p-5" style={{ borderBottom: "1px solid #2a2a32" }}>
        <div
          className="text-lg font-extrabold tracking-tight"
          style={{ color: "#f5a623" }}
        >
          DISCIPLINE
        </div>
        <div
          className="text-xs mt-1 font-mono-timer"
          style={{ color: "#606068" }}
        >
          // personal OS
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex flex-col mt-3">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className="flex items-center gap-3 px-5 py-3 text-sm font-semibold text-left transition-all"
              style={{
                background: isActive ? "#2a1f06" : "transparent",
                color: isActive ? "#f5a623" : "#a0a0a8",
                borderLeft: isActive
                  ? "2px solid #f5a623"
                  : "2px solid transparent",
              }}
            >
              <span className="w-5 text-center">{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
