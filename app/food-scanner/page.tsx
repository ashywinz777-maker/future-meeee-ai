"use client";
import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Camera, Upload, Search, Plus, Trash2, Zap, Brain, Sparkles, Activity } from "lucide-react";
import { analyzeImage } from "@/lib/gemini";
import { searchFoods, FoodItem } from "@/lib/foodDatabase";

interface MealEntry {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    source: "scanner" | "search" | "manual";
}

const FOOD_SCANNER_PROMPT = `You are a professional nutritionist and food recognition AI. Analyze this food image carefully.

Identify all visible food items. For EACH food item detected, provide:
1. Food name (be specific)
2. Estimated serving size
3. Calories
4. Protein (g), Carbs (g), Fat (g)

IMPORTANT: Use precise calorie estimates. For South Indian foods, use these exact values:
- Idli (1 piece): 39 kcal, 2g protein, 8g carbs, 0.4g fat
- Dosa (Plain, 1 piece): 120 kcal, 3g protein, 20g carbs, 3g fat  
- Masala Dosa: 200 kcal, 5g protein, 32g carbs, 6g fat

After listing foods, provide:
- TOTAL MEAL: [X] kcal
- NUTRITION RATING: Excellent/Good/Fair/Poor
- HEALTH IMPACT: [specific prediction about daily consumption]

Format your response EXACTLY like this:
DETECTED FOODS:
• [Food Name]: [X] kcal | [serving size]

TOTAL MEAL: [X] kcal
NUTRITION RATING: [rating]
HEALTH IMPACT: [impact]`;

