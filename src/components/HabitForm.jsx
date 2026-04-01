import { useForm } from "react-hook-form";
import { useHabit } from "../context/HabitContext";

const today = new Date().toISOString().split("T")[0];

const HabitForm = () => {
  const { addHabit } = useHabit();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      goalValue: "",
      unit: "Minutes",
      startDate: today,
      category: "Mindset",
      motivation: "",
      priority: "Medium",
    },
  });

  const onCommit = (values) => {
    addHabit({
      id: crypto.randomUUID(),
      name: values.name.trim(),
      goalValue: Number(values.goalValue),
      unit: values.unit,
      startDate: values.startDate,
      category: values.category,
      motivation: values.motivation.trim(),
      priority: values.priority,
    });

    reset();
  };

  return (
    <form onSubmit={handleSubmit(onCommit)} className="space-y-5">
      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">Habit Name</label>
        <input
          {...register("name", { required: "Habit name is required" })}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500"
          placeholder="e.g. Morning Exercise"
        />
        {errors.name && (
          <p className="text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Daily Goal
          </label>
          <input
            type="number"
            min="1"
            placeholder="30"
            {...register("goalValue", {
              required: "Goal value is required",
              min: { value: 1, message: "Goal must be at least 1" },
              valueAsNumber: true,
            })}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500"
          />
          {errors.goalValue && (
            <p className="text-xs text-red-500">{errors.goalValue.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">Unit</label>
          <select
            {...register("unit")}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500"
          >
            <option>Minutes</option>
            <option>Hours</option>
            <option>Pages</option>
            <option>Glasses</option>
            <option>Times</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Start Date
          </label>
          <input
            type="date"
            {...register("startDate")}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">Category</label>
          <select
            {...register("category")}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500"
          >
            <option>Mindset</option>
            <option>Health</option>
            <option>Fitness</option>
            <option>Learning</option>
            <option>Productivity</option>
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">Motivation</label>
        <textarea
          {...register("motivation")}
          rows={3}
          className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500"
          placeholder="Why is this important to you?"
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-700">Priority Level</p>
        <div className="flex items-center justify-between gap-3 text-sm text-slate-700">
          {["Low", "Medium", "High"].map((level) => (
            <label key={level} className="flex items-center gap-2">
              <input
                type="radio"
                value={level}
                {...register("priority")}
                className="h-5 w-5 accent-purple-500"
              />
              <span>{level}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-base font-semibold text-white transition hover:opacity-95"
      >
        Create Habit
      </button>
    </form>
  );
};

export default HabitForm;
