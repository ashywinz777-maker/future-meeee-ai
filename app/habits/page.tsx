"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import {
    Flame, Moon, Dumbbell, BookOpen,
    IndianRupee, Plus, History, Scale,
    ChefHat, Zap, Clock, Save, CheckCircle2,
    TrendingDown, TrendingUp
} from "lucide-react";
import { db, DailyLog } from "@/lib/db";

const TABS = [
    { id: 'log', label: 'Daily Log', icon: Plus },
    { id: 'history', label: 'History', icon: History }
];

export default function HabitsPage() {
    const [activeTab, setActiveTab] = useState('log');
    const [logs, setLogs] = useState<DailyLog[]>([]);
    const [showSuccess, setShowSuccess] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        weight: 70,
        caloriesConsumed: 2200,
        caloriesBurned: 500,
        workoutMinutes: 45,
        sleepHours: 7,
        learningHours: 2,
        skillPracticed: "",
        moneySaved: 500,
        moneySpent: 200
    });

    useEffect(() => {
        setLogs(db.getLogs());
        const latest = db.getLatestLog();
        if (latest) {
            setFormData({
                weight: latest.weight,
                caloriesConsumed: latest.caloriesConsumed,
                caloriesBurned: latest.caloriesBurned,
                workoutMinutes: latest.workoutMinutes,
                sleepHours: latest.sleepHours,
                learningHours: latest.learningHours,
                skillPracticed: latest.skillPracticed,
                moneySaved: latest.moneySaved,
                moneySpent: latest.moneySpent
            });
        }
    }, []);

    const handleSave = () => {
        db.saveLog(formData);
        setLogs(db.getLogs());
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const netCalories = formData.caloriesConsumed - formData.caloriesBurned;
    const isDeficit = netCalories < 2000; // Simplified threshold for insight

    return (
        <AppLayout>
            <div className="p-8 max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                            <Flame className="text-orange-500" size={32} />
                            Daily Optimization Log
                        </h1>
                        <p className="text-muted-foreground mt-2 text-lg">
                            Precisely track your habits to architect your future self.
                        </p>
                    </div>

                    <div className="flex bg-secondary/50 p-1 rounded-xl border border-border">
                        {TABS.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === tab.id
                                    ? 'bg-accent text-white shadow-lg'
                                    : 'text-muted-foreground hover:text-white'
                                    }`}
                            >
                                <tab.icon size={16} />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'log' ? (
                        <motion.div
                            key="log"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                        >
                            {/* Form Column */}
                            <div className="lg:col-span-8 space-y-6">
                                {/* Success Toast Integration (Inline) */}
                                {showSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-positive/10 border border-positive/30 p-4 rounded-2xl flex items-center gap-3 text-positive font-bold text-sm"
                                    >
                                        <CheckCircle2 size={20} />
                                        Your daily data has been saved successfully.
                                    </motion.div>
                                )}

                                {/* Health Section */}
                                <div className="saas-card space-y-8">
                                    <div className="flex items-center gap-3 border-b border-border pb-4">
                                        <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                                            <Scale size={20} />
                                        </div>
                                        <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white">Daily Health Log</h3>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-end">
                                                <label className="text-xs font-bold text-muted-foreground uppercase">Weight (kg)</label>
                                                <span className="text-2xl font-display font-bold text-white">{formData.weight}<span className="text-sm font-normal text-muted-foreground ml-1">kg</span></span>
                                            </div>
                                            <input type="range" min={40} max={150} step={0.1} value={formData.weight}
                                                onChange={e => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
                                                className="w-full accent-emerald-500" />
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-end">
                                                <label className="text-xs font-bold text-muted-foreground uppercase">Sleep Hours</label>
                                                <span className="text-2xl font-display font-bold text-white">{formData.sleepHours}<span className="text-sm font-normal text-muted-foreground ml-1">hrs</span></span>
                                            </div>
                                            <input type="range" min={3} max={12} step={0.5} value={formData.sleepHours}
                                                onChange={e => setFormData({ ...formData, sleepHours: parseFloat(e.target.value) })}
                                                className="w-full accent-indigo-500" />
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-end">
                                                <label className="text-xs font-bold text-muted-foreground uppercase">Calories Consumed</label>
                                                <span className="text-2xl font-display font-bold text-white">{formData.caloriesConsumed}</span>
                                            </div>
                                            <input type="range" min={1000} max={5000} step={50} value={formData.caloriesConsumed}
                                                onChange={e => setFormData({ ...formData, caloriesConsumed: parseInt(e.target.value) })}
                                                className="w-full accent-orange-500" />
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-end">
                                                <label className="text-xs font-bold text-muted-foreground uppercase">Calories Burned</label>
                                                <span className="text-2xl font-display font-bold text-white">{formData.caloriesBurned}</span>
                                            </div>
                                            <input type="range" min={0} max={2000} step={50} value={formData.caloriesBurned}
                                                onChange={e => setFormData({ ...formData, caloriesBurned: parseInt(e.target.value) })}
                                                className="w-full accent-red-500" />
                                        </div>

                                        <div className="space-y-4 md:col-span-2">
                                            <div className="flex justify-between items-end">
                                                <label className="text-xs font-bold text-muted-foreground uppercase">Workout Minutes</label>
                                                <span className="text-2xl font-display font-bold text-white">{formData.workoutMinutes}<span className="text-sm font-normal text-muted-foreground ml-1">min</span></span>
                                            </div>
                                            <input type="range" min={0} max={180} step={5} value={formData.workoutMinutes}
                                                onChange={e => setFormData({ ...formData, workoutMinutes: parseInt(e.target.value) })}
                                                className="w-full accent-emerald-400" />
                                        </div>
                                    </div>
                                </div>

                                {/* Career & Finance Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Career */}
                                    <div className="saas-card space-y-6">
                                        <div className="flex items-center gap-3 border-b border-border pb-4">
                                            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
                                                <BookOpen size={20} />
                                            </div>
                                            <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">Daily Career Log</h3>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-xs font-bold text-muted-foreground uppercase">Skill Practiced</label>
                                            <input
                                                type="text"
                                                value={formData.skillPracticed}
                                                onChange={e => setFormData({ ...formData, skillPracticed: e.target.value })}
                                                placeholder="e.g. System Design, React"
                                                className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent"
                                            />
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-end">
                                                <label className="text-xs font-bold text-muted-foreground uppercase">Learning Hours</label>
                                                <span className="text-xl font-display font-bold text-white">{formData.learningHours}h</span>
                                            </div>
                                            <input type="range" min={0} max={12} step={0.5} value={formData.learningHours}
                                                onChange={e => setFormData({ ...formData, learningHours: parseFloat(e.target.value) })}
                                                className="w-full accent-amber-500" />
                                        </div>
                                    </div>

                                    {/* Finance */}
                                    <div className="saas-card space-y-6">
                                        <div className="flex items-center gap-3 border-b border-border pb-4">
                                            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-500">
                                                <IndianRupee size={20} />
                                            </div>
                                            <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">Daily Finance Log</h3>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-end">
                                                <label className="text-xs font-bold text-muted-foreground uppercase">Money Saved</label>
                                                <span className="text-xl font-display font-bold text-emerald-400">₹{formData.moneySaved}</span>
                                            </div>
                                            <input type="range" min={0} max={5000} step={100} value={formData.moneySaved}
                                                onChange={e => setFormData({ ...formData, moneySaved: parseInt(e.target.value) })}
                                                className="w-full accent-emerald-500" />
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-end">
                                                <label className="text-xs font-bold text-muted-foreground uppercase">Money Spent</label>
                                                <span className="text-xl font-display font-bold text-red-400">₹{formData.moneySpent}</span>
                                            </div>
                                            <input type="range" min={0} max={5000} step={100} value={formData.moneySpent}
                                                onChange={e => setFormData({ ...formData, moneySpent: parseInt(e.target.value) })}
                                                className="w-full accent-red-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Column: Insights & Actions */}
                            <div className="lg:col-span-4 space-y-6">
                                <button
                                    onClick={handleSave}
                                    className="w-full py-6 bg-accent hover:bg-accent/90 text-white rounded-2xl font-bold text-xl shadow-xl shadow-accent/20 flex items-center justify-center gap-3 transition-all hover:scale-[1.02]"
                                >
                                    <Save size={24} />
                                    SAVE TODAY'S DATA
                                </button>

                                <div className="saas-card space-y-6">
                                    <h4 className="font-display font-bold text-white uppercase tracking-widest text-xs flex items-center gap-2">
                                        <Zap size={14} className="text-accent" />
                                        Real-time Analysis
                                    </h4>

                                    <div className="p-5 rounded-2xl bg-secondary/30 border border-border">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className={`p-3 rounded-xl ${isDeficit ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                                                {isDeficit ? <TrendingDown size={24} /> : <TrendingUp size={24} />}
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-muted-foreground uppercase">Net Calories</div>
                                                <div className="text-2xl font-display font-bold text-white">{netCalories}</div>
                                            </div>
                                        </div>

                                        <p className="text-sm text-muted-foreground italic leading-relaxed">
                                            {isDeficit
                                                ? "If this calorie deficit continues, your weight may decrease by ~1 kg in one month."
                                                : "You are currently in a caloric surplus. Maintain activity levels to avoid long-term weight gain."
                                            }
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <Clock size={14} /> Streak
                                            </div>
                                            <span className="text-sm font-bold text-white">4 Days</span>
                                        </div>
                                        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <IndianRupee size={14} /> Daily Budget
                                            </div>
                                            <span className="text-sm font-bold text-white">₹800 Left</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="history"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="saas-card overflow-hidden"
                        >
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-border bg-secondary/30 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                                            <th className="px-6 py-4">Date</th>
                                            <th className="px-6 py-4">Weight</th>
                                            <th className="px-6 py-4">Calories In</th>
                                            <th className="px-6 py-4">Workout</th>
                                            <th className="px-6 py-4">Learning</th>
                                            <th className="px-6 py-4">Saved</th>
                                            <th className="px-6 py-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {logs.map((log) => (
                                            <tr key={log.id} className="hover:bg-white/5 transition-colors group">
                                                <td className="px-6 py-5 font-medium text-white">{log.date}</td>
                                                <td className="px-6 py-5 text-muted-foreground">{log.weight}kg</td>
                                                <td className="px-6 py-5 text-muted-foreground">{log.caloriesConsumed} kcal</td>
                                                <td className="px-6 py-5 text-muted-foreground">{log.workoutMinutes} min</td>
                                                <td className="px-6 py-5 text-muted-foreground">{log.learningHours}h</td>
                                                <td className="px-6 py-5 text-emerald-400 font-bold">₹{log.moneySaved}</td>
                                                <td className="px-6 py-5 text-right">
                                                    <button className="text-muted-foreground hover:text-white transition-all opacity-0 group-hover:opacity-100 uppercase text-[10px] font-bold tracking-widest">
                                                        View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {logs.length === 0 && (
                                            <tr>
                                                <td colSpan={7} className="px-6 py-20 text-center text-muted-foreground">
                                                    No history logs found. Start by saving today's data!
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </AppLayout>
    );
}
