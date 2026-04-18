import { AppProvider, useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import NoFap from "./pages/NoFap";
import Study from "./pages/Study";
import Workout from "./pages/Workout";
import Walking from "./pages/Walking";
import Timetable from "./pages/Timetable";
import Checklist from "./pages/Checklist";

function PageRenderer() {
  const { activePage } = useApp();
  const pages = {
    dashboard: <Dashboard />,
    nofap: <NoFap />,
    study: <Study />,
    workout: <Workout />,
    walk: <Walking />,
    timetable: <Timetable />,
    checklist: <Checklist />,
  };
  return pages[activePage] || <Dashboard />;
}

export default function App() {
  return (
    <AppProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <main
          className="ml-52 flex-1 p-8 min-h-screen"
          style={{ background: "#0d0d0f" }}
        >
          <PageRenderer />
        </main>
      </div>
    </AppProvider>
  );
}
