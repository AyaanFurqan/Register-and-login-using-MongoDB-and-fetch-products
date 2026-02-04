import express from "express"
import cors from "cors";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
import "dotenv/config"
import jsonwebtoken from "jsonwebtoken";
import connectDB from "./config/config.js";
import authrouter from "./routes/authroutes.js";
import userroutes from "./routes/userroutes.js"
import authmiddleware from "./middleware/auth.js";
import userrouter from "./routes/userroutes.js";

const app = express()
const port = '3000'


app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials:true
}))

app.use('/auth', authrouter)
app.use('/api',authmiddleware,userrouter)


connectDB().then(() => {
    console.log("Database connected successfully");
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });

}).catch((err) => {
    console.log("Database connection failed", err);
});