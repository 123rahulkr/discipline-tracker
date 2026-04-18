export default function StatCard({ label, value, color = "#f5a623" }) {
  return (
    <div
      className="rounded-xl p-4"
      style={{ background: "#1a1a1e", border: "1px solid #2a2a32" }}
    >
      <div
        className="text-xs font-mono-timer uppercase tracking-widest mb-1"
        style={{ color: "#606068" }}
      >
        {label}
      </div>
      <div className="text-3xl font-extrabold tracking-tight" style={{ color }}>
        {value}
      </div>
    </div>
  );
}
