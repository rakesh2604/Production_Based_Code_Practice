import mongoose from "mongoose";
import { DB_Name } from "../contants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_Name}`
    );
    console.log(
      "\n mongoDB connected to %s successfully !! DB Host: %s",
      DB_Name,
      connectionInstance.connection.host
    );
  } catch (error) {
    console.log("MongoDB connection error:", error);
    process.exit(1);
  }
};
export default connectDB;
