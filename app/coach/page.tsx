"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { MessageCircle, Send, Zap, Brain, Sparkles } from "lucide-react";
import { chatWithAI, generateText } from "@/lib/gemini";
import {
    predictHealth,
    predictFinance,
    predictCareer,
    calcFutureScore
} from "@/lib/predictions";

interface Message { role: "user" | "ai"; content: string; }

const QUICK_QUESTIONS = [
    "Why did my health score drop?",
    "How can I reach financial independence faster?",
    "What skills should I learn this year?",
    "Explain my automation risk",
    "Generate my future story",
    "What habits should I change first?",
];

export default function CoachPage() {
    // Generate real-time context based on default simulation values
    const healthData = predictHealth({
        age: 26, height: 175, weight: 78, sleepHours: 7,
        exerciseDays: 3, dailyCalories: 2200, stressLevel: 5
    });

    const financeData = predictFinance({
        income: 85000, savingsRate: 20, investments: 45000,
        expenses: 4000, debts: 20000, age: 26
    });

    const careerData = predictCareer({
        currentSalary: 85000, role: "Senior Developer", industry: "Tech",
        learningHours: 5, yearsExperience: 5, skills: ["React", "TypeScript", "Node.js"]
    });

    const futureScore = calcFutureScore(
        healthData.healthScore,
        financeData.probabilityFI,
        careerData.promotionProbability
    );

    const dynamicContext = `
    User Snapshot:
    - Global Future Score: ${futureScore}/100
    - Health: Score ${healthData.healthScore}, BMI ${healthData.bmi}
    - Finance: Savings Rate 20%, Projected Net Worth (10yr) $${(financeData.netWorthIn10 / 1000).toFixed(0)}k
    - Career: Promotion Probability ${careerData.promotionProbability}%, 10yr Salary $${(careerData.salaryIn10 / 1000).toFixed(0)}k
    - Habits: Exercise 3x/wk, Learning 5hrs/wk, Sleep 7hrs.
    `;

    const [messages, setMessages] = useState<Message[]>([
        {
            role: "ai",
            content: `👋 Hey! I'm your **FutureMe AI Life Coach**.

I've analyzed your current trajectory. Your **Future Score is ${futureScore}**, which shows solid momentum but significant room for optimization in your ${healthData.healthScore < 75 ? 'Health' : 'Finance'} sector.

How can I help you recalibrate your future today?`,
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const sendMessage = async (text?: string) => {
        const userText = text ?? input;
        if (!userText.trim() || loading) return;
        setInput("");

        const userMsg: Message = { role: "user", content: userText };
        setMessages(prev => [...prev, userMsg]);
        setLoading(true);

        const contextualPrompt = `Current User Data: ${dynamicContext}\n\nUser asked: ${userText}`;

        try {
            const reply = await chatWithAI([
                { role: "user", content: contextualPrompt },
            ]);
            setMessages(prev => [...prev, { role: "ai", content: reply }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: "ai", content: "I encountered a connection error. Please verify your Gemini API key in the platform settings." }]);
        } finally {
            setLoading(false);
        }
    };

    const formatText = (text: string) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
            .replace(/\*(.*?)\*/g, '<em class="text-indigo-300">$1</em>')
            .replace(/\n/g, '<br/>');
    };

    const generateStory = async () => {
        setLoading(true);
        const storyPrompt = `Generate a compelling, emotionally impactful "Future Story" narrative for this person:
        ${dynamicContext}

        Write a 3-paragraph story about their predicted future if they maintain current habits vs. if they optimize. 
        Start with "In 2034..." and make it personal and vivid. Include specific numbers from their data.
        Make it emotionally engaging — show what their life could look like in both scenarios.`;

        try {
            const story = await generateText(storyPrompt);
            setMessages(prev => [...prev,
            { role: "user", content: "Generate my future story" },
            { role: "ai", content: `🔮 **Your AI Future Story**\n\n${story}` },
            ]);
        } catch (error) {
            setMessages(prev => [...prev, { role: "ai", content: "Failed to generate your future story. Check your AI key." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AppLayout>
            <div className="max-w-4xl mx-auto h-[calc(100vh-120px)] flex flex-col pt-8">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <Brain className="text-primary" size={32} /> AI Strategist
                        </h1>
                        <p className="text-muted-foreground text-sm mt-1">Real-time habit analysis & future pathing</p>
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Neural Link Active</span>
                    </div>
                </motion.div>

                {/* Chat Display */}
                <div className="flex-1 overflow-y-auto space-y-6 mb-6 pr-4 scrollbar-hide">
                    {messages.map((m, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: m.role === "user" ? 20 : -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                            <div className={`max-w-[85%] saas-card ${m.role === "user" ? "bg-primary/10 border-primary/30" : "bg-card border-border"}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    {m.role === "ai" ? <Sparkles size={14} className="text-primary" /> : <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{m.role === "ai" ? 'AI Strategist' : 'User'}</span>
                                </div>
                                <div
                                    className="text-sm leading-relaxed text-slate-200"
                                    dangerouslySetInnerHTML={{ __html: formatText(m.content) }}
                                />
                            </div>
                        </motion.div>
                    ))}
                    {loading && (
                        <div className="flex justify-start">
                            <div className="saas-card bg-card border-border px-6 py-4 flex items-center gap-2">
                                {[0, 1, 2].map(i => (
                                    <div key={i} className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Controls & Input */}
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {QUICK_QUESTIONS.map((q) => (
                            <button
                                key={q}
                                onClick={() => q === "Generate my future story" ? generateStory() : sendMessage(q)}
                                disabled={loading}
                                className="px-4 py-2 rounded-lg text-xs font-bold bg-secondary border border-border text-muted-foreground hover:text-white hover:border-primary/50 transition-all disabled:opacity-50"
                            >
                                {q}
                            </button>
                        ))}
                    </div>

                    <div className="relative">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                            placeholder="Type a query (e.g., 'How to increase my financial score?')..."
                            disabled={loading}
                            className="w-full bg-card border border-border rounded-2xl px-6 py-4 text-white text-sm focus:outline-none focus:border-primary/50 placeholder:text-slate-600 shadow-xl"
                        />
                        <button
                            onClick={() => sendMessage()}
                            disabled={loading || !input.trim()}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-primary text-white disabled:opacity-40 transition-all hover:scale-105"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
