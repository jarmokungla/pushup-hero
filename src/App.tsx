import { Outlet, NavLink } from "react-router-dom";
import { ChartBarIcon, BellIcon, HomeIcon, CalendarIcon } from "@heroicons/react/24/outline";

export default function App() {
  return (
    <div className="min-h-full text-text">
      <header className="sticky top-0 z-10 backdrop-blur bg-black/20">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary/20 border border-primary/30 grid place-items-center">
              <span className="text-xl">💪</span>
            </div>
            <h1 className="font-semibold tracking-wide">Pushup Hero</h1>
          </div>
          <a
            href="#"
            className="hidden sm:inline-block text-sm text-muted hover:text-white transition-colors"
            target="_blank"
            rel="noreferrer"
          >
            v1.0
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-10 bg-card/90 backdrop-blur border-t border-white/10 sm:hidden">
        <div className="grid grid-cols-4 text-xs">
          <Tab to="/" icon={<HomeIcon className="h-6 w-6" />} label="Home" />
          <Tab to="/history" icon={<CalendarIcon className="h-6 w-6" />} label="History" />
          <Tab to="/progress" icon={<ChartBarIcon className="h-6 w-6" />} label="Progress" />
          <Tab to="/reminders" icon={<BellIcon className="h-6 w-6" />} label="Reminders" />
        </div>
      </nav>
      <div className="h-16 sm:hidden" />
    </div>
  );
}

function Tab({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        "flex flex-col items-center py-2 " +
        (isActive ? "text-white" : "text-muted hover:text-white")
      }
      end
    >
      {icon}
      <span className="mt-1">{label}</span>
    </NavLink>
  );
}
