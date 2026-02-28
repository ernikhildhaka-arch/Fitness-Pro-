// services/workoutPlan.js

function generate(goalType, activityLevel) {

    const baseSetsReps = {
        high: "4 sets x 15 reps",
        medium: "3 sets x 12 reps",
        low: "2 sets x 10 reps"
    };

    const postWorkout = [
        "5 min Treadmill",
        "5 min Cycling",
        "5 min Cross Trainer"
    ];

    const absRoutine = [
        "20 Half Crunches",
        "20 Leg Raises",
        "20 Cycling",
        "20 Flutter Kicks",
        "10 Hanging Leg Raises",
        "1 min Plank (4 sets)"
    ];

    const plans = {

        // ============================
        // BULKING PLAN
        // ============================
        bulking: {
            Monday: [
                "Mobility Drills",
                "Deadlift",
                "Bent-over Row",
                "Lats Pulldown",
                "Bicep Curls"
            ],
            Tuesday: [
                "Mobility Drills",
                "Incline Barbell Press",
                "Flat Bench Press",
                "Butterfly",
                "Tricep Pushdown"
            ],
            Wednesday: [
                "Mobility Drills",
                "Weighted Squats",
                "Leg Press",
                "Leg Curl",
                "Military Press"
            ],
            Thursday: [
                "Mobility Drills",
                "Barbell Row",
                "Hammer Curls",
                "Preacher Curls"
            ],
            Friday: [
                "Mobility Drills",
                "Incline DB Press",
                "Skull Crushers",
                "Dips"
            ],
            Saturday: [
                "Mobility Drills",
                "Bulgarian Split Squats",
                "Shoulder Press",
                "Lateral Raise"
            ],
            Sunday: ["Rest Day"]
        },

        // ============================
        // CUTTING PLAN
        // ============================
        cutting: {
            Monday: [
                "Mobility Drills",
                "HIIT Circuit",
                "Mountain Climbers",
                "Jump Squats"
            ],
            Tuesday: [
                "Mobility Drills",
                "Incline Push-ups",
                "Dips",
                "Jumping Jacks"
            ],
            Wednesday: [
                "Mobility Drills",
                "Air Squats",
                "Glute Bridges",
                "Side Planks"
            ],
            Thursday: [
                "Mobility Drills",
                "Jump Rope",
                "Lunges",
                "Resistance Band Curls"
            ],
            Friday: [
                "Mobility Drills",
                "Full Body Circuit",
                "Box Jumps"
            ],
            Saturday: [
                "Mobility Drills",
                "Speed Skaters",
                "Plank Hold"
            ],
            Sunday: ["Rest Day"]
        },

        // ============================
        // LEAN PLAN
        // ============================
        lean: {
            Monday: [
                "Mobility Drills",
                "Deadlift",
                "Pull-ups",
                "Face Pull"
            ],
            Tuesday: [
                "Mobility Drills",
                "Incline Barbell Press",
                "Dips",
                "Skull Crushers"
            ],
            Wednesday: [
                "Mobility Drills",
                "Squats",
                "Romanian Deadlift",
                "Overhead Press"
            ],
            Thursday: [
                "Mobility Drills",
                "Bent-over Row",
                "Barbell Curls",
                "Hammer Curls"
            ],
            Friday: [
                "Mobility Drills",
                "Push-ups",
                "Flat DB Press",
                "DB Fly"
            ],
            Saturday: [
                "Mobility Drills",
                "Split Squat",
                "Leg Press",
                "Military Press"
            ],
            Sunday: ["Rest Day"]
        }

    };

    const selectedPlan = plans[goalType?.toLowerCase()] || plans.bulking;
    const setsReps = baseSetsReps[activityLevel?.toLowerCase()] || baseSetsReps.medium;

    const fullPlan = {};

    for (let day in selectedPlan) {

        let dailyPlan = [];

        selectedPlan[day].forEach(exercise => {

            if (
                exercise.includes("Mobility") ||
                exercise.includes("Rest") ||
                exercise.includes("HIIT") ||
                exercise.includes("Circuit")
            ) {
                dailyPlan.push(exercise);
            } else {
                dailyPlan.push(`${exercise} – ${setsReps}`);
            }

        });

        // Add Abs on alternate days
        if (["Monday", "Wednesday", "Friday"].includes(day)) {
            dailyPlan.push("Abs Routine:");
            absRoutine.forEach(abs => dailyPlan.push(abs));
        }

        // Add Post Workout except Sunday
        if (day !== "Sunday") {
            dailyPlan.push("Post Workout:");
            postWorkout.forEach(cardio => dailyPlan.push(cardio));
        }

        fullPlan[day] = dailyPlan;
    }

    return fullPlan;
}

module.exports = {
    generate
};