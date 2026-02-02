import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    name:{type: String, required:true},
    email:{type: String, required:true, unique:true},
    password:{type: String, required:true},
    verifyOTP:{type: String, default: ''},
    verifyOTPexpiresat:{type: Number, default:0},
    isAccountVerified:{type: Boolean, default:false},
    resetOTP:{type: String, default:''},
    resetOTPExpiresAt:{type:Number, default:0}
}); 

const usermodel = mongoose.models.user || mongoose.model('user', userschema);

export default usermodel;