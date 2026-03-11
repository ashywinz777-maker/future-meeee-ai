"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Trophy, Star, Flame, Zap, Lock } from "lucide-react";
import { LEVELS, getLevelInfo } from "@/lib/predictions";

const ACHIEVEMENTS = [
    { id: 1, name: "First Step", icon: "🌱", desc: "Log your first habit", xp: 25, unlocked: true, category: "Habits" },
    { id: 2, name: "Sleep Champion", icon: "😴", desc: "7+ hours sleep 7 days", xp: 100, unlocked: true, category: "Health" },
    { id: 3, name: "Iron Streak", icon: "🔥", desc: "7-day workout streak", xp: 150, unlocked: true, category: "Fitness" },
    { id: 4, name: "Wealth Builder", icon: "💎", desc: "Log savings for 30 days", xp: 200, unlocked: false, category: "Finance" },
    { id: 5, name: "Knowledge Seeker", icon: "🧠", desc: "Study 50 hours total", xp: 175, unlocked: false, category: "Career" },
    { id: 6, name: "Calorie Master", icon: "🥗", desc: "Stay in calorie range 14 days", xp: 120, unlocked: false, category: "Health" },
    { id: 7, name: "Future Visionary", icon: "🔮", desc: "Use Future Mirror 10 times", xp: 80, unlocked: true, category: "App" },
    { id: 8, name: "30-Day Warrior", icon: "⚔️", desc: "Complete a 30-day streak", xp: 500, unlocked: false, category: "Habits" },
    { id: 9, name: "Savings Milestone", icon: "🏦", desc: "Reach $10k savings goal", xp: 300, unlocked: false, category: "Finance" },
    { id: 10, name: "Top 10 Graduate", icon: "🎓", desc: "Reach Future Score 90+", xp: 1000, unlocked: false, category: "Master" },
];

const DAILY_MISSIONS = [
    { icon: "😴", label: "Log 7+ hours sleep", xp: 10, done: true },
    { icon: "💪", label: "Record a workout", xp: 20, done: false },
    { icon: "🍱", label: "Scan a meal", xp: 15, done: false },
    { icon: "📚", label: "Log 1+ study hour", xp: 15, done: true },
    { icon: "💰", label: "Update finances", xp: 10, done: false },
];

