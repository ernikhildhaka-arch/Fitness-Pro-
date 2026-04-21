const express = require("express");
const path = require("path");
const session = require("express-session");
const FitnessCalculator = require("./services/FitnessCalculator");
const dietPlan = require("./services/dietPlan");
const workoutPlan = require("./services/workoutPlan");
const DashboardModel = require("./services/DashboardModel");

const app = express();
const PORT = 3000;

// =============================
// Middleware
// =============================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// =============================
// Session
// =============================
app.use(session({
    secret: "fitness-secret-key",
    resave: false,
    saveUninitialized: true
}));

// =============================
// In-memory user store
// =============================
const users = []; // { name, email, password, age, weight, height, goalType, activityLevel, dietPreference }

// =============================
// GET Routes
// =============================
app.get("/", (req, res) => res.render("index"));

app.get("/login", (req, res) => res.render("login"));
app.get("/signup", (req, res) => res.render("signup"));

app.get("/edit-profile", (req, res) => {
    if (!req.session.user) return res.redirect("/login");

    res.render("edit-profile", { user: req.session.user });
});


app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "about.html"));
});

app.get("/privacy", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "privacy.html"));
});

app.get("/terms", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "terms.html"));
});

app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "contact.html"));
});





app.get("/fitness_calculator", (req, res) => res.render("fitness_calculator"));
app.get("/diet", (req, res) => res.render("diet"));
app.get("/workout_plan", (req, res) => res.render("workout_plan"));

app.get("/dashboard", (req, res) => {
    if (!req.session.user) return res.redirect("/login"); // not logged in

    const dashboardData = DashboardModel.generateDashboard(req.session.user);

    res.render("dashboard", {
        user: dashboardData.userInfo,
        fitness: {
            bmr: Math.round(dashboardData.healthMetrics.recommendedCalories * 0.75),
            tdee: Math.round(dashboardData.healthMetrics.recommendedCalories),
            target_calories: dashboardData.healthMetrics.recommendedCalories,
            protein_per_day: dashboardData.healthMetrics.proteinTarget,
            goal: dashboardData.userInfo.goalType
        },
        workout: { weekly_plan: dashboardData.workoutPlan },
        diet: { meals: dashboardData.dietPlan } // keep as object
    });
});
// =============================
// POST Routes
// =============================

// Signup
app.post("/signup", (req, res) => {
    const { name, email, password, age, weight, height, goalType, activityLevel, dietPreference } = req.body;

    const existingUser = users.find(user => user.email === email);
    if (existingUser) return res.send("User already exists. Please login.");

    users.push({ name, email, password, age, weight, height, goalType, activityLevel, dietPreference });

    res.redirect("/login");
});

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return res.send("Invalid email or password.");

    req.session.user = user; // store logged-in user
    res.redirect("/dashboard");
});
// Logout
app.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/login");
});

// Fitness Calculator
app.post("/fitness_calculator", (req, res) => {
    try {
        const result = FitnessCalculator.calculate(req.body);
        res.render("fitness_calculator", { result });
    } catch (error) {
        console.error(error);
        res.send("Error calculating fitness data");
    }
});

// Diet Plan
app.post("/diet", (req, res) => {
    try {
        const userData = {
            weight: parseFloat(req.body.weight),
            goalType: req.body.goal_type,
            activityLevel: req.body.activity_level,
            dietPreference: req.body.diet_type
        };

        const dietResult = dietPlan.generate(userData);
        res.render("diet", { dietPlan: dietResult });
    } catch (error) {
        console.error(error);
        res.send("Error generating diet plan");
    }
});

// Workout Plan
app.post("/workout_plan", (req, res) => {
    try {
        const userData = {
            goalType: req.body.goal,
            activityLevel: req.body.activity
        };

        const workoutResult = workoutPlan.generate(userData.goalType, userData.activityLevel);
        res.render("workout_plan", { workoutPlan: workoutResult });
    } catch (error) {
        console.error(error);
        res.send("Error generating workout plan");
    }
});

app.post("/edit-profile", (req, res) => {
    if (!req.session.user) return res.redirect("/login");

    const { name, age, weight, height, goalType, activityLevel, dietPreference } = req.body;

    // Update session user
    req.session.user.name = name;
    req.session.user.age = age;
    req.session.user.weight = weight;
    req.session.user.height = height;
    req.session.user.goalType = goalType;
    req.session.user.activityLevel = activityLevel;
    req.session.user.dietPreference = dietPreference;

    // Update in users array
    const index = users.findIndex(u => u.email === req.session.user.email);
    if (index !== -1) {
        users[index] = req.session.user;
    }

    res.redirect("/dashboard");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});