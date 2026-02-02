import mongoose, { connect } from "mongoose";
import "dotenv/config"

const connectDB = async () => {

try {
        mongoose.connection.on('connected',()=>{
        console.log("Database connected sucessfully")
    })

await mongoose.connect(`${process.env.MONGODB_URL}`)

} catch (error) {
    console.log(error, 'database connection failed')
}



}

export default connectDB;

