"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, Heart, DollarSign, Briefcase, Camera, TrendingUp, ArrowRight, Star, Shield, Brain, Flame } from "lucide-react";

const FEATURES = [
  { icon: Heart, title: "Health AI", desc: "Predict your BMI, fitness score & health risks 10 years ahead", color: "#ef4444", bg: "from-red-500/20 to-rose-500/10" },
  { icon: DollarSign, title: "Finance Simulator", desc: "Monte Carlo projection of your net worth and retirement timeline", color: "#10b981", bg: "from-emerald-500/20 to-green-500/10" },
  { icon: Briefcase, title: "Career Engine", desc: "Salary forecasts, promotion probability & automation risk analysis", color: "#f59e0b", bg: "from-amber-500/20 to-yellow-500/10" },
  { icon: Camera, title: "AI Food Scanner", desc: "Upload any meal photo — AI detects calories and health impact instantly", color: "#06b6d4", bg: "from-cyan-500/20 to-blue-500/10" },
  { icon: TrendingUp, title: "Future Mirror", desc: "See two futures side-by-side. Current habits vs. optimized habits.", color: "#8b5cf6", bg: "from-violet-500/20 to-purple-500/10" },
  { icon: Brain, title: "AI Life Coach", desc: "Personalized coaching powered by Gemini AI — explains every prediction", color: "#ec4899", bg: "from-pink-500/20 to-rose-500/10" },
];

const STATS = [
  { value: "10-20", label: "Year Projections" },
  { value: "12", label: "AI Features" },
  { value: "Real", label: "ML Models" },
  { value: "Live", label: "Simulations" },
];

// Live demo simulation numbers
const demoLive = { health: 65, netWorth: 210000, salary: 52000, futureScore: 61 };
const demoOptimized = { health: 89, netWorth: 580000, salary: 96000, futureScore: 91 };

