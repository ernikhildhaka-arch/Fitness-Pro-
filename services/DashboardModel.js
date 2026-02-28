// services/DashboardModel.js

const WorkoutPlan = require("./workoutPlan");
const DietPlan = require("./dietPlan");

class DashboardModel {

    static generateDashboard(user) {

        const {
            name,
            age,
            weight,
            height,
            goalType,
            activityLevel,
            dietPreference
        } = user;

        // =============================
        // Generate Workout Plan
        // =============================
        const workoutPlan = WorkoutPlan.generate(goalType, activityLevel);

        // =============================
        // Generate Diet Plan
        // =============================
        const dietPlan = DietPlan.generate({
            weight,
            goalType,
            activityLevel,
            dietPreference
        });

        // =============================
        // BMI Calculation
        // =============================
        const bmi = this.calculateBMI(weight, height);

        // =============================
        // Final Dashboard Object
        // =============================
        return {
            userInfo: {
                name,
                age,
                weight,
                height,
                goalType,
                activityLevel,
                dietPreference
            },

            healthMetrics: {
                bmi: bmi.value,
                bmiCategory: bmi.category,
                recommendedCalories: dietPlan.totalCalories,
                proteinTarget: dietPlan.proteinTarget
            },

            workoutPlan: workoutPlan,
            dietPlan: dietPlan.meals
        };
    }

    // =============================
    // BMI Helper
    // =============================
    static calculateBMI(weight, height) {

        const heightInMeters = height / 100;
        const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);

        let category = "";

        if (bmiValue < 18.5) category = "Underweight";
        else if (bmiValue < 24.9) category = "Normal";
        else if (bmiValue < 29.9) category = "Overweight";
        else category = "Obese";

        return {
            value: bmiValue,
            category
        };
    }
}

module.exports = DashboardModel;