import mongoose from "mongoose";

export const connectToMongoDb = async (url) => {

    try {
        await mongoose.connect(url);
        console.log("MongoDB Connected");

    } catch (err) {
        console.log("Error:", err);
        process.exit(1); //everything stops
        
    }
} 
