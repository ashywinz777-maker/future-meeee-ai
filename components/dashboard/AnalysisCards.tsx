"use client";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Calendar, BarChart3, Activity, IndianRupee, BookOpen, Scale } from "lucide-react";

interface AnalysisCardProps {
    type: "weekly" | "monthly";
    data: {
        avgCalories?: number;
        totalWorkouts: number;
        weightChange: string;
        learningHours: number;
        totalSavings: number;
        totalCalories?: number;
    } | null;
}

export function AnalysisCard({ type, data }: AnalysisCardProps) {
    if (!data) {
        return (
            <div className="saas-card flex flex-col items-center justify-center p-12 text-center space-y-4">
                <div className="p-4 bg-secondary/50 rounded-full text-muted-foreground">
                    <BarChart3 size={32} />
                </div>
                <div className="space-y-1">
                    <h4 className="font-display font-bold text-white text-lg capitalize">{type} Report</h4>
                    <p className="text-sm text-muted-foreground max-w-[200px]">
                        Insufficient data. Log for {type === 'weekly' ? '7' : '30'} days to generate analysis.
                    </p>
                </div>
            </div>
        );
    }

    const isWeightLoss = parseFloat(data.weightChange) < 0;

    return (
        <div className="saas-card relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-all duration-500" />

            <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${type === 'weekly' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-accent/10 text-accent'}`}>
                            {type === 'weekly' ? <Calendar size={18} /> : <BarChart3 size={18} />}
                        </div>
                        <h4 className="font-display font-bold text-white tracking-wide uppercase text-sm">{type} Report</h4>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Weight Change</div>
                        <div className={`text-xl font-display font-bold flex items-center gap-1 ${isWeightLoss ? 'text-emerald-400' : 'text-white'}`}>
                            {data.weightChange}kg
                            {isWeightLoss ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Workouts</div>
                        <div className="text-xl font-display font-bold text-white">{data.totalWorkouts}</div>
                    </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                            <BookOpen size={14} /> Learning
                        </div>
                        <span className="text-xs font-bold text-white">{data.learningHours}h</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                            <IndianRupee size={14} /> Savings
                        </div>
                        <span className="text-xs font-bold text-emerald-400 font-display">₹{data.totalSavings}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                            <Activity size={14} /> {type === 'weekly' ? 'Avg' : 'Total'} Cal
                        </div>
                        <span className="text-xs font-bold text-white">{type === 'weekly' ? data.avgCalories : data.totalCalories}</span>
                    </div>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-secondary/50 border border-border">
                    <div className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1">AI Insight</div>
                    <p className="text-[11px] text-muted-foreground italic leading-relaxed">
                        {type === 'weekly'
                            ? "Consistency is key. You've hit your learning goals but try to increase workout intensity for faster weight results."
                            : "Excellent monthly momentum! Your savings rate is 12% above average. Maintain this trajectory for FI."
                        }
                    </p>
                </div>
            </div>
        </div>
    );
}
