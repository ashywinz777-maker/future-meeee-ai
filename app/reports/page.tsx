"use client";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { BarChart2, TrendingUp, Moon, Dumbbell, BookOpen, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";

const WEEKLY_DATA = [
    { day: "Mon", sleep: 7.5, calories: 2100, study: 2, spending: 40 },
    { day: "Tue", sleep: 6.8, calories: 2400, study: 1, spending: 20 },
    { day: "Wed", sleep: 7.2, calories: 2200, study: 3, spending: 15 },
    { day: "Thu", sleep: 6.5, calories: 1900, study: 2, spending: 60 },
    { day: "Fri", sleep: 5.9, calories: 2800, study: 0, spending: 120 },
    { day: "Sat", sleep: 8.5, calories: 2300, study: 4, spending: 80 },
    { day: "Sun", sleep: 8.0, calories: 2100, study: 1, spending: 30 },
];

const MONTHLY_HEALTH = [
    { week: "Wk 1", score: 68 },
    { week: "Wk 2", score: 71 },
    { week: "Wk 3", score: 70 },
    { week: "Wk 4", score: 74 },
];

const INSIGHTS = [
    { type: "warning", icon: "⚠️", text: "Your sleep dropped below 6 hours twice this week. If this continues for 3 months, your health score may decline by 10%." },
    { type: "success", icon: "✅", text: "You exercised 4 days this week — up from 2 last week. Keep it up! Your fitness score is trending upward." },
    { type: "info", icon: "💡", text: "Your Friday spending ($120) is consistently your highest day. Consider setting a daily budget cap." },
    { type: "warning", icon: "📚", text: "Learning hours dropped to 0 on Friday. Consistent daily study (even 30 min) compounds dramatically over time." },
];

export default function ReportsPage() {
    const avgSleep = (WEEKLY_DATA.reduce((s, d) => s + d.sleep, 0) / 7).toFixed(1);
    const avgCalories = Math.round(WEEKLY_DATA.reduce((s, d) => s + d.calories, 0) / 7);
    const totalStudy = WEEKLY_DATA.reduce((s, d) => s + d.study, 0);
    const totalSpend = WEEKLY_DATA.reduce((s, d) => s + d.spending, 0);

    return (
        <AppLayout>
            <div className="p-6 space-y-6 max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                        <BarChart2 className="text-purple-400" size={26} /> Weekly & Monthly Reports
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">AI-generated analysis of your habit patterns and long-term trajectory</p>
                </motion.div>

                {/* Weekly Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: "Avg Sleep", value: `${avgSleep}h`, icon: Moon, color: "#6366f1", sub: avgSleep >= "7" ? "On target ✓" : "Below target ⚠" },
                        { label: "Avg Calories", value: avgCalories, icon: "🍽️", color: "#f59e0b", sub: avgCalories < 2200 ? "Good balance" : "Slight surplus" },
                        { label: "Study Hours", value: `${totalStudy}h`, icon: BookOpen, color: "#8b5cf6", sub: `${(totalStudy / 7).toFixed(1)}hr/day avg` },
                        { label: "Total Spending", value: `$${totalSpend}`, icon: DollarSign, color: "#10b981", sub: `$${(totalSpend / 7).toFixed(0)}/day avg` },
                    ].map((c, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                            className="glass rounded-2xl p-4 border border-white/5">
                            <div className="flex items-center gap-2 mb-2">
                                {typeof c.icon === "string" ? (
                                    <span className="text-xl">{c.icon}</span>
                                ) : (
                                    <c.icon size={16} style={{ color: c.color }} />
                                )}
                                <span className="text-xs text-slate-400">{c.label}</span>
                            </div>
                            <div className="text-2xl font-display font-bold" style={{ color: c.color }}>{c.value}</div>
                            <div className="text-xs text-slate-500 mt-1">{c.sub}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Sleep chart */}
                    <div className="glass rounded-2xl p-5 border border-white/5">
                        <h3 className="font-display font-semibold text-white mb-4">Sleep Pattern (7 days)</h3>
                        <ResponsiveContainer width="100%" height={180}>
                            <BarChart data={WEEKLY_DATA}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 10]} />
                                <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 12, color: '#f1f5f9' }} />
                                <Bar dataKey="sleep" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                {/* Target line workaround using reference */}
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Monthly health score */}
                    <div className="glass rounded-2xl p-5 border border-white/5">
                        <h3 className="font-display font-semibold text-white mb-4">Monthly Health Score Trend</h3>
                        <ResponsiveContainer width="100%" height={180}>
                            <LineChart data={MONTHLY_HEALTH}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="week" stroke="#64748b" tick={{ fontSize: 11 }} />
                                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[50, 100]} />
                                <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 12, color: '#f1f5f9' }} />
                                <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2.5} dot={{ r: 5, fill: '#10b981' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Spending */}
                    <div className="glass rounded-2xl p-5 border border-white/5">
                        <h3 className="font-display font-semibold text-white mb-4">Daily Spending ($)</h3>
                        <ResponsiveContainer width="100%" height={180}>
                            <BarChart data={WEEKLY_DATA}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                                <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 12, color: '#f1f5f9' }} />
                                <Bar dataKey="spending" fill="#10b981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Study hours */}
                    <div className="glass rounded-2xl p-5 border border-white/5">
                        <h3 className="font-display font-semibold text-white mb-4">Study Hours Per Day</h3>
                        <ResponsiveContainer width="100%" height={180}>
                            <BarChart data={WEEKLY_DATA}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                                <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 12, color: '#f1f5f9' }} />
                                <Bar dataKey="study" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Insights */}
                <div className="glass rounded-2xl p-6 border border-white/5">
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingUp size={18} className="text-indigo-400" />
                        <h3 className="font-display font-semibold text-white">AI-Generated Insights</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {INSIGHTS.map((ins, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`flex items-start gap-3 px-4 py-3 rounded-xl border ${ins.type === 'warning' ? 'bg-amber-500/10 border-amber-500/20' :
                                        ins.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20' :
                                            'bg-indigo-500/10 border-indigo-500/20'
                                    }`}
                            >
                                <span className="text-lg">{ins.icon}</span>
                                <p className="text-sm text-slate-300 leading-relaxed">{ins.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
