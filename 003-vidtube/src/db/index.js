import mongoose from "mongoose";
import { DB_NAME } from "../../src/constants.js";

const connectDB = async () => { 
    try {
        const conn = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
        console.log("MongoDB connected successfully!");
    } catch (error) { 
        console.error("MongoDB connection error ", error);
        process.exit(1);
    }
}

export default connectDB;
