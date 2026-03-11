"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Sparkles, Terminal, Activity } from "lucide-react";

interface AINarrativeFeedProps {
    score: number;
    exercise: number;
    savings: number;
    learning: number;
}

export function AINarrativeFeed({ score, exercise, savings, learning }: AINarrativeFeedProps) {
    const [logs, setLogs] = useState<{ id: number; text: string; type: 'system' | 'prediction' }[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const generateInsight = () => {
            let insight = "";
            if (exercise > 5) insight = "High metabolic activity detected. Longevity markers increasing by +4.5% decade-over-decade.";
            else if (exercise < 2) insight = "Warning: Sedentary pattern identified. Long-term cardiovascular risk elevated by +12%.";

            if (savings > 40) insight += " | Financial velocity extreme. Hyper-compounding mode initiated.";

            const newLog = {
                id: Date.now(),
                text: insight || `Simulation synchronized. Future score baseline at ${score}.`,
                type: 'prediction' as const
            };

            setLogs(prev => [...prev.slice(-4), newLog]);
        };

        const interval = setInterval(generateInsight, 3000);
        return () => clearInterval(interval);
    }, [score, exercise, savings, learning]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="holo-card rounded-[2rem] p-8 h-[280px] flex flex-col font-mono"
        >
            <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                    <Terminal size={18} className="text-emerald-400" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Neural Stream Log</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Live Analysis</span>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide"
            >
                <AnimatePresence mode="popLayout">
                    {logs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="group"
                        >
                            <div className="flex gap-3">
                                <span className="text-emerald-500/40 text-[10px] mt-1">[{new Date(log.id).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}]</span>
                                <p className="text-xs text-slate-300 leading-relaxed group-hover:text-white transition-colors">
                                    {log.text}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {logs.length === 0 && (
                    <div className="flex items-center justify-center h-full text-slate-600 text-[10px] uppercase tracking-widest font-black animate-pulse">
                        Waiting for initial simulation data...
                    </div>
                )}
            </div>

            <div className="mt-4 flex items-center gap-2 pt-4 border-t border-white/5">
                <Sparkles size={14} className="text-indigo-400" />
                <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">FutureMe AI Core Synced</span>
            </div>
        </motion.div>
    );
}
