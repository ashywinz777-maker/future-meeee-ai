// lib/db.ts — Simple LocalStorage-based DB for Daily Logs
// In a real app, this would be a database like PostgreSQL/Prisma

export interface DailyLog {
    id: string;
    date: string; // ISO YYYY-MM-DD
    weight: number;
    caloriesConsumed: number;
    caloriesBurned: number;
    workoutMinutes: number;
    sleepHours: number;
    learningHours: number;
    skillPracticed: string;
    moneySaved: number;
    moneySpent: number;
    createdAt: string;
}

const STORAGE_KEY = "futureme_daily_logs";

export const db = {
    saveLog: (log: Omit<DailyLog, "id" | "createdAt" | "date"> & { date?: string }) => {
        const logs = db.getLogs();
        const date = log.date || new Date().toISOString().split('T')[0];

        // Remove existing log for same date if any (overwrite)
        const filtered = logs.filter(l => l.date !== date);

        const newLog: DailyLog = {
            ...log,
            id: Math.random().toString(36).substr(2, 9),
            date,
            createdAt: new Date().toISOString()
        };

        const updated = [...filtered, newLog].sort((a, b) => b.date.localeCompare(a.date));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return newLog;
    },

    getLogs: (): DailyLog[] => {
        if (typeof window === "undefined") return [];
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    },

    getLatestLog: (): DailyLog | null => {
        const logs = db.getLogs();
        return logs.length > 0 ? logs[0] : null;
    },

    getWeeklySummary: () => {
        const logs = db.getLogs().slice(0, 7);
        if (logs.length === 0) return null;

        const total = logs.reduce((acc, curr) => ({
            calories: acc.calories + curr.caloriesConsumed,
            workouts: acc.workouts + (curr.workoutMinutes > 0 ? 1 : 0),
            learning: acc.learning + curr.learningHours,
            savings: acc.savings + curr.moneySaved,
        }), { calories: 0, workouts: 0, learning: 0, savings: 0 });

        return {
            avgCalories: Math.round(total.calories / logs.length),
            totalWorkouts: total.workouts,
            learningHours: total.learning,
            totalSavings: total.savings,
            weightChange: logs.length > 1 ? (logs[0].weight - logs[logs.length - 1].weight).toFixed(1) : "0.0"
        };
    },

    getMonthlySummary: () => {
        const logs = db.getLogs().slice(0, 30);
        if (logs.length === 0) return null;

        const total = logs.reduce((acc, curr) => ({
            workouts: acc.workouts + (curr.workoutMinutes > 0 ? 1 : 0),
            learning: acc.learning + curr.learningHours,
            savings: acc.savings + curr.moneySaved,
            calories: acc.calories + curr.caloriesConsumed,
        }), { workouts: 0, learning: 0, savings: 0, calories: 0 });

        return {
            totalWorkouts: total.workouts,
            learningHours: total.learning,
            totalSavings: total.savings,
            totalCalories: total.calories,
            weightChange: logs.length > 1 ? (logs[0].weight - logs[logs.length - 1].weight).toFixed(1) : "0.0"
        };
    }
};
