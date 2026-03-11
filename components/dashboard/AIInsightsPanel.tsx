"use client";
import { Brain, Star, ChevronRight, Sparkles } from "lucide-react";

interface AIInsight {
    title: string;
    content: string;
    impact: string;
    type: 'health' | 'finance' | 'career';
}

const INSIGHTS: AIInsight[] = [
    {
        title: "Vitals Optimization",
        content: "Exercise consistency trending up. Increasing workouts to 4 times could improve health score by +8 within 6 months.",
        impact: "+8 Health",
        type: 'health'
    },
    {
        title: "Capital Velocity",
        content: "Adjusting savings to 35% could accelerate your FI target age by approx. 3.2 years.",
        impact: "-3.2 Yrs to FI",
        type: 'finance'
    },
    {
        title: "Neural Plasticity",
        content: "Skill compounding at 5hrs/week is projecting a $12k+ rise in yearly career value.",
        impact: "+$12k Value",
        type: 'career'
    }
];

export function AIInsightsPanel() {
    return (
        <div className="saas-card h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
                        <Brain size={18} className="text-accent" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">Neural Insights</h3>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Optimization Feed</p>
                    </div>
                </div>
            </div>

            <div className="space-y-3 flex-1">
                {INSIGHTS.map((insight) => (
                    <div
                        key={insight.title}
                        className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border hover:bg-secondary/50 transition-colors cursor-pointer group"
                    >
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold text-foreground transition-colors group-hover:text-primary uppercase tracking-widest">{insight.title}</span>
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-foreground/5 text-muted-foreground border border-border">
                                    {insight.impact}
                                </span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-snug">
                                {insight.content}
                            </p>
                        </div>
                        <ChevronRight size={16} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                ))}
            </div>

            <button className="w-full mt-6 py-3 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                View All Strategic Plans
            </button>
        </div>
    );
}
