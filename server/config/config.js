import mongoose, { connect } from "mongoose";
import "dotenv/config";

const connectDB = async () => {

        mongoose.connection.on('connected',()=>{
        console.log("Database connected sucessfully")
    })

await mongoose.connect(`${process.env.MONGODB_URL}`);

}

export default connectDB;

