"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { DollarSign, TrendingUp, Target } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";
import { predictFinance, FinanceInputs } from "@/lib/predictions";

const defaultInputs: FinanceInputs = { income: 1200000, savingsRate: 20, investments: 500000, expenses: 40000, debts: 200000, age: 25 };

export default function FinancePage() {
    const [inputs, setInputs] = useState<FinanceInputs>(defaultInputs);
    const result = predictFinance(inputs);

    const set = (key: keyof FinanceInputs, value: number) => setInputs(prev => ({ ...prev, [key]: value }));

    const chartData = result.wealthProjection.slice(0, 21).map(d => ({
        year: d.year,
        base: Math.round(d.netWorth / 1000),
        conservative: Math.round(d.conservative / 1000),
        optimistic: Math.round(d.optimistic / 1000),
    }));

    const probColor = result.probabilityFI > 70 ? "#10b981" : result.probabilityFI > 40 ? "#f59e0b" : "#ef4444";

    return (
        <AppLayout>
            <div className="p-6 space-y-6 max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                        <DollarSign className="text-emerald-400" size={26} /> Financial Future Simulator
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">Compound growth + Monte Carlo simulation of your financial future</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Inputs */}
                    <div className="glass rounded-2xl p-6 border border-white/5 space-y-5">
                        <h3 className="font-display font-semibold text-white">Financial Inputs</h3>
                        {([
                            { key: "income", label: "Annual Income", min: 20000, max: 500000, step: 5000, prefix: "$" },
                            { key: "savingsRate", label: "Savings Rate", min: 0, max: 70, step: 1, suffix: "%" },
                            { key: "investments", label: "Current Investments", min: 0, max: 500000, step: 5000, prefix: "$" },
                            { key: "expenses", label: "Monthly Expenses", min: 500, max: 20000, step: 100, prefix: "$" },
                            { key: "debts", label: "Total Debts", min: 0, max: 500000, step: 5000, prefix: "$" },
                            { key: "age", label: "Current Age", min: 18, max: 60, step: 1, suffix: " yrs" },
                        ] as { key: keyof FinanceInputs, label: string, min: number, max: number, step: number, prefix?: string, suffix?: string }[]).map((f) => (
                            <div key={f.key}>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-300 font-medium">{f.label}</span>
                                    <span className="text-emerald-400 font-bold">{f.prefix}{typeof inputs[f.key] === 'number' && f.key !== 'savingsRate' && f.key !== 'age' ? Number(inputs[f.key]).toLocaleString() : inputs[f.key]}{f.suffix}</span>
                                </div>
                                <input
                                    type="range" min={f.min} max={f.max} step={f.step}
                                    value={inputs[f.key] as number}
                                    onChange={(e) => set(f.key, Number(e.target.value))}
                                    className="w-full"
                                    style={{ accentColor: '#10b981' }}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Results */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* Key metrics */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {[
                                { label: "Net Worth (10yr)", value: `₹${(result.netWorthIn10 / 100000).toFixed(1)}L`, color: "#10b981" },
                                { label: "Net Worth (20yr)", value: `₹${(result.netWorthIn20 / 100000).toFixed(1)}L`, color: "#06b6d4" },
                                { label: "FI Age", value: `${result.fiAge}`, color: "#f59e0b" },
                                { label: "FI Probability", value: `${result.probabilityFI}%`, color: probColor },
                            ].map((c) => (
                                <motion.div key={c.label} layout className="glass rounded-xl p-4 text-center border border-white/5">
                                    <div className="text-2xl font-display font-bold" style={{ color: c.color }}>{c.value}</div>
                                    <div className="text-xs text-slate-400 mt-1">{c.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Monte Carlo Chart */}
                        <div className="glass rounded-2xl p-5 border border-white/5">
                            <h3 className="font-display font-semibold text-white mb-1">Monte Carlo Wealth Projection (₹)</h3>
                            <p className="text-xs text-slate-500 mb-4">Conservative (5%) · Base (7%) · Optimistic (10%) annual returns</p>
                            <ResponsiveContainer width="100%" height={220}>
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="year" stroke="#64748b" tick={{ fontSize: 11 }} />
                                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                                    <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 12, color: '#f1f5f9' }} formatter={(v: any) => [`₹${v}k`]} />
                                    <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
                                    <Line type="monotone" dataKey="conservative" stroke="#64748b" strokeWidth={1.5} dot={false} name="Conservative" strokeDasharray="4 2" />
                                    <Line type="monotone" dataKey="base" stroke="#10b981" strokeWidth={2.5} dot={false} name="Base Case" />
                                    <Line type="monotone" dataKey="optimistic" stroke="#06b6d4" strokeWidth={1.5} dot={false} name="Optimistic" strokeDasharray="4 2" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* FI Progress */}
                        <div className="glass rounded-2xl p-5 border border-white/5">
                            <div className="flex items-center gap-2 mb-3">
                                <Target size={18} className="text-amber-400" />
                                <h3 className="font-display font-semibold text-white text-sm">Financial Independence Journey</h3>
                            </div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex-1">
                                    <div className="flex justify-between text-xs text-slate-400 mb-2">
                                        <span>Current Net Worth</span>
                                        <span>FI Target (25x expenses)</span>
                                    </div>
                                    <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${Math.min(100, ((inputs.investments - inputs.debts) / (inputs.expenses * 12 * 25)) * 100)}%` }}
                                            transition={{ duration: 1, ease: "easeOut" }}
                                            className="h-full rounded-full"
                                            style={{ background: 'linear-gradient(90deg, #10b981, #06b6d4)' }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-3 text-center">
                                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                    <div className="text-lg font-bold text-emerald-400">₹{((inputs.investments - inputs.debts) / 100000).toFixed(1)}L</div>
                                    <div className="text-xs text-slate-500">Current NW</div>
                                </div>
                                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                                    <div className="text-lg font-bold text-amber-400">₹{(inputs.expenses * 12 * 25 / 100000).toFixed(1)}L</div>
                                    <div className="text-xs text-slate-500">FI Target</div>
                                </div>
                                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                                    <div className="text-lg font-bold text-cyan-400">Age {result.fiAge}</div>
                                    <div className="text-xs text-slate-500">Est. FI Age</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
