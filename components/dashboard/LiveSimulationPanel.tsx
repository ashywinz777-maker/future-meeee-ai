"use client";
import { motion } from "framer-motion";
import { Settings, Info } from "lucide-react";

interface SimulationSliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    unit: string;
    color: string;
    onChange: (value: number) => void;
}

function SimulationSlider({ label, value, min, max, step, unit, color, onChange }: SimulationSliderProps) {
    const percent = ((value - min) / (max - min)) * 100;

    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-muted-foreground">{label}</span>
                    <Info size={12} className="text-muted-foreground/50" />
                </div>
                <div className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-secondary border border-border">
                    {value}{unit}
                </div>
            </div>
            <div className="relative h-6 flex items-center">
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
                    style={{
                        background: `linear-gradient(to right, ${color} ${percent}%, var(--muted) ${percent}%)`
                    }}
                />
            </div>
        </div>
    );
}

interface LiveSimulationPanelProps {
    sliders: {
        exercise: number;
        savings: number;
        learning: number;
    };
    setExercise: (val: number) => void;
    setSavings: (val: number) => void;
    setLearning: (val: number) => void;
}

export function LiveSimulationPanel({ sliders, setExercise, setSavings, setLearning }: LiveSimulationPanelProps) {
    return (
        <div className="saas-card h-full flex flex-col">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20">
                    <Settings size={18} className="text-primary" />
                </div>
                <div>
                    <h3 className="text-lg font-bold tracking-tight">Temporal Bias Controller</h3>
                    <p className="text-xs text-muted-foreground">Adjust habit weights to warp future outcomes</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 flex-1 content-center">
                <SimulationSlider
                    label="Weekly Exercise"
                    value={sliders.exercise}
                    min={0} max={7} step={1} unit=" Days"
                    color="#10B981"
                    onChange={setExercise}
                />
                <SimulationSlider
                    label="Capital Accumulation"
                    value={sliders.savings}
                    min={0} max={60} step={1} unit="%"
                    color="#6366F1"
                    onChange={setSavings}
                />
                <SimulationSlider
                    label="Skill Compounding"
                    value={sliders.learning}
                    min={0} max={30} step={1} unit=" Hrs/Wk"
                    color="#F59E0B"
                    onChange={setLearning}
                />
            </div>

            <div className="mt-10 p-4 rounded-lg bg-secondary/50 border border-border text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-positive animate-pulse" />
                    <span className="text-[10px] font-bold text-positive uppercase tracking-widest">Projection Engine Synced</span>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">Real-time recursive simulation active</p>
            </div>
        </div>
    );
}
