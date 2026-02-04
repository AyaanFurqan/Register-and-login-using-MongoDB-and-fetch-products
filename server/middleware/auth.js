import jwt from "jsonwebtoken"
import 'dotenv/config'

import usermodel from '../Models/userModel.js'

const authmiddleware = async (req,res, next) =>{
    try {
        const {token} = req.cookies;

         if
          (!token){

    res.json ({message:'Please login'})

}
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const {id} = decoded

    const user = await usermodel.findById(id)

    if (!user){
        res.json ({message:'Please signup'})
    }

    req.user = user

    next()

    } catch (error) {
        res.json({message:'error',error})
    }
   


}

export default authmiddleware