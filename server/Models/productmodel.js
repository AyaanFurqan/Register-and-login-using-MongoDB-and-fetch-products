import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({

    productimg: {
        type: String,
        required: true
    },

    productname: {
        type: String,
        required: true,
        minLength: 5,
        maxLength:100,
    },

    description: {
        type: String,
        required: true,
        minLength: 10,
        maxLength: 100,

    },

    price: {
        type: Number,
        required: true,
    }



})

const Productmodel = mongoose.model('Products',ProductSchema);

export default Productmodel;