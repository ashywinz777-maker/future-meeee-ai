"use client";
import { motion } from "framer-motion";
import { Zap, Flame, Target } from "lucide-react";

interface FutureScoreCardProps {
    score: number;
    level: string;
    xp: number;
    maxXp: number;
    streak: number;
}

export function FutureScoreCard({ score, level, xp, maxXp, streak }: FutureScoreCardProps) {
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="saas-card h-full flex flex-col justify-between">
            <div className="flex items-start justify-between">
                <div>
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">Neural Baseline</span>
                    <h3 className="text-2xl font-bold mt-1">Future Score</h3>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary uppercase tracking-widest">
                    <Target size={12} /> Live Sync
                </div>
            </div>

            <div className="flex flex-col items-center justify-center py-8">
                <div className="relative w-40 h-40 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle
                            cx="80" cy="80" r={radius}
                            className="progress-track"
                            strokeWidth="10"
                            fill="transparent"
                        />
                        <motion.circle
                            cx="80" cy="80" r={radius}
                            className="progress-indicator"
                            strokeWidth="10"
                            fill="transparent"
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset: offset }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-5xl font-black">{score}</span>
                        <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">/ 100</span>
                    </div>
                </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-border">
                <div className="flex justify-between items-end">
                    <div className="space-y-1">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Growth Phase</div>
                        <div className="text-sm font-semibold">{level}</div>
                    </div>
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">
                        {xp} <span className="opacity-50">/ {maxXp} XP</span>
                    </div>
                </div>

                <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${(xp / maxXp) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                    />
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-secondary border border-border">
                        <Flame size={14} className="text-warning" />
                        <span className="text-xs font-bold">{streak} Day Streak</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-secondary border border-border">
                        <Zap size={14} className="text-accent" />
                        <span className="text-xs font-bold">Rank #42</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
