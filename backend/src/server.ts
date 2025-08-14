import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import connectDB from "./config/db";
import authRouter from "./routes/authrouter";
import studentRouter from "./routes/studentrouter";
import attendenceRouter from "./routes/attendencerouter";
import resultRouter from "./routes/resultrouter";
import {verifiedToken } from "./middleware/auth";

const app = express();
dotenv.config();


connectDB();


app.use(cors({
    origin: "http://127.0.0.1:5501", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(bodyParser.json());


app.use('/sms', authRouter);
app.use('/sms', verifiedToken, studentRouter); 
app.use('/sms', verifiedToken, attendenceRouter); 
app.use('/sms', verifiedToken, resultRouter);



const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));