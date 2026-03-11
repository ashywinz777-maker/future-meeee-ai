// lib/predictions.ts — AI prediction models (algorithmic, no backend required)

export interface HealthInputs {
    age: number;
    height: number;
    weight: number;
    sleepHours: number;
    exerciseDays: number;
    dailyCalories: number;
    stressLevel: number;
}

export interface HealthPrediction {
    healthScore: number;
    bmi: number;
    bmiCategory: string;
    longTermRisk: string;
    fitnessChange: number; // % over 1 year
    predictions: { year: number; score: number }[];
    risks: string[];
    recommendations: string[];
}

export function predictHealth(inputs: HealthInputs): HealthPrediction {
    const { age, height, weight, sleepHours, exerciseDays, dailyCalories, stressLevel } = inputs;
    const bmi = weight / ((height / 100) * (height / 100));

    // Base health score
    let score = 100;
    // BMI impact
    if (bmi < 18.5) score -= 10;
    else if (bmi > 25 && bmi <= 30) score -= 8;
    else if (bmi > 30 && bmi <= 35) score -= 15;
    else if (bmi > 35) score -= 25;

    // Sleep impact (7-9 optimal)
    if (sleepHours < 6) score -= 15;
    else if (sleepHours < 7) score -= 7;
    else if (sleepHours > 9) score -= 3;

    // Exercise impact
    score += exerciseDays * 3;
    score = Math.min(score, 100);

    // Stress impact
    score -= stressLevel * 1.5;

    // Calorie impact
    const idealCalories = 2000 + (exerciseDays * 200);
    const calDiff = Math.abs(dailyCalories - idealCalories);
    if (calDiff > 500) score -= 10;
    else if (calDiff > 300) score -= 5;

    // Age adjustment
    if (age > 40) score -= 3;
    if (age > 50) score -= 5;

    score = Math.max(20, Math.min(100, score));

    // Future projections
    const predictions = [];
    for (let y = 0; y <= 10; y++) {
        const drift = exerciseDays >= 3 ? y * 0.5 : -y * 1.5;
        const sleepDrift = sleepHours >= 7 ? y * 0.3 : -y * 1.0;
        const projected = Math.max(20, Math.min(100, score + drift + sleepDrift));
        predictions.push({ year: new Date().getFullYear() + y, score: Math.round(projected) });
    }

    const fitnessChange = exerciseDays >= 4 ? 12 : exerciseDays >= 2 ? 5 : -8;

    const bmiCategory =
        bmi < 18.5 ? "Underweight" :
            bmi < 25 ? "Normal" :
                bmi < 30 ? "Overweight" : "Obese";

    const longTermRisk =
        score > 75 ? "Low" : score > 55 ? "Moderate" : score > 35 ? "High" : "Very High";

    const risks: string[] = [];
    if (sleepHours < 6.5) risks.push("Chronic sleep deprivation");
    if (stressLevel > 7) risks.push("High stress — burnout risk");
    if (bmi > 30) risks.push("Obesity-related metabolic risk");
    if (exerciseDays < 2) risks.push("Sedentary lifestyle risk");
    if (dailyCalories > 2800) risks.push("Caloric surplus — weight gain risk");

    const recommendations: string[] = [];
    if (sleepHours < 7) recommendations.push("Aim for 7-8 hours of sleep nightly");
    if (exerciseDays < 3) recommendations.push("Add 2 more workout sessions per week");
    if (stressLevel > 6) recommendations.push("Practice mindfulness or meditation daily");
    if (bmi > 25) recommendations.push("Target 0.5kg/week weight loss through diet");

    return { healthScore: Math.round(score), bmi: parseFloat(bmi.toFixed(1)), bmiCategory, longTermRisk, fitnessChange, predictions, risks, recommendations };
}

// ─── FINANCE ───────────────────────────────────────────────────────────────

export interface FinanceInputs {
    income: number;
    savingsRate: number; // %
    investments: number;
    expenses: number;
    debts: number;
    age: number;
}

export interface FinancePrediction {
    netWorthIn10: number;
    netWorthIn20: number;
    retirementAge: number;
    fiAge: number;
    probabilityFI: number;
    wealthProjection: { year: number; netWorth: number; conservative: number; optimistic: number }[];
}

export function predictFinance(inputs: FinanceInputs): FinancePrediction {
    const { income, savingsRate, investments, expenses, debts, age } = inputs;
    const monthlySavings = (income * savingsRate) / 100;
    const annualSavings = monthlySavings * 12;
    const returnRate = 0.07; // 7% avg

    // Compound growth simulation
    const wealthProjection = [];
    let netWorth = investments - debts;

    for (let y = 0; y <= 30; y++) {
        const conservative = netWorth * Math.pow(1.05, y) + annualSavings * ((Math.pow(1.05, y) - 1) / 0.05);
        const optimistic = netWorth * Math.pow(1.10, y) + annualSavings * ((Math.pow(1.10, y) - 1) / 0.10);
        const base = netWorth * Math.pow(1 + returnRate, y) + annualSavings * ((Math.pow(1 + returnRate, y) - 1) / returnRate);
        wealthProjection.push({
            year: new Date().getFullYear() + y,
            netWorth: Math.round(base),
            conservative: Math.round(conservative),
            optimistic: Math.round(optimistic),
        });
    }

    const netWorthIn10 = wealthProjection[10]?.netWorth ?? 0;
    const netWorthIn20 = wealthProjection[20]?.netWorth ?? 0;

    // FI: 25x annual expenses (4% rule)
    const fiTarget = expenses * 12 * 25;
    let fiAge = age;
    let running = investments - debts;
    while (running < fiTarget && fiAge < 80) {
        running = running * (1 + returnRate) + annualSavings;
        fiAge++;
    }

    const retirementAge = fiAge + 2;
    const probabilityFI = Math.min(98, Math.max(10, 40 + (savingsRate * 2) + (investments / income) * 5));

    return { netWorthIn10, netWorthIn20, retirementAge, fiAge, probabilityFI: Math.round(probabilityFI), wealthProjection };
}

