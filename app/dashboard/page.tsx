"use client";
import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { FutureScoreCard } from "@/components/dashboard/FutureScoreCard";
import { MetricCardsGrid } from "@/components/dashboard/MetricCards";
import { MainProjectionChart } from "@/components/dashboard/MainProjectionChart";
import { LiveSimulationPanel } from "@/components/dashboard/LiveSimulationPanel";
import { AIInsightsPanel } from "@/components/dashboard/AIInsightsPanel";
import { GamificationCard } from "@/components/dashboard/GamificationCard";
import { motion } from "framer-motion";
import {
    predictHealth,
    predictFinance,
    predictCareer,
    calcFutureScore,
    getLevelInfo
} from "@/lib/predictions";

export default function DashboardPage() {
    const [exercise, setExercise] = useState(3);
    const [savings, setSavings] = useState(20);
    const [learning, setLearning] = useState(5);

    // Derived simulation data
    const healthData = predictHealth({
        age: 26, height: 175, weight: 78, sleepHours: 7,
        exerciseDays: exercise, dailyCalories: 2200, stressLevel: 5
    });

    const financeData = predictFinance({
        income: 85000, savingsRate: savings, investments: 45000,
        expenses: 4000, debts: 20000, age: 26
    });

    const careerData = predictCareer({
        currentSalary: 85000, role: "Senior Developer", industry: "Tech",
        learningHours: learning, yearsExperience: 5, skills: ["React", "TypeScript", "Node.js"]
    });

    const futureScore = calcFutureScore(
        healthData.healthScore,
        financeData.probabilityFI,
        careerData.promotionProbability
    );

    const levelInfo = getLevelInfo(580 + (futureScore * 5));

    const chartData = Array.from({ length: 11 }, (_, i) => ({
        year: (2024 + i).toString(),
        health: Math.round(healthData.healthScore - (i * 0.4) + (exercise * 1.5 * i)),
        wealth: financeData.wealthProjection[i]?.netWorth || 0,
        salary: careerData.salaryGrowth[i]?.salary || 0
    }));

    return (
        <AppLayout>
            <div className="main-content-grid animate-enter">
                {/* Header Section */}
                <div className="col-span-12 mb-4 space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight">Main Projections Dashboard</h1>
                    <p className="text-muted-foreground">Neural synchronization active. Synthesizing temporal baseline.</p>
                </div>

                {/* Row 1: Key Metrics (4-4-4 Split) */}
                <div className="col-span-4 h-full">
                    <FutureScoreCard
                        score={futureScore}
                        level={levelInfo.currentLevel.name}
                        xp={levelInfo.xpInLevel}
                        maxXp={levelInfo.nextLevel.xpRequired - levelInfo.currentLevel.xpRequired}
                        streak={7}
                    />
                </div>
                <MetricCardsGrid
                    health={{
                        score: healthData.healthScore,
                        bmi: healthData.bmi,
                        prediction: "Metabolic performance optimal. High consistency detected."
                    }}
                    finance={{
                        netWorth: financeData.netWorthIn10,
                        fiAge: financeData.fiAge,
                        prediction: `Capital accumulation at ${savings}% velocity.`
                    }}
                    career={{
                        salary: careerData.salaryIn10,
                        promotion: careerData.promotionProbability,
                        prediction: "Opportunity corridor expanding. Skills in sync."
                    }}
                />

                {/* Row 2: Insights & Gamification (4-4-4 Split) */}
                <div className="col-span-4 h-full">
                    <div className="saas-card h-full bg-primary/5 border-primary/20 flex flex-col justify-center items-center text-center p-8">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                            <Sparkles className="text-primary" size={32} />
                        </div>
                        <h4 className="text-lg font-bold mb-2">Platform Status</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Real-time habit metrics are being recursive-simulated. All projection vectors are currently calibrated.
                        </p>
                    </div>
                </div>
                <div className="col-span-4 h-full">
                    <AIInsightsPanel />
                </div>
                <div className="col-span-4 h-full">
                    <GamificationCard />
                </div>

                {/* Row 3: Live Projections (Full Span) */}
                <div className="col-span-12">
                    <MainProjectionChart data={chartData} />
                </div>

                {/* Row 4: Controllers (Full Span) */}
                <div className="col-span-12">
                    <LiveSimulationPanel
                        sliders={{ exercise, savings, learning }}
                        setExercise={setExercise}
                        setSavings={setSavings}
                        setLearning={setLearning}
                    />
                </div>
            </div>
        </AppLayout>
    );
}

function Sparkles({ className, size }: { className?: string, size?: number }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size || 24}
            height={size || 24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
            <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
        </svg>
    );
}
