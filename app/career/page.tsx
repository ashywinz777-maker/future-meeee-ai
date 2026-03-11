"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Briefcase, TrendingUp, CheckCircle, AlertTriangle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { predictCareer, CareerInputs } from "@/lib/predictions";

const ROLES = ["Software Engineer", "Data Analyst", "Product Manager", "Designer", "Marketing", "Finance", "HR", "Healthcare", "Teacher", "Lawyer"];
const TARGET_JOBS: Record<string, string[]> = {
    "Senior Software Engineer": ["System Design", "Leadership", "Cloud Architecture", "TypeScript", "Microservices"],
    "ML Engineer": ["Python", "TensorFlow/PyTorch", "MLOps", "Statistics", "Distributed Systems"],
    "CTO": ["Executive Leadership", "Strategy", "Fundraising", "System Architecture", "People Management"],
    "Data Scientist": ["Python", "Machine Learning", "Statistics", "SQL", "Tableau"],
    "Product Lead": ["Product Strategy", "Data Analytics", "OKRs", "User Research", "Roadmapping"],
};

const defaultInputs: CareerInputs = { currentSalary: 1200000, role: "Software Engineer", industry: "Tech", learningHours: 5, yearsExperience: 3, skills: ["JavaScript", "React", "Node.js"] };