export default function LandingPage() {
  const [sliderExercise, setSliderExercise] = useState(2);
  const [sliderSavings, setSliderSavings] = useState(10);
  const [sliderLearning, setSliderLearning] = useState(3);

  const liveHealth = Math.round(demoLive.health + (sliderExercise - 2) * 5);
  const liveNetWorth = Math.round(demoLive.netWorth + (sliderSavings - 10) * 15000);
  const liveSalary = Math.round(demoLive.salary + (sliderLearning - 3) * 8000);
  const liveFutureScore = Math.round(demoLive.futureScore + (sliderExercise - 2) * 3 + (sliderSavings - 10) * 1 + (sliderLearning - 3) * 2);

  return (
    <div className="min-h-screen bg-[#030712] relative overflow-x-hidden">
      {/* Animated background */}
      <div className="glow-bg">
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />
        <div className="glow-orb glow-orb-3" />
      </div>

      {/* Grid background */}
      <div className="fixed inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center neon-glow-indigo">
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-white text-lg">FutureMe AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#demo" className="hover:text-white transition-colors">Live Demo</a>
          <a href="#how" className="hover:text-white transition-colors">How It Works</a>
        </div>
        <Link href="/dashboard">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold text-sm neon-glow-indigo"
          >
            Start Free →
          </motion.button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/30 text-sm text-indigo-300 mb-8">
            <div className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
            AI-Powered Life Simulation — Live Predictions
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6">
            Design Your Life{" "}
            <span className="gradient-text">Before You Live It</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            FutureMe AI simulates your life across <strong className="text-slate-200">Health, Finance &amp; Career</strong> over the next 10–20 years.
            Log habits, adjust sliders, and watch your future change in real-time.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(99,102,241,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-bold text-lg"
              >
                Simulate My Future →
              </motion.button>
            </Link>
            <a href="#demo">
              <motion.button
                whileHover={{ scale: 1.03 }}
                className="px-8 py-4 rounded-2xl glass border border-indigo-500/30 text-white font-semibold text-lg"
              >
                See Live Demo
              </motion.button>
            </a>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto"
        >
          {STATS.map((s) => (
            <div key={s.label} className="glass p-4 rounded-2xl text-center">
              <div className="text-2xl font-display font-bold gradient-text">{s.value}</div>
              <div className="text-sm text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* LIVE DEMO — Interactive slider section */}
      <section id="demo" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-white mb-4">
            Live Future Simulation
          </h2>
          <p className="text-slate-400 text-lg">Adjust the sliders and watch your future update instantly</p>
        </div>

        <div className="glass rounded-3xl p-8 border border-indigo-500/20">
          {/* Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {[
              { label: "Exercise (days/week)", value: sliderExercise, set: setSliderExercise, min: 0, max: 7, color: "#ef4444" },
              { label: "Savings Rate (%)", value: sliderSavings, set: setSliderSavings, min: 0, max: 50, color: "#10b981" },
              { label: "Learning (hours/week)", value: sliderLearning, set: setSliderLearning, min: 0, max: 20, color: "#f59e0b" },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium text-slate-300">{s.label}</span>
                  <span className="text-sm font-bold" style={{ color: s.color }}>{s.value}</span>
                </div>
                <input
                  type="range" min={s.min} max={s.max} value={s.value}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="w-full"
                  style={{ accentColor: s.color }}
                />
              </div>
            ))}
          </div>

          {/* Live metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Health Score", value: `${Math.min(100, Math.max(0, liveHealth))}/100`, color: "#ef4444", icon: Heart },
              { label: "Net Worth (10yr)", value: `$${(Math.max(0, liveNetWorth) / 1000).toFixed(0)}k`, color: "#10b981", icon: DollarSign },
              { label: "Salary (10yr)", value: `$${(Math.max(0, liveSalary) / 1000).toFixed(0)}k`, color: "#f59e0b", icon: Briefcase },
              { label: "Future Score", value: `${Math.min(100, Math.max(0, liveFutureScore))}/100`, color: "#8b5cf6", icon: Star },
            ].map((m) => (
              <motion.div
                key={m.label}
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 0.3 }}
                className="glass-light rounded-2xl p-4 text-center"
              >
                <m.icon size={20} className="mx-auto mb-2" style={{ color: m.color }} />
                <div className="text-2xl font-display font-bold text-white">{m.value}</div>
                <div className="text-xs text-slate-500 mt-1">{m.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-white mb-4">Everything You Need to Simulate Your Future</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">12 AI-powered features working together as your personal digital twin</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className={`glass rounded-2xl p-6 bg-gradient-to-br ${f.bg} border border-white/5 cursor-pointer`}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${f.color}22` }}>
                <f.icon size={22} style={{ color: f.color }} />
              </div>
              <h3 className="text-lg font-display font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-white mb-4">How FutureMe AI Works</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: "01", title: "Log Your Habits", desc: "Use quick sliders and buttons to log sleep, exercise, food, study, and spending daily.", icon: Flame },
            { step: "02", title: "AI Predicts Your Future", desc: "Our models analyze patterns and project your health, net worth, and career trajectory 20 years ahead.", icon: Brain },
            { step: "03", title: "Optimize in Real-Time", desc: "Adjust habits on the Future Mirror and watch projections update instantly. Make informed decisions today.", icon: TrendingUp },
          ].map((s) => (
            <div key={s.step} className="glass rounded-2xl p-6 text-center relative overflow-hidden">
              <div className="text-7xl font-display font-bold text-white/5 absolute top-2 right-4">{s.step}</div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <s.icon size={24} className="text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="glass rounded-3xl p-12 border border-indigo-500/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/10" />
          <div className="relative">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Start Designing Your Future <span className="gradient-text">Today</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8">Your digital twin is waiting. No signup required.</p>
            <Link href="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-xl neon-glow-indigo"
              >
                <Zap size={24} />
                Launch FutureMe AI
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-slate-600 text-sm border-t border-white/5">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Shield size={14} />
          <span>Built with Gemini AI · React · Next.js · TailwindCSS</span>
        </div>
        <span>FutureMe AI — Design Your Life Before You Live It</span>
      </footer>
    </div>
  );
}
