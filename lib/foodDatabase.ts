// lib/foodDatabase.ts — South Indian + Global food calorie database

export interface FoodItem {
    name: string;
    calories: number;
    serving: string;
    protein: number;
    carbs: number;
    fat: number;
    category: string;
}

export const FOOD_DATABASE: FoodItem[] = [
    // South Indian Breakfast
    { name: "Idli", calories: 39, serving: "1 piece", protein: 2, carbs: 8, fat: 0.4, category: "South Indian" },
    { name: "Dosa (Plain)", calories: 120, serving: "1 piece", protein: 3, carbs: 20, fat: 3, category: "South Indian" },
    { name: "Masala Dosa", calories: 200, serving: "1 piece", protein: 5, carbs: 32, fat: 6, category: "South Indian" },
    { name: "Rava Dosa", calories: 130, serving: "1 piece", protein: 3, carbs: 22, fat: 4, category: "South Indian" },
    { name: "Uttapam", calories: 118, serving: "1 piece", protein: 4, carbs: 18, fat: 3, category: "South Indian" },
    { name: "Medu Vada", calories: 97, serving: "1 piece", protein: 4, carbs: 10, fat: 5, category: "South Indian" },
    { name: "Sambar Vada", calories: 140, serving: "1 piece", protein: 5, carbs: 18, fat: 5, category: "South Indian" },
    { name: "Pesarattu", calories: 110, serving: "1 piece", protein: 5, carbs: 18, fat: 2, category: "South Indian" },
    { name: "Appam", calories: 80, serving: "1 piece", protein: 2, carbs: 15, fat: 1, category: "South Indian" },
    { name: "Puttu", calories: 150, serving: "1 piece (100g)", protein: 3, carbs: 30, fat: 2, category: "South Indian" },
    { name: "Pongal (Ven)", calories: 220, serving: "1 bowl (150g)", protein: 5, carbs: 35, fat: 7, category: "South Indian" },
    { name: "Upma", calories: 180, serving: "1 bowl (150g)", protein: 4, carbs: 28, fat: 6, category: "South Indian" },
    { name: "Rava Idli", calories: 75, serving: "1 piece", protein: 2, carbs: 13, fat: 2, category: "South Indian" },
    { name: "Paniyaram", calories: 55, serving: "1 piece", protein: 2, carbs: 8, fat: 2, category: "South Indian" },
    { name: "Bonda", calories: 90, serving: "1 piece", protein: 2, carbs: 12, fat: 4, category: "South Indian" },
    { name: "Bajji (Onion)", calories: 60, serving: "1 piece", protein: 1, carbs: 9, fat: 2, category: "South Indian" },
    { name: "Bajji (Banana)", calories: 70, serving: "1 piece", protein: 1, carbs: 11, fat: 2, category: "South Indian" },
    { name: "Murukku", calories: 100, serving: "1 piece (20g)", protein: 2, carbs: 12, fat: 5, category: "South Indian" },
    { name: "Chakli", calories: 80, serving: "1 piece (15g)", protein: 2, carbs: 10, fat: 4, category: "South Indian" },
    { name: "Kozhukattai", calories: 65, serving: "1 piece", protein: 2, carbs: 12, fat: 1, category: "South Indian" },
    { name: "Modak (Steamed)", calories: 100, serving: "1 piece", protein: 2, carbs: 18, fat: 2, category: "South Indian" },
    { name: "Puri (South)", calories: 80, serving: "1 piece", protein: 2, carbs: 11, fat: 3, category: "South Indian" },
    { name: "Parotta", calories: 175, serving: "1 piece", protein: 4, carbs: 28, fat: 6, category: "South Indian" },
    { name: "Kothu Parotta", calories: 380, serving: "1 plate (200g)", protein: 14, carbs: 52, fat: 13, category: "South Indian" },
    { name: "Poori Masala", calories: 220, serving: "1 poori + masala", protein: 5, carbs: 35, fat: 8, category: "South Indian" },
    // Rice dishes
    { name: "Curd Rice", calories: 210, serving: "1 bowl (200g)", protein: 6, carbs: 38, fat: 4, category: "South Indian" },
    { name: "Tamarind Rice", calories: 280, serving: "1 bowl (200g)", protein: 4, carbs: 50, fat: 7, category: "South Indian" },
    { name: "Coconut Rice", calories: 300, serving: "1 bowl (200g)", protein: 4, carbs: 50, fat: 9, category: "South Indian" },
    { name: "Lemon Rice", calories: 270, serving: "1 bowl (200g)", protein: 4, carbs: 46, fat: 7, category: "South Indian" },
    { name: "Bisibelebath", calories: 280, serving: "1 bowl (200g)", protein: 8, carbs: 46, fat: 7, category: "South Indian" },
    // Curries & sides
    { name: "Rasam", calories: 45, serving: "1 cup (200ml)", protein: 2, carbs: 7, fat: 1, category: "South Indian" },
    { name: "Sambar", calories: 90, serving: "1 cup (200ml)", protein: 4, carbs: 14, fat: 2, category: "South Indian" },
    { name: "Aviyal", calories: 120, serving: "1 bowl (150g)", protein: 2, carbs: 15, fat: 6, category: "South Indian" },
    { name: "Kootu", calories: 140, serving: "1 bowl (150g)", protein: 5, carbs: 18, fat: 5, category: "South Indian" },
    { name: "Poriyal", calories: 80, serving: "1 bowl (100g)", protein: 2, carbs: 10, fat: 4, category: "South Indian" },
    { name: "Thoran", calories: 95, serving: "1 bowl (100g)", protein: 2, carbs: 10, fat: 5, category: "South Indian" },
    { name: "Kerala Fish Curry", calories: 220, serving: "1 bowl (200g)", protein: 22, carbs: 8, fat: 12, category: "South Indian" },
    { name: "Chettinad Chicken Curry", calories: 280, serving: "1 bowl (200g)", protein: 26, carbs: 8, fat: 16, category: "South Indian" },
    { name: "Prawn Masala", calories: 200, serving: "1 bowl (150g)", protein: 20, carbs: 8, fat: 10, category: "South Indian" },
    { name: "Egg Curry (South)", calories: 190, serving: "1 bowl", protein: 14, carbs: 8, fat: 12, category: "South Indian" },
    // Sweets & Desserts
    { name: "Payasam (Kheer)", calories: 210, serving: "1 bowl (150ml)", protein: 5, carbs: 38, fat: 5, category: "South Indian Sweets" },
    { name: "Kesari Bath", calories: 200, serving: "1 piece (100g)", protein: 2, carbs: 36, fat: 6, category: "South Indian Sweets" },
    { name: "Mysore Pak", calories: 150, serving: "1 piece (30g)", protein: 2, carbs: 18, fat: 8, category: "South Indian Sweets" },
    { name: "Laddu (Besan)", calories: 170, serving: "1 piece", protein: 3, carbs: 24, fat: 7, category: "South Indian Sweets" },
    { name: "Halwa (Sooji)", calories: 200, serving: "1 piece (100g)", protein: 3, carbs: 35, fat: 6, category: "South Indian Sweets" },
    { name: "Peda", calories: 120, serving: "1 piece (30g)", protein: 3, carbs: 20, fat: 4, category: "South Indian Sweets" },
    { name: "Adhirasam", calories: 160, serving: "1 piece", protein: 2, carbs: 28, fat: 5, category: "South Indian Sweets" },
    { name: "Chakkarai Pongal", calories: 310, serving: "1 bowl (150g)", protein: 5, carbs: 56, fat: 8, category: "South Indian Sweets" },
    { name: "Ellu Urundai", calories: 70, serving: "1 piece", protein: 2, carbs: 8, fat: 4, category: "South Indian Sweets" },
    { name: "Thattai", calories: 65, serving: "1 piece (15g)", protein: 1, carbs: 9, fat: 3, category: "South Indian" },
    { name: "Ribbon Pakoda", calories: 50, serving: "1 piece (10g)", protein: 1, carbs: 7, fat: 2, category: "South Indian" },
    // Common foods
    { name: "Chicken Breast (grilled)", calories: 165, serving: "100g", protein: 31, carbs: 0, fat: 3.6, category: "Protein" },
    { name: "White Rice", calories: 206, serving: "1 cup cooked", protein: 4, carbs: 45, fat: 0.4, category: "Grains" },
    { name: "Brown Rice", calories: 216, serving: "1 cup cooked", protein: 5, carbs: 45, fat: 1.8, category: "Grains" },
    { name: "Banana", calories: 89, serving: "1 medium", protein: 1, carbs: 23, fat: 0.3, category: "Fruits" },
    { name: "Apple", calories: 52, serving: "1 medium (182g)", protein: 0.3, carbs: 14, fat: 0.2, category: "Fruits" },
    { name: "Egg (boiled)", calories: 78, serving: "1 large", protein: 6, carbs: 0.6, fat: 5, category: "Protein" },
    { name: "Oatmeal", calories: 150, serving: "1 cup cooked", protein: 5, carbs: 27, fat: 2.5, category: "Grains" },
    { name: "Chapati/Roti", calories: 70, serving: "1 piece", protein: 2, carbs: 14, fat: 1, category: "Grains" },
    { name: "Dal (lentils)", calories: 180, serving: "1 bowl (200g)", protein: 10, carbs: 28, fat: 3, category: "Protein" },
    { name: "Paneer", calories: 265, serving: "100g", protein: 18, carbs: 2, fat: 20, category: "Protein" },
];

export function searchFoods(query: string): FoodItem[] {
    const q = query.toLowerCase();
    return FOOD_DATABASE.filter(f =>
        f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
    ).slice(0, 20);
}
