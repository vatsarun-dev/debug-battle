import { useHabit } from "../context/HabitContext";
import HabitItem from "./HabitItem";

const HabitList = () => {
  const { habits, showAll, setShowAll } = useHabit();

  const today = new Date().toISOString().split("T")[0];
  const completedToday = habits.filter((habit) =>
    habit.completedDates.includes(today),
  ).length;

  const progressPercent =
    habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  const categoryCounts = habits.reduce((acc, habit) => {
    const category = habit.category || "General";
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  const mainFocus =
    Object.keys(categoryCounts).length > 0
      ? Object.keys(categoryCounts).reduce((a, b) =>
          categoryCounts[a] >= categoryCounts[b] ? a : b,
        )
      : "None";

  if (habits.length === 0) {
    return (
      <div className="flex h-full min-h-[560px] items-center justify-center">
        <div className="w-full max-w-[560px] rounded-2xl border border-slate-200 bg-slate-50 px-8 py-12 text-center">
          <h3 className="text-2xl font-semibold text-slate-800">No habits yet</h3>
          <p className="mt-3 text-lg text-slate-500">
            Start your journey by adding a new habit above.
          </p>
        </div>
      </div>
    );
  }

  const visibleHabits = showAll ? habits : habits.slice(0, 3);
  const mediumCount = habits.filter(
    (habit) => (habit.priority || "Medium") === "High",
  ).length;

  return (
    <div className="mx-auto mt-2 max-w-[760px] space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_14px_rgba(15,23,42,0.06)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
              Daily Progress
            </p>
            <h3 className="mt-1 text-[20px] font-semibold text-slate-800">
              Keep going
            </h3>
          </div>
          <p className="pt-6 text-[20px] font-medium text-slate-800">
            {completedToday} / {habits.length}
          </p>
        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
              Focus
            </p>
            <p className="mt-1 text-[20px] font-semibold text-slate-800">
              {mainFocus}
            </p>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
              Priority
            </p>
            <p className="mt-1 text-[20px] font-semibold text-slate-800">
              {mediumCount} High Tasks
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-lg font-medium uppercase tracking-wide text-slate-500">
          Your Routine
        </h3>

        <div className="space-y-4">
          {visibleHabits.map((habit) => (
            <HabitItem key={habit.id} habit={habit} />
          ))}
        </div>
      </div>

      {habits.length > 3 && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
        >
          {showAll ? "Show Less" : "Show All"}
        </button>
      )}
    </div>
  );
};

export default HabitList;