export default function CareerPage() {
    const [inputs, setInputs] = useState<CareerInputs>(defaultInputs);
    const [targetJob, setTargetJob] = useState("Senior Software Engineer");
    const [currentSkillInput, setCurrentSkillInput] = useState("");
    const result = predictCareer(inputs);

    const missingSkills = TARGET_JOBS[targetJob]?.filter(s => !inputs.skills.map(sk => sk.toLowerCase()).includes(s.toLowerCase())) ?? [];

    const addSkill = () => {
        if (currentSkillInput.trim()) {
            setInputs(prev => ({ ...prev, skills: [...prev.skills, currentSkillInput.trim()] }));
            setCurrentSkillInput("");
        }
    };

    return (
        <AppLayout>
            <div className="p-6 space-y-6 max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                        <Briefcase className="text-amber-400" size={26} /> Career & Skill Prediction Engine
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">Salary forecasts, promotion probability, automation risk & skill gap analysis</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Inputs */}
                    <div className="glass rounded-2xl p-6 border border-white/5 space-y-4">
                        <h3 className="font-display font-semibold text-white">Career Profile</h3>
                        <div>
                            <label className="text-sm text-slate-300 font-medium block mb-2">Current Role</label>
                            <select
                                value={inputs.role}
                                onChange={(e) => setInputs(prev => ({ ...prev, role: e.target.value }))}
                                className="w-full bg-slate-800/60 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500/50"
                            >
                                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>
                        {[
                            { key: "currentSalary", label: "Annual Salary", min: 200000, max: 10000000, step: 50000, prefix: "₹" },
                            { key: "yearsExperience", label: "Years Experience", min: 0, max: 30, step: 1, suffix: " yrs" },
                            { key: "learningHours", label: "Learning Hours/Week", min: 0, max: 40, step: 1, suffix: " hrs" },
                        ].map((f: any) => (
                            <div key={f.key}>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-300 font-medium">{f.label}</span>
                                    <span className="text-amber-400 font-bold">{f.prefix}{(inputs as any)[f.key]}{f.suffix}</span>
                                </div>
                                <input
                                    type="range" min={f.min} max={f.max} step={f.step}
                                    value={(inputs as any)[f.key]}
                                    onChange={(e) => setInputs(prev => ({ ...prev, [f.key]: Number(e.target.value) }))}
                                    className="w-full" style={{ accentColor: '#f59e0b' }}
                                />
                            </div>
                        ))}

                        {/* Current Skills */}
                        <div>
                            <label className="text-sm text-slate-300 font-medium block mb-2">Your Skills</label>
                            <div className="flex flex-wrap gap-1.5 mb-2">
                                {inputs.skills.map((s, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setInputs(prev => ({ ...prev, skills: prev.skills.filter((_, idx) => idx !== i) }))}
                                        className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs hover:bg-red-500/20 hover:border-red-500/30 hover:text-red-300 transition-all"
                                    >
                                        {s} ×
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <input
                                    value={currentSkillInput}
                                    onChange={(e) => setCurrentSkillInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                                    placeholder="Add skill..."
                                    className="flex-1 bg-slate-800/60 border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500/50"
                                />
                                <button onClick={addSkill} className="px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs hover:bg-amber-500/30 transition-all">+</button>
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* Key metrics */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {[
                                { label: "Salary in 5yr", value: `₹${(result.salaryIn5 / 100000).toFixed(1)}L`, color: "#10b981" },
                                { label: "Salary in 10yr", value: `₹${(result.salaryIn10 / 100000).toFixed(1)}L`, color: "#06b6d4" },
                                { label: "Promotion Prob", value: `${result.promotionProbability}%`, color: "#f59e0b" },
                                { label: "Automation Risk", value: `${result.automationRisk}%`, color: result.automationRisk < 30 ? "#10b981" : result.automationRisk < 50 ? "#f59e0b" : "#ef4444" },
                            ].map((c) => (
                                <motion.div key={c.label} layout className="glass rounded-xl p-4 text-center border border-white/5">
                                    <div className="text-2xl font-display font-bold" style={{ color: c.color }}>{c.value}</div>
                                    <div className="text-xs text-slate-400 mt-1">{c.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Salary Chart */}
                        <div className="glass rounded-2xl p-5 border border-white/5">
                            <h3 className="font-display font-semibold text-white mb-4">10-Year Salary Projection</h3>
                            <ResponsiveContainer width="100%" height={180}>
                                <LineChart data={result.salaryGrowth}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="year" stroke="#64748b" tick={{ fontSize: 11 }} />
                                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                                    <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 12, color: '#f1f5f9' }} formatter={(v: any) => [`₹${(v / 100000).toFixed(1)}L`, "Salary"]} />
                                    <Line type="monotone" dataKey="salary" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4, fill: '#f59e0b' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Skill Gap Analyzer */}
                        <div className="glass rounded-2xl p-5 border border-white/5">
                            <h3 className="font-display font-semibold text-white mb-3">Skill Gap Analyzer</h3>
                            <div className="mb-3">
                                <label className="text-sm text-slate-400 block mb-2">Target Role</label>
                                <select
                                    value={targetJob}
                                    onChange={(e) => setTargetJob(e.target.value)}
                                    className="w-full bg-slate-800/60 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500/50"
                                >
                                    {Object.keys(TARGET_JOBS).map(j => <option key={j} value={j}>{j}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <div className="text-xs text-slate-500 mb-2 font-medium">YOU HAVE</div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {TARGET_JOBS[targetJob]?.filter(s => inputs.skills.map(sk => sk.toLowerCase()).includes(s.toLowerCase())).map(s => (
                                            <span key={s} className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-1">
                                                <CheckCircle size={10} /> {s}
                                            </span>
                                        ))}
                                        {TARGET_JOBS[targetJob]?.filter(s => inputs.skills.map(sk => sk.toLowerCase()).includes(s.toLowerCase())).length === 0 && (
                                            <span className="text-xs text-slate-500">None matched yet</span>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500 mb-2 font-medium">MISSING SKILLS</div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {missingSkills.map(s => (
                                            <span key={s} className="px-2.5 py-1 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs flex items-center gap-1">
                                                <AlertTriangle size={10} /> {s}
                                            </span>
                                        ))}
                                        {missingSkills.length === 0 && (
                                            <span className="text-xs text-emerald-400">✓ You're ready for this role!</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            {missingSkills.length > 0 && (
                                <div className="mt-3 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300">
                                    <strong>Learning Roadmap:</strong> Focus on <strong>{missingSkills[0]}</strong> first, then {missingSkills.slice(1).join(", ")}. At {inputs.learningHours}hrs/week, you could close this gap in ~{Math.ceil(missingSkills.length * 3 / Math.max(1, inputs.learningHours / 5))} months.
                                </div>
                            )}
                        </div>

                        {/* AI Recommended Skills */}
                        <div className="glass rounded-2xl p-4 border border-white/5">
                            <h3 className="font-display font-semibold text-white text-sm mb-3">AI Recommended Skills for {inputs.role}</h3>
                            <div className="flex flex-wrap gap-2">
                                {result.recommendedSkills.map(s => (
                                    <span key={s} className="px-3 py-1.5 rounded-lg bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 text-xs font-medium">{s}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
