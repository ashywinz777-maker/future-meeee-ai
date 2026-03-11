"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Eye, TrendingUp, Heart, DollarSign, Briefcase, Star } from "lucide-react";
import { predictHealth, predictFinance, predictCareer, calcFutureScore } from "@/lib/predictions";

const baseHealth = { age: 25, height: 170, weight: 75, sleepHours: 6, exerciseDays: 2, dailyCalories: 2500, stressLevel: 7 };
const optHealth = { age: 25, height: 170, weight: 70, sleepHours: 8, exerciseDays: 5, dailyCalories: 2100, stressLevel: 4 };
const baseFinance = { income: 60000, savingsRate: 10, investments: 30000, expenses: 3500, debts: 15000, age: 25 };
const optFinance = { income: 60000, savingsRate: 30, investments: 80000, expenses: 2800, debts: 5000, age: 25 };
const baseCareer = { currentSalary: 60000, role: "Software Engineer", industry: "Tech", learningHours: 2, yearsExperience: 3, skills: ["JavaScript"] };
const optCareer = { currentSalary: 60000, role: "Software Engineer", industry: "Tech", learningHours: 10, yearsExperience: 3, skills: ["JavaScript", "System Design", "ML", "Cloud"] };

export default function FutureMirrorPage() {
    const [exercise, setExercise] = useState(2);
    const [savings, setSavings] = useState(10);
    const [learning, setLearning] = useState(2);

    // Dynamic custom inputs based on sliders
    const customBase = { ...baseHealth, exerciseDays: exercise };
    const customOpt = { ...optHealth, exerciseDays: Math.min(7, exercise + 3) };
    const customBaseF = { ...baseFinance, savingsRate: savings };
    const customOptF = { ...optFinance, savingsRate: Math.min(70, savings + 20) };
    const customBaseC = { ...baseCareer, learningHours: learning };
    const customOptC = { ...optCareer, learningHours: Math.min(40, learning + 8) };

    const currentH = predictHealth(customBase);
    const improvedH = predictHealth(customOpt);
    const currentF = predictFinance(customBaseF);
    const improvedF = predictFinance(customOptF);
    const currentC = predictCareer(customBaseC);
    const improvedC = predictCareer(customOptC);

    const currentFuture = calcFutureScore(currentH.healthScore, currentF.probabilityFI, currentC.promotionProbability);
    const improvedFuture = calcFutureScore(improvedH.healthScore, improvedF.probabilityFI, improvedC.promotionProbability);

    const metrics = [
        {
            label: "Health Score", icon: Heart, color: "#ef4444",
            current: `${currentH.healthScore}/100`, improved: `${improvedH.healthScore}/100`,
            currentNum: currentH.healthScore, improvedNum: improvedH.healthScore, max: 100,
        },
        {
            label: "Net Worth (10yr)", icon: DollarSign, color: "#10b981",
            current: `$${(currentF.netWorthIn10 / 1000).toFixed(0)}k`, improved: `$${(improvedF.netWorthIn10 / 1000).toFixed(0)}k`,
            currentNum: currentF.netWorthIn10, improvedNum: improvedF.netWorthIn10, max: improvedF.netWorthIn10,
        },
        {
            label: "Career Salary (10yr)", icon: Briefcase, color: "#f59e0b",
            current: `$${(currentC.salaryIn10 / 1000).toFixed(0)}k`, improved: `$${(improvedC.salaryIn10 / 1000).toFixed(0)}k`,
            currentNum: currentC.salaryIn10, improvedNum: improvedC.salaryIn10, max: improvedC.salaryIn10,
        },
        {
            label: "FI Age", icon: Star, color: "#8b5cf6",
            current: `Age ${currentF.fiAge}`, improved: `Age ${improvedF.fiAge}`,
            currentNum: 80 - currentF.fiAge, improvedNum: 80 - improvedF.fiAge, max: 80 - improvedF.fiAge,
        },
    ];

    return (
        <AppLayout>
            <div className="p-6 space-y-6 max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                        <Eye className="text-cyan-400" size={26} /> Future Mirror
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">See two futures side-by-side. Adjust sliders and watch your life change in real-time.</p>
                </motion.div>

                {/* Sliders */}
                <div className="glass rounded-2xl p-6 border border-indigo-500/20">
                    <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2"><TrendingUp size={16} className="text-indigo-400" /> Adjust Your Habits</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { label: "Exercise (days/week)", value: exercise, set: setExercise, min: 0, max: 7, color: "#ef4444" },
                            { label: "Savings Rate (%)", value: savings, set: setSavings, min: 0, max: 60, color: "#10b981" },
                            { label: "Learning (hours/week)", value: learning, set: setLearning, min: 0, max: 20, color: "#f59e0b" },
                        ].map((s) => (
                            <div key={s.label}>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm text-slate-300">{s.label}</span>
                                    <span className="text-sm font-bold" style={{ color: s.color }}>{s.value}</span>
                                </div>
                                <input type="range" min={s.min} max={s.max} value={s.value}
                                    onChange={(e) => s.set(Number(e.target.value))} className="w-full" style={{ accentColor: s.color }} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Two Futures Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Current Future */}
                    <div className="glass rounded-2xl p-6 border border-red-500/20 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500" />
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="font-display font-bold text-white text-lg">Current Path</h3>
                                <p className="text-xs text-slate-500">If you maintain current habits</p>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-display font-bold text-red-400">{currentFuture}</div>
                                <div className="text-xs text-slate-500">Future Score</div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {metrics.map((m) => (
                                <div key={m.label}>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <div className="flex items-center gap-2">
                                            <m.icon size={14} style={{ color: m.color }} />
                                            <span className="text-xs text-slate-400">{m.label}</span>
                                        </div>
                                        <span className="text-sm font-bold text-white">{m.current}</span>
                                    </div>
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            animate={{ width: `${Math.min(100, (m.currentNum / m.max) * 100)}%` }}
                                            transition={{ duration: 0.6, ease: "easeOut" }}
                                            className="h-full rounded-full"
                                            style={{ background: m.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Improved Future */}
                    <div className="glass rounded-2xl p-6 border border-emerald-500/20 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="font-display font-bold text-white text-lg">Optimized Future</h3>
                                <p className="text-xs text-slate-500">With improved habits</p>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-display font-bold text-emerald-400">{improvedFuture}</div>
                                <div className="text-xs text-slate-500">Future Score</div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {metrics.map((m) => (
                                <div key={m.label}>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <div className="flex items-center gap-2">
                                            <m.icon size={14} style={{ color: m.color }} />
                                            <span className="text-xs text-slate-400">{m.label}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-white">{m.improved}</span>
                                            <span className="text-xs text-emerald-400 font-bold">↑</span>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            animate={{ width: `${Math.min(100, (m.improvedNum / m.max) * 100)}%` }}
                                            transition={{ duration: 0.6, ease: "easeOut" }}
                                            className="h-full rounded-full"
                                            style={{ background: `linear-gradient(90deg, ${m.color}, #10b981)` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Difference summary */}
                <div className="glass rounded-2xl p-5 border border-indigo-500/20">
                    <h3 className="font-display font-semibold text-white mb-3">The Difference Your Choices Make</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { label: "Health Gain", value: `+${improvedH.healthScore - currentH.healthScore} pts`, color: "#ef4444" },
                            { label: "Extra Wealth", value: `+$${((improvedF.netWorthIn10 - currentF.netWorthIn10) / 1000).toFixed(0)}k`, color: "#10b981" },
                            { label: "FI Earlier", value: `${currentF.fiAge - improvedF.fiAge} years`, color: "#8b5cf6" },
                            { label: "Future Score ∆", value: `+${improvedFuture - currentFuture}`, color: "#06b6d4" },
                        ].map((d) => (
                            <div key={d.label} className="text-center p-3 rounded-xl bg-white/5">
                                <div className="text-2xl font-display font-bold" style={{ color: d.color }}>{d.value}</div>
                                <div className="text-xs text-slate-500 mt-1">{d.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
