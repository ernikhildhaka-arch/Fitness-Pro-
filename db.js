const mongoose = require("mongoose");

const connectDB = async () => {

try{

await mongoose.connect("mongodb+srv://nikhilkumardhaka6_db_user:TulZPE1UTtnw4ZLE@cluster0.sx3iz0f.mongodb.net/FitnessPro");

console.log("✅ MongoDB Connected");

}
catch(err){

console.log("❌ MongoDB Error:",err);
process.exit(1);

}

};

module.exports = connectDB;
