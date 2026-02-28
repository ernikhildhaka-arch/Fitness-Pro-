class FitnessCalculator {

    static calculate(data) {

        const {
            name,
            age,
            gender,
            weight,
            height,
            activity,
            goal,
            weight_change,
            days
        } = data;

        const w = parseFloat(weight);
        const h = parseFloat(height);
        const a = parseInt(age);
        const activityLevel = parseInt(activity);
        const goalType = parseInt(goal);
        const targetChange = parseFloat(weight_change);
        const totalDays = parseInt(days);

        
        let bmr;

        if (gender === "male") {
            bmr = (10 * w) + (6.25 * h) - (5 * a) + 5;
        } else {
            bmr = (10 * w) + (6.25 * h) - (5 * a) - 161;
        }

        
        const multipliers = {
            1: 1.2,
            2: 1.375,
            3: 1.55,
            4: 1.725,
            5: 1.9
        };

        const tdee = bmr * multipliers[activityLevel];

       
        const totalCaloriesChange = targetChange * 7700;
        const dailyCaloriesChange = totalCaloriesChange / totalDays;

        let targetCalories;

        if (goalType === 1) { // Bulking
            targetCalories = tdee + dailyCaloriesChange;
        } 
        else if (goalType === 2) { // Cutting
            targetCalories = tdee - dailyCaloriesChange;
        } 
        else { // Lean (maintenance recomposition)
            targetCalories = tdee;
        }

       
        const protein = w * 2; // 2g per kg bodyweight

        return {
            name,
            bmr: Math.round(bmr),
            tdee: Math.round(tdee),
            target_calories: Math.round(targetCalories),
            daily_calorie_adjustment: Math.round(dailyCaloriesChange),
            protein_per_day: Math.round(protein),
            goal:
                goalType === 1 ? "Bulking" :
                goalType === 2 ? "Cutting" :
                "Lean Maintenance"
        };
    }
}

module.exports = FitnessCalculator;