export default function AchievementsPage() {
    const xp = 450;
    const streak = 7;
    const { currentLevel, nextLevel, progress } = getLevelInfo(xp);
    const [filter, setFilter] = useState("All");

    const categories = ["All", "Habits", "Health", "Fitness", "Finance", "Career", "App", "Master"];
    const filtered = filter === "All" ? ACHIEVEMENTS : ACHIEVEMENTS.filter(a => a.category === filter);

    return (
        <AppLayout userXP={xp} userLevel={currentLevel.level}>
            <div className="p-6 space-y-6 max-w-6xl mx-auto">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                        <Trophy className="text-amber-400" size={26} /> Achievements & Gamification
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">XP system · Levels · Streaks · Daily Missions · Achievements</p>
                </motion.div>

                {/* Level Card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Level */}
                    <div className="glass rounded-2xl p-6 border border-amber-500/20 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent" />
                        <div className="relative">
                            <div className="text-5xl mb-2">⚡</div>
                            <div className="text-3xl font-display font-bold gradient-text-gold">Level {currentLevel.level}</div>
                            <div className="text-amber-400 font-medium mt-1">{currentLevel.name}</div>
                            <div className="mt-3 xp-bar">
                                <div className="xp-fill" style={{ width: `${progress}%` }} />
                            </div>
                            <div className="flex justify-between text-xs text-slate-500 mt-1.5">
                                <span>{xp} XP</span>
                                <span>{nextLevel.xpRequired} XP to L{currentLevel.level + 1}</span>
                            </div>
                        </div>
                    </div>

                    {/* Streak */}
                    <div className="glass rounded-2xl p-6 border border-orange-500/20 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent" />
                        <div className="relative">
                            <div className="text-5xl mb-2">🔥</div>
                            <div className="text-4xl font-display font-bold text-orange-400">{streak}</div>
                            <div className="text-orange-300 font-medium mt-1">Day Streak</div>
                            <div className="mt-3 text-xs text-slate-400">Next milestone: 14 days (+100 XP)</div>
                            <div className="flex justify-center gap-1.5 mt-3">
                                {Array.from({ length: 7 }, (_, i) => (
                                    <div key={i} className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${i < streak ? 'bg-orange-500/30 text-orange-400' : 'bg-white/5 text-slate-600'}`}>
                                        {i < streak ? "🔥" : "·"}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* XP Rewards Guide */}
                    <div className="glass rounded-2xl p-5 border border-white/5">
                        <h3 className="font-display font-semibold text-white text-sm mb-3 flex items-center gap-2"><Zap size={14} className="text-indigo-400" /> XP Rewards</h3>
                        <div className="space-y-2 text-xs">
                            {[
                                { action: "Log sleep", xp: "+10 XP", icon: "😴" },
                                { action: "Complete workout", xp: "+20 XP", icon: "💪" },
                                { action: "Log a meal", xp: "+15 XP", icon: "🍱" },
                                { action: "Study session", xp: "+15 XP", icon: "📚" },
                                { action: "7-day streak", xp: "+100 XP", icon: "🔥" },
                                { action: "30-day streak", xp: "+300 XP", icon: "⚡" },
                            ].map((r) => (
                                <div key={r.action} className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/5">
                                    <div className="flex items-center gap-2"><span>{r.icon}</span><span className="text-slate-300">{r.action}</span></div>
                                    <span className="text-indigo-400 font-bold">{r.xp}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Daily Missions */}
                <div className="glass rounded-2xl p-5 border border-white/5">
                    <h3 className="font-display font-semibold text-white mb-3 flex items-center gap-2"><Star size={16} className="text-amber-400" /> Daily Missions</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {DAILY_MISSIONS.map((m, i) => (
                            <div key={i} className={`p-4 rounded-xl text-center border transition-all ${m.done ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/10'}`}>
                                <div className="text-2xl mb-2">{m.icon}</div>
                                <div className={`text-xs font-medium mb-1 ${m.done ? 'text-emerald-300 line-through' : 'text-slate-300'}`}>{m.label}</div>
                                <div className={`text-xs font-bold ${m.done ? 'text-emerald-400' : 'text-indigo-400'}`}>{m.done ? "✓ Done" : `+${m.xp} XP`}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Level roadmap */}
                <div className="glass rounded-2xl p-5 border border-white/5">
                    <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2"><Star size={16} className="text-indigo-400" /> Level Roadmap</h3>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                        {LEVELS.map((l, i) => (
                            <div key={l.level} className="flex items-center gap-2 flex-shrink-0">
                                <div className={`flex flex-col items-center p-3 rounded-xl min-w-[80px] text-center border ${xp >= l.xpRequired ? 'bg-indigo-500/20 border-indigo-500/40' : 'bg-white/5 border-white/5'
                                    }`}>
                                    <div className={`text-xs font-bold ${xp >= l.xpRequired ? 'text-indigo-400' : 'text-slate-600'}`}>Lv.{l.level}</div>
                                    <div className={`text-xs mt-1 ${xp >= l.xpRequired ? 'text-white' : 'text-slate-500'}`}>{l.name}</div>
                                    <div className={`text-xs mt-1 ${xp >= l.xpRequired ? 'text-indigo-300' : 'text-slate-600'}`}>{l.xpRequired} XP</div>
                                </div>
                                {i < LEVELS.length - 1 && <div className={`w-4 h-0.5 flex-shrink-0 ${xp >= LEVELS[i + 1].xpRequired ? 'bg-indigo-500' : 'bg-slate-700'}`} />}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Achievements Grid */}
                <div>
                    {/* Category filter */}
                    <div className="flex gap-2 mb-4 flex-wrap">
                        {categories.map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter === c ? 'bg-indigo-500/20 border border-indigo-500/30 text-indigo-300' : 'glass-light text-slate-400 hover:text-white'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                        {filtered.map((a, i) => (
                            <motion.div
                                key={a.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className={`p-4 rounded-2xl text-center border relative overflow-hidden ${a.unlocked
                                        ? 'achievement-unlocked'
                                        : 'bg-white/3 border-white/5 opacity-50'
                                    }`}
                            >
                                {!a.unlocked && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl">
                                        <Lock size={18} className="text-slate-500" />
                                    </div>
                                )}
                                <div className="text-3xl mb-2">{a.icon}</div>
                                <div className={`text-xs font-bold mb-1 ${a.unlocked ? 'text-amber-300' : 'text-slate-500'}`}>{a.name}</div>
                                <div className={`text-xs mb-2 ${a.unlocked ? 'text-slate-400' : 'text-slate-600'}`}>{a.desc}</div>
                                <div className={`text-xs font-bold ${a.unlocked ? 'text-amber-400' : 'text-slate-600'}`}>+{a.xp} XP</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