export default function FoodScannerPage() {
    const [mode, setMode] = useState<"scanner" | "search" | "manual">("scanner");
    const [image, setImage] = useState<string | null>(null);
    const [imageMime, setImageMime] = useState("image/jpeg");
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<FoodItem[]>([]);
    const [todayLog, setTodayLog] = useState<MealEntry[]>([]);
    const [manualFood, setManualFood] = useState({ name: "", calories: 0, protein: 0, carbs: 0, fat: 0 });
    const inputRef = useRef<HTMLInputElement>(null);

    const totalCalories = todayLog.reduce((s, e) => s + e.calories, 0);
    const calorieGoal = 2000;

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setImageMime(file.type || "image/jpeg");
        const reader = new FileReader();
        reader.onload = (ev) => { setImage(ev.target?.result as string); setResult(null); };
        reader.readAsDataURL(file);
    };

    const analyzeFood = async () => {
        if (!image) return;
        setAnalyzing(true);
        setResult(null);
        try {
            const base64 = image.split(",")[1];
            const text = await analyzeImage(base64, imageMime, FOOD_SCANNER_PROMPT);
            setResult(text);

            // Extract calories safely
            const totalMatch = text.match(/TOTAL MEAL:\s*([\d,]+)\s*kcal/i);
            if (totalMatch) {
                const cal = parseInt(totalMatch[1].replace(",", ""));
                addToLog({ name: "AI Scanned Meal", calories: cal, protein: 0, carbs: 0, fat: 0, source: "scanner" });
            }
        } catch (error) {
            setResult("Neural analysis failed. Please verify your API key and try again.");
        } finally {
            setAnalyzing(false);
        }
    };

    const addToLog = (entry: MealEntry) => setTodayLog(prev => [...prev, entry]);

    const addFoodFromDB = (f: FoodItem) => {
        addToLog({ name: f.name, calories: f.calories, protein: f.protein, carbs: f.carbs, fat: f.fat, source: "search" });
        setSearchQuery("");
        setSearchResults([]);
    };

    return (
        <AppLayout>
            <div className="max-w-6xl mx-auto space-y-8 py-8 animate-enter">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-border pb-8">
                    <div>
                        <h1 className="text-3xl font-bold flex items-center gap-3">
                            <Camera className="text-primary" size={32} /> Vision Intelligence
                        </h1>
                        <p className="text-muted-foreground mt-1">Identify nutrients and life-path impacts from food images</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Input Methods (8-column) */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Control Tabs */}
                        <div className="flex p-1 bg-secondary/50 rounded-xl w-fit border border-border">
                            {[
                                { id: "scanner", label: "AI Scanner", icon: Camera },
                                { id: "search", label: "Global Search", icon: Search },
                                { id: "manual", label: "Manual Entry", icon: Plus },
                            ].map((m) => (
                                <button
                                    key={m.id}
                                    onClick={() => setMode(m.id as any)}
                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all ${mode === m.id ? 'bg-primary text-white shadow-lg' : 'text-muted-foreground hover:text-white'}`}
                                >
                                    <m.icon size={14} /> {m.label}
                                </button>
                            ))}
                        </div>

                        {/* Scanner Mode */}
                        {mode === "scanner" && (
                            <div className="saas-card space-y-6">
                                <div
                                    onClick={() => inputRef.current?.click()}
                                    className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${image ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/30 hover:bg-primary/5'}`}
                                >
                                    <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                    {image ? (
                                        <div className="space-y-4">
                                            <img src={image} alt="Food" className="max-h-80 mx-auto rounded-xl shadow-2xl border border-border" />
                                            <p className="text-xs text-muted-foreground uppercase font-black tracking-widest">Click to change temporal sample</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                                                <Upload size={32} className="text-primary" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-bold">Upload Plate Image</h4>
                                                <p className="text-muted-foreground text-sm">Neural network will hypothesize calorie count</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {image && (
                                    <button
                                        onClick={analyzeFood}
                                        disabled={analyzing}
                                        className="w-full h-14 rounded-xl bg-primary text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all hover:scale-[1.01] hover:shadow-xl shadow-primary/20 disabled:opacity-50"
                                    >
                                        {analyzing ? (
                                            <><div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> Analyzing vectors...</>
                                        ) : (
                                            <><Zap size={18} /> Initialize Vision Protocol</>
                                        )}
                                    </button>
                                )}

                                {result && (
                                    <div className="p-6 rounded-xl bg-secondary/30 border border-border animate-enter">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Brain size={16} className="text-primary font-bold" />
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Neural Output</span>
                                        </div>
                                        <div className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed font-mono">
                                            {result}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Manual Search & Entry placeholders for brevity in refactor */}
                        {mode === "search" && (
                            <div className="saas-card space-y-4">
                                <div className="relative">
                                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        value={searchQuery}
                                        onChange={(e) => {
                                            setSearchQuery(e.target.value);
                                            if (e.target.value.length > 1) setSearchResults(searchFoods(e.target.value));
                                            else setSearchResults([]);
                                        }}
                                        placeholder="Search global databases..."
                                        className="w-full h-14 pl-12 pr-4 bg-secondary/50 border border-border rounded-xl text-white text-sm focus:outline-none focus:border-primary/50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    {searchResults.map((f, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border hover:border-primary/30 cursor-pointer" onClick={() => addFoodFromDB(f)}>
                                            <span className="text-sm font-semibold">{f.name}</span>
                                            <span className="text-xs font-bold text-primary">{f.calories} kcal</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {mode === "manual" && (
                            <div className="saas-card space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <input placeholder="Name" className="h-14 bg-secondary/50 px-4 rounded-xl border border-border text-sm" onChange={(e) => setManualFood(p => ({ ...p, name: e.target.value }))} />
                                    <input placeholder="Calories" type="number" className="h-14 bg-secondary/50 px-4 rounded-xl border border-border text-sm" onChange={(e) => setManualFood(p => ({ ...p, calories: Number(e.target.value) }))} />
                                </div>
                                <button className="w-full h-14 bg-primary rounded-xl font-bold uppercase tracking-widest text-xs" onClick={() => { if (manualFood.name) addToLog({ ...manualFood, protein: 0, carbs: 0, fat: 0, source: "manual" }); }}>Add to Chrono-Log</button>
                            </div>
                        )}
                    </div>

                    {/* Snapshot Area (4-column) */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="saas-card space-y-6 border-primary/20 bg-primary/[0.02]">
                            <div className="flex items-center gap-3">
                                <Activity size={20} className="text-primary" />
                                <h3 className="text-lg font-bold uppercase tracking-tight">Temporal Status</h3>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Metabolic Load</span>
                                    <span className="text-xl font-bold">{totalCalories} <span className="text-[10px] opacity-40">/ {calorieGoal} KCAL</span></span>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary transition-all duration-1000"
                                        style={{ width: `${Math.min(100, (totalCalories / calorieGoal) * 100)}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="saas-card flex-1 min-h-[400px]">
                            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-6">Daily Chrono-Log</h3>
                            <div className="space-y-3">
                                {todayLog.length === 0 ? (
                                    <div className="h-40 flex flex-col items-center justify-center text-center opacity-30">
                                        <Plus size={32} className="mb-2" />
                                        <p className="text-xs font-bold uppercase tracking-widest">No spectral traces</p>
                                    </div>
                                ) : (
                                    todayLog.map((meal, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border group animate-enter">
                                            <div className="space-y-1">
                                                <div className="text-xs font-bold">{meal.name}</div>
                                                <div className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">{meal.source} synchronization</div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="text-sm font-bold text-primary">{meal.calories}</span>
                                                <button onClick={() => setTodayLog(prev => prev.filter((_, idx) => idx !== i))} className="text-muted-foreground hover:text-destructive transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
