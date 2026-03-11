"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Heart, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";
import { predictHealth, HealthInputs } from "@/lib/predictions";

const defaultInputs: HealthInputs = { age: 25, height: 170, weight: 70, sleepHours: 7, exerciseDays: 3, dailyCalories: 2200, stressLevel: 5 };

export default function HealthPage() {
    const [inputs, setInputs] = useState<HealthInputs>(defaultInputs);
    const result = predictHealth(inputs);

    const set = (key: keyof HealthInputs, value: number) => setInputs(prev => ({ ...prev, [key]: value }));

    const radarData = [
        { metric: "Sleep", value: Math.min(100, (inputs.sleepHours / 9) * 100) },
        { metric: "Exercise", value: Math.min(100, (inputs.exerciseDays / 7) * 100) },
        { metric: "Nutrition", value: Math.max(0, 100 - Math.abs(inputs.dailyCalories - 2200) / 20) },
        { metric: "Stress Mgmt", value: Math.max(0, 100 - inputs.stressLevel * 10) },
        { metric: "Weight", value: result.bmi < 18.5 ? 60 : result.bmi < 25 ? 100 : result.bmi < 30 ? 65 : 30 },
    ];

    const scoreColor = result.healthScore >= 75 ? "#10b981" : result.healthScore >= 50 ? "#f59e0b" : "#ef4444";

    return (
        <AppLayout>
            <div className="p-6 space-y-6 max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                        <Heart className="text-red-400" size={26} /> Health Prediction AI
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">Enter your vitals and habits — AI predicts your health trajectory over 10 years</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Input Panel */}
                    <div className="glass rounded-2xl p-6 border border-white/5 space-y-5">
                        <h3 className="font-display font-semibold text-white">Your Health Inputs</h3>
                        {([
                            { key: "age", label: "Age", min: 15, max: 80, unit: "yrs" },
                            { key: "height", label: "Height", min: 140, max: 220, unit: "cm" },
                            { key: "weight", label: "Weight", min: 30, max: 200, unit: "kg" },
                            { key: "sleepHours", label: "Sleep", min: 3, max: 12, unit: "hrs", step: 0.5 },
                            { key: "exerciseDays", label: "Exercise", min: 0, max: 7, unit: "days/wk" },
                            { key: "dailyCalories", label: "Daily Calories", min: 1000, max: 4000, unit: "kcal", step: 50 },
                            { key: "stressLevel", label: "Stress Level", min: 1, max: 10, unit: "/10" },
                        ] as { key: keyof HealthInputs, label: string, min: number, max: number, unit: string, step?: number }[]).map((f) => (
                            <div key={f.key}>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-300 font-medium">{f.label}</span>
                                    <span className="text-indigo-400 font-bold">{inputs[f.key]} {f.unit}</span>
                                </div>
                                <input
                                    type="range" min={f.min} max={f.max} step={f.step ?? 1}
                                    value={inputs[f.key] as number}
                                    onChange={(e) => set(f.key, Number(e.target.value))}
                                    className="w-full"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Results */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* Score Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: "Health Score", value: `${result.healthScore}`, unit: "/100", color: scoreColor },
                                { label: "BMI", value: `${result.bmi}`, unit: "", color: result.bmiCategory === "Normal" ? "#10b981" : "#f59e0b" },
                                { label: "BMI Category", value: result.bmiCategory, unit: "", color: "#6366f1" },
                                { label: "Long-term Risk", value: result.longTermRisk, unit: "", color: result.longTermRisk === "Low" ? "#10b981" : result.longTermRisk === "Moderate" ? "#f59e0b" : "#ef4444" },
                            ].map((c) => (
                                <motion.div key={c.label} layout className="glass rounded-xl p-4 text-center border border-white/5">
                                    <div className="text-2xl font-display font-bold" style={{ color: c.color }}>{c.value}<span className="text-slate-500 text-base">{c.unit}</span></div>
                                    <div className="text-xs text-slate-400 mt-1">{c.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Health Trajectory Chart */}
                        <div className="glass rounded-2xl p-5 border border-white/5">
                            <h3 className="font-display font-semibold text-white mb-4">10-Year Health Trajectory</h3>
                            <ResponsiveContainer width="100%" height={200}>
                                <AreaChart data={result.predictions}>
                                    <defs>
                                        <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={scoreColor} stopOpacity={0.35} />
                                            <stop offset="95%" stopColor={scoreColor} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="year" stroke="#64748b" tick={{ fontSize: 11 }} />
                                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 100]} />
                                    <Tooltip contentStyle={{ background: '#0a0f1e', border: `1px solid ${scoreColor}44`, borderRadius: 12, color: '#f1f5f9' }} />
                                    <Area type="monotone" dataKey="score" stroke={scoreColor} fill="url(#gH)" strokeWidth={2.5} dot={{ r: 4, fill: scoreColor }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Wellness Radar */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="glass rounded-2xl p-5 border border-white/5">
                                <h3 className="font-display font-semibold text-white mb-3 text-sm">Wellness Breakdown</h3>
                                <ResponsiveContainer width="100%" height={180}>
                                    <RadarChart data={radarData}>
                                        <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                        <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                                        <Radar dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Risks & Recs */}
                            <div className="glass rounded-2xl p-5 border border-white/5 space-y-3">
                                <h3 className="font-display font-semibold text-white text-sm mb-2">AI Insights</h3>
                                {result.risks.map((r, i) => (
                                    <div key={i} className="flex items-start gap-2 text-xs text-red-300">
                                        <AlertTriangle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                                        {r}
                                    </div>
                                ))}
                                {result.recommendations.map((r, i) => (
                                    <div key={i} className="flex items-start gap-2 text-xs text-emerald-300">
                                        <CheckCircle size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                        {r}
                                    </div>
                                ))}
                                {result.risks.length === 0 && result.recommendations.length === 0 && (
                                    <div className="text-xs text-emerald-400 text-center py-4">✓ Excellent health habits!</div>
                                )}
                                <div className="mt-3 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300">
                                    <strong>Fitness Trend:</strong> {result.fitnessChange > 0 ? `+${result.fitnessChange}%` : `${result.fitnessChange}%`} improvement per year at current habits
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