// ─── CAREER ────────────────────────────────────────────────────────────────

export interface CareerInputs {
    currentSalary: number;
    role: string;
    industry: string;
    learningHours: number;
    yearsExperience: number;
    skills: string[];
}

export interface CareerPrediction {
    salaryIn5: number;
    salaryIn10: number;
    promotionProbability: number;
    automationRisk: number;
    recommendedSkills: string[];
    salaryGrowth: { year: number; salary: number }[];
}

const AUTOMATION_RISK: Record<string, number> = {
    'Data Analyst': 35, 'Software Engineer': 15, 'Product Manager': 20,
    'Designer': 18, 'Marketing': 40, 'Finance': 45, 'HR': 50,
    'Healthcare': 12, 'Teacher': 20, 'Lawyer': 30, 'default': 35,
};

const SKILL_RECS: Record<string, string[]> = {
    'Software Engineer': ['System Design', 'Cloud (AWS/GCP)', 'Machine Learning', 'TypeScript'],
    'Data Analyst': ['Python', 'Machine Learning', 'SQL', 'Tableau', 'Spark'],
    'Product Manager': ['Data Analytics', 'User Research', 'OKRs', 'A/B Testing'],
    'Designer': ['Figma', 'Motion Design', 'UX Research', 'AI Tools'],
    'default': ['AI/ML Literacy', 'Data Analysis', 'Communication', 'Leadership'],
};

export function predictCareer(inputs: CareerInputs): CareerPrediction {
    const { currentSalary, role, learningHours, yearsExperience } = inputs;
    const growthRate = 0.06 + (learningHours / 100) + (yearsExperience > 5 ? 0.02 : 0);

    const salaryGrowth = [];
    for (let y = 0; y <= 10; y++) {
        salaryGrowth.push({
            year: new Date().getFullYear() + y,
            salary: Math.round(currentSalary * Math.pow(1 + growthRate, y)),
        });
    }

    const promotionProbability = Math.min(95, 30 + learningHours * 3 + yearsExperience * 5);
    const automationRisk = AUTOMATION_RISK[role] ?? AUTOMATION_RISK['default'];
    const recommendedSkills = SKILL_RECS[role] ?? SKILL_RECS['default'];

    return {
        salaryIn5: salaryGrowth[5]?.salary ?? 0,
        salaryIn10: salaryGrowth[10]?.salary ?? 0,
        promotionProbability: Math.round(promotionProbability),
        automationRisk,
        recommendedSkills,
        salaryGrowth,
    };
}

// ─── FUTURE SCORE ─────────────────────────────────────────────────────────

export function calcFutureScore(healthScore: number, fiProb: number, promotionProb: number): number {
    return Math.round((healthScore * 0.4) + (fiProb * 0.35) + (promotionProb * 0.25));
}

// ─── XP & GAMIFICATION ────────────────────────────────────────────────────

export const XP_REWARDS: Record<string, number> = {
    log_sleep: 10,
    log_exercise: 20,
    log_food: 15,
    log_study: 15,
    log_spending: 10,
    streak_3: 50,
    streak_7: 100,
    streak_30: 300,
};

export const LEVELS = [
    { level: 1, name: 'Habit Starter', xpRequired: 0 },
    { level: 2, name: 'Life Apprentice', xpRequired: 100 },
    { level: 3, name: 'Momentum Builder', xpRequired: 250 },
    { level: 4, name: 'Growth Seeker', xpRequired: 500 },
    { level: 5, name: 'Life Builder', xpRequired: 1000 },
    { level: 6, name: 'Discipline Master', xpRequired: 2000 },
    { level: 7, name: 'Vision Keeper', xpRequired: 3500 },
    { level: 8, name: 'Peak Performer', xpRequired: 5500 },
    { level: 9, name: 'Life Optimizer', xpRequired: 8000 },
    { level: 10, name: 'Future Architect', xpRequired: 12000 },
];

export function getLevelInfo(xp: number) {
    let currentLevel = LEVELS[0];
    let nextLevel = LEVELS[1];
    for (let i = LEVELS.length - 1; i >= 0; i--) {
        if (xp >= LEVELS[i].xpRequired) {
            currentLevel = LEVELS[i];
            nextLevel = LEVELS[Math.min(i + 1, LEVELS.length - 1)];
            break;
        }
    }
    const progress = nextLevel.xpRequired > currentLevel.xpRequired
        ? ((xp - currentLevel.xpRequired) / (nextLevel.xpRequired - currentLevel.xpRequired)) * 100
        : 100;
    const xpInLevel = xp - currentLevel.xpRequired;
    return { currentLevel, nextLevel, progress: Math.min(100, progress), xpInLevel };
}
