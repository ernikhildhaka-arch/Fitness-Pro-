// services/dietPlan.js

function calculateCalories(weight, goalType, activityLevel) {

    const activityMultiplier = {
        low: 1.3,
        medium: 1.5,
        high: 1.7
    };

    const maintenance = weight * 24 * (activityMultiplier[activityLevel] || 1.5);

    if (goalType === "bulking") return maintenance + 400;
    if (goalType === "cutting") return maintenance - 400;
    return maintenance; // lean / maintenance
}

function generate(user) {

    const {
        weight,
        goalType,
        activityLevel,
        dietPreference // "veg" or "non-veg"
    } = user;

    const calories = Math.round(calculateCalories(weight, goalType, activityLevel));
    const proteinTarget = Math.round(weight * (goalType === "bulking" ? 2.2 : 1.8));

    const isVeg = dietPreference?.toLowerCase() === "veg";

    const mealPlan = {

        breakfast: [],
        midMeal: [],
        lunch: [],
        eveningSnack: [],
        dinner: [],
        beforeBed: []
    };

    // ==========================
    // BREAKFAST
    // ==========================
    if (isVeg) {
        mealPlan.breakfast = [
            "Oats (80g)",
            "Peanut Butter (1 tbsp)",
            "Banana",
            "Milk (250ml)",
            "Almonds (5-6)"
        ];
    } else {
        mealPlan.breakfast = [
            "4 Whole Eggs",
            "2 Brown Bread",
            "Banana",
            "Milk (250ml)"
        ];
    }

    // ==========================
    // MID MEAL
    // ==========================
    mealPlan.midMeal = [
        "Apple or Seasonal Fruit",
        "Green Tea"
    ];

    // ==========================
    // LUNCH
    // ==========================
    if (isVeg) {
        mealPlan.lunch = [
            "Brown Rice (150g)",
            "Dal",
            "Paneer (100g)",
            "Mixed Vegetables",
            "Salad"
        ];
    } else {
        mealPlan.lunch = [
            "Brown Rice (150g)",
            "Grilled Chicken (150g)",
            "Mixed Vegetables",
            "Salad"
        ];
    }

    // ==========================
    // EVENING SNACK
    // ==========================
    mealPlan.eveningSnack = [
        "Protein Shake (1 scoop)",
        "Handful Peanuts"
    ];

   
    if (isVeg) {
        mealPlan.dinner = [
            "2 Multigrain Roti",
            "Paneer Bhurji (100g)",
            "Boiled Vegetables"
        ];
    } else {
        mealPlan.dinner = [
            "2 Multigrain Roti",
            "Grilled Chicken / Fish (150g)",
            "Boiled Vegetables"
        ];
    }

    mealPlan.beforeBed = [
        "Warm Milk",
        "2 Walnuts"
    ];

   
    if (goalType === "cutting") {
        mealPlan.breakfast.push("Chia Seeds (1 tsp)");
        mealPlan.eveningSnack = ["Green Tea", "Roasted Chana"];
    }

    
    if (goalType === "bulking") {
        mealPlan.breakfast.push("Honey (1 tsp)");
        mealPlan.midMeal.push("Peanut Butter Sandwich");
        mealPlan.beforeBed.push("Casein Shake (Optional)");
    }

    return {
        totalCalories: calories,
        proteinTarget: proteinTarget + "g per day",
        goal: goalType,
        dietType: isVeg ? "Vegetarian" : "Non-Vegetarian",
        meals: mealPlan
    };
}

module.exports = {
    generate
};