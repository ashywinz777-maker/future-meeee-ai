"use client";
import { Trophy, Target, Award, Star } from "lucide-react";

export function GamificationCard() {
    return (
        <div className="saas-card h-full flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-warning/10 border border-warning/20">
                    <Trophy size={18} className="text-warning" />
                </div>
                <div>
                    <h3 className="text-lg font-bold">Milestones</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Evolution Status</p>
                </div>
            </div>

            <div className="space-y-4 flex-1">
                <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-secondary/30 border border-border flex flex-col items-center justify-center text-center">
                        <Award size={20} className="text-primary mb-2" />
                        <div className="text-sm font-bold">12</div>
                        <div className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">Badges</div>
                    </div>
                    <div className="p-4 rounded-xl bg-secondary/30 border border-border flex flex-col items-center justify-center text-center">
                        <Star size={20} className="text-accent mb-2" />
                        <div className="text-sm font-bold">4.8k</div>
                        <div className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">Total XP</div>
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Mission</span>
                    </div>
                    <p className="text-xs font-semibold mb-2 text-foreground">Complete 4 workouts this week</p>
                    <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[75%]" />
                    </div>
                    <div className="flex justify-between mt-2">
                        <span className="text-[9px] text-muted-foreground uppercase font-black">Progress</span>
                        <span className="text-[9px] font-bold text-primary">3 / 4</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
