import { useState } from "react";
import { useHabit } from "../context/HabitContext";

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();
  const today = new Date().toISOString().split("T")[0];

  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: habit.name,
    goalValue: habit.goalValue,
    unit: habit.unit || "Minutes",
    startDate: habit.startDate || today,
    category: habit.category || "General",
    motivation: habit.motivation || "",
    priority: habit.priority || "Medium",
  });

  const isDoneToday = habit.completedDates.includes(today);
  const streak = getStreak(habit.completedDates);

  const priorityTone = {
    Low: "bg-sky-50 text-sky-600",
    Medium: "bg-amber-50 text-amber-500",
    High: "bg-rose-50 text-rose-500",
  };

  const handleSave = () => {
    updateHabit(habit.id, {
      ...habit,
      name: editData.name.trim(),
      goalValue: Number(editData.goalValue) || 1,
      unit: editData.unit,
      startDate: editData.startDate,
      category: editData.category.trim() || "General",
      motivation: editData.motivation.trim(),
      priority: editData.priority,
    });
    setEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: habit.name,
      goalValue: habit.goalValue,
      unit: habit.unit || "Minutes",
      startDate: habit.startDate || today,
      category: habit.category || "General",
      motivation: habit.motivation || "",
      priority: habit.priority || "Medium",
    });
    setEditing(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_14px_rgba(15,23,42,0.06)]">
      {editing ? (
        <div className="space-y-3">
          <input
            value={editData.name}
            onChange={(e) =>
              setEditData((prev) => ({ ...prev, name: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            placeholder="Habit name"
          />

          <input
            type="number"
            min="1"
            value={editData.goalValue}
            onChange={(e) =>
              setEditData((prev) => ({ ...prev, goalValue: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            placeholder="Goal value"
          />

          <div className="grid grid-cols-2 gap-3">
            <select
              value={editData.unit}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, unit: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            >
              <option>Minutes</option>
              <option>Hours</option>
              <option>Pages</option>
              <option>Glasses</option>
              <option>Times</option>
            </select>

            <input
              type="date"
              value={editData.startDate}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, startDate: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <input
            value={editData.category}
            onChange={(e) =>
              setEditData((prev) => ({ ...prev, category: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            placeholder="Category"
          />

          <textarea
            value={editData.motivation}
            onChange={(e) =>
              setEditData((prev) => ({ ...prev, motivation: e.target.value }))
            }
            rows={3}
            className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            placeholder="Motivation"
          />

          <div className="flex gap-4 text-sm text-slate-700">
            {["Low", "Medium", "High"].map((level) => (
              <label key={level} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`priority-${habit.id}`}
                  checked={editData.priority === level}
                  onChange={() =>
                    setEditData((prev) => ({ ...prev, priority: level }))
                  }
                />
                <span>{level}</span>
              </label>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white"
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-indigo-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                  {habit.category || "General"}
                </span>
                <span
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                    priorityTone[habit.priority] || priorityTone.Medium
                  }`}
                >
                  {habit.priority || "Medium"}
                </span>
              </div>

              <h3 className="text-[22px] font-semibold text-slate-800">
                {habit.name}
              </h3>

              {habit.motivation && (
                <p className="max-w-xl text-sm text-slate-500">{habit.motivation}</p>
              )}
            </div>

            <div className="min-w-[70px] text-right">
              <p className="text-3xl font-semibold leading-none text-slate-900">
                {streak}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                Streak
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Goal
                </p>
                <p className="mt-1 text-lg font-medium text-slate-800">
                  {habit.goalValue} {String(habit.unit || "Minutes").toLowerCase()}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-[15px]">
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="font-medium text-slate-700 transition hover:text-slate-900"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteHabit(habit.id)}
                  className="font-medium text-slate-700 transition hover:text-red-600"
                >
                  Delete
                </button>

                <button
                  type="button"
                  onClick={() => toggleHabit(habit.id)}
                  className={`rounded-lg px-5 py-3 text-sm font-semibold text-white transition ${
                    isDoneToday
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-indigo-600 hover:bg-indigo-700"
                  }`}
                >
                  {isDoneToday ? "Completed" : "Complete"}
                </button>
              </div>
            </div>
          </div>

          <div className="hidden flex-wrap gap-2">
            <button
              type="button"
              onClick={() => toggleHabit(habit.id)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold text-white ${
                isDoneToday ? "bg-emerald-600" : "bg-slate-700"
              }`}
            >
              {isDoneToday ? "Completed Today" : "Mark Complete"}
            </button>

            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => deleteHabit(habit.id)}
              className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitItem;
