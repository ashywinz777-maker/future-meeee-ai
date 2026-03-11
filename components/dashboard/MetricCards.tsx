"use client";
import { motion } from "framer-motion";
import { Activity, DollarSign, Briefcase, TrendingUp, Sparkles } from "lucide-react";

interface MetricCardProps {
    title: string;
    value: string | number;
    subtext: string;
    icon: any;
    color: string;
    trend?: string;
    prediction: string;
}

function MetricCard({ title, value, subtext, icon: Icon, color, trend, prediction }: MetricCardProps) {
    return (
        <div className="saas-card h-full flex flex-col justify-between group">
            <div>
                <div className="flex items-start justify-between mb-6">
                    <div
                        className="p-3 rounded-xl transition-all duration-200"
                        style={{ backgroundColor: `${color}10`, border: `1px solid ${color}20` }}
                    >
                        <Icon size={20} style={{ color }} />
                    </div>
                    {trend && (
                        <div className="flex items-center gap-1 text-positive text-xs font-bold bg-positive/10 px-2.5 py-1 rounded-full border border-positive/20">
                            <TrendingUp size={14} />
                            {trend}
                        </div>
                    )}
                </div>

                <div className="space-y-1">
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{title}</div>
                    <div className="text-3xl font-bold tracking-tight">{value}</div>
                    <div className="text-xs text-muted-foreground">{subtext}</div>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-start gap-3">
                    <div className="shrink-0 mt-1 p-1 rounded-md bg-accent/10 border border-accent/20">
                        <Sparkles size={12} className="text-accent" />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed italic">
                        "{prediction}"
                    </p>
                </div>
            </div>
        </div>
    );
}

interface MetricCardsGridProps {
    health: { score: number; bmi: number; prediction: string };
    finance: { netWorth: number; fiAge: number; prediction: string };
    career: { salary: number; promotion: number; prediction: string };
}

export function MetricCardsGrid({ health, finance, career }: MetricCardsGridProps) {
    return (
        <>
            <div className="col-span-4 h-full">
                <MetricCard
                    title="Health Index"
                    value={`${health.score}/100`}
                    subtext={`BMI ${health.bmi} • Normal`}
                    icon={Activity}
                    color="#10B981"
                    trend="+5.2%"
                    prediction={health.prediction}
                />
            </div>
            <div className="col-span-4 h-full">
                <MetricCard
                    title="Net Worth Proj"
                    value={`₹${(finance.netWorth / 1000).toFixed(0)}k`}
                    subtext={`FI Target Age: ${finance.fiAge}`}
                    icon={DollarSign}
                    color="#6366F1"
                    trend="+12.4%"
                    prediction={finance.prediction}
                />
            </div>
            <div className="col-span-4 h-full">
                <MetricCard
                    title="Career Velocity"
                    value={`₹${(career.salary / 1000).toFixed(0)}k`}
                    subtext={`${career.promotion}% Opportunity Share`}
                    icon={Briefcase}
                    color="#F59E0B"
                    trend="+8.1%"
                    prediction={career.prediction}
                />
            </div>
        </>
    );
}
