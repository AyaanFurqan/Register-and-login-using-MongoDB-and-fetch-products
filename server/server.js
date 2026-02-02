import express from "express"
import cors from "cors";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
import "dotenv/config"
import jsonwebtoken from "jsonwebtoken";
import connectDB from "./config/config.js";

const app = express()

const port = '3000'



app.use(express.json())
app.use(cookieParser())
app.use(cors({
    credentials:true
}))

app.use ("/", (req, res, next)=>{
res.send ("server is running")
})

app.listen (port, ()=> {
    connectDB
    console.log(`Server is running on ${port}`)
})

