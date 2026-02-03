import connectDB from './db/index.js';
import dotenv from 'dotenv';
dotenv.config({
    path: './.env' 
}
);

connectDB

/*
import express from 'express';
const app = express();
(async() => {
 try {  
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_Name}`)
    app.once('listening', () => {
        console.log(`MongoDB connected to ${DB_Name} successfully`);
    });
    app.on('error', (err) => {
        console.error('Error connecting to MongoDB:', err);
        throw err;
    });
    app.listen(process.env.PORT || 5000);
    console.log(`Server is running on port ${process.env.PORT || 5000}`);                                   
  }
 catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
}
}
)() */

