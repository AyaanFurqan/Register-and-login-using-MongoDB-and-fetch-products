import express from 'express';
import  {addproduct, getallproducts } from '../controller/productcontroller.js';


const userrouter = express.Router();

userrouter.post('/addproducts',addproduct);
userrouter.get('/getallproducts',getallproducts)


export default userrouter;