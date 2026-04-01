import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";

const Dashboard = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="flex w-80 flex-col border-r border-slate-200 bg-white">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <h1 className="text-lg font-bold text-slate-800 tracking-tight">
              Track Your Journey
            </h1>
          </div>
        </div>

        <nav className="flex-1 p-5 space-y-1">
          <button className="w-full rounded-xl bg-slate-100 px-3 py-3 text-sm font-medium text-slate-900">
            Dashboard
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
              Status
            </p>
            <p className="text-xs text-slate-600">
              You're on a 5-day streak. Keep it going!
            </p>
          </div>
        </div>
      </aside>

      <main className="flex flex-1 flex-col overflow-hidden">
        <header className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-8 py-5">
          <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
            Goal: 75%
          </span>
        </header>

        <div className="grid flex-1 grid-cols-3 gap-6 overflow-hidden p-8">
          <div className="col-span-2 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="shrink-0 border-b border-slate-100 bg-slate-50 px-8 py-5">
              <h3 className="font-bold text-slate-700">Active Habits</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              <HabitList />
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-8">
            <h3 className="mb-6 shrink-0 font-bold text-slate-700">
              Add Habit
            </h3>

            <div className="overflow-y-auto">
              <HabitForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
