import express from "express"
import cors from "cors";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
import "dotenv/config"
import jsonwebtoken from "jsonwebtoken";
import connectDB from "./config/config.js";
import authrouter from "./routes/authroutes.js";

const app = express()
const port = '3000'
connectDB;

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    credentials:true
}))

app.use('/auth', authrouter)

app.listen(port, ()=>{
    console.log(`Server is running on ${port}`)
})

// connectDB().then(() => {
//     console.log("Database connected successfully");
//     app.listen(port, () => {
//         console.log(`Server is running on port ${port}`);
//     });

// }).catch((err) => {
//     console.log("Database connection failed", err);
// });