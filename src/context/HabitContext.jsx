import { createContext, useContext, useState } from "react";

const HabitContext = createContext(null);

const getToday = () => new Date().toISOString().split("T")[0];

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const addHabit = (habit) => {
    const newHabit = {
      id: habit.id ?? Date.now(),
      name: habit.name?.trim() ?? "",
      goalValue: Number(habit.goalValue) || 1,
      unit: habit.unit || "mins",
      startDate: habit.startDate || getToday(),
      category: habit.category?.trim() || "General",
      motivation: habit.motivation?.trim() || "",
      priority: habit.priority || "Medium",
      completedDates: [],
      createdAt: new Date().toISOString(),
      completed: false,
      currentProgress: 0,
      ...habit,
    };

    setHabits((prev) => [...prev, newHabit]);
  };

  const toggleHabit = (id) => {
    const today = getToday();

    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;

        const completedDates = Array.isArray(habit.completedDates)
          ? habit.completedDates
          : [];
        const alreadyDone = completedDates.includes(today);

        return {
          ...habit,
          completedDates: alreadyDone
            ? completedDates.filter((date) => date !== today)
            : [...completedDates, today],
        };
      }),
    );
  };

  const getStreak = (completedDates = []) => {
    const normalizedDates = new Set(completedDates);
    let streak = 0;
    const currentDate = new Date();

    while (true) {
      const dateStr = currentDate.toISOString().split("T")[0];

      if (!normalizedDates.has(dateStr)) {
        break;
      }

      streak += 1;
      currentDate.setDate(currentDate.getDate() - 1);
    }

    return streak;
  };

  const updateHabit = (id, data) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              ...data,
              id: habit.id,
              completedDates: data.completedDates ?? habit.completedDates,
            }
          : habit,
      ),
    );
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        addHabit,
        toggleHabit,
        updateHabit,
        deleteHabit,
        getStreak,
        showAll,
        setShowAll,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useHabit = () => useContext(HabitContext);
