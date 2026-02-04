import Productmodel from "../Models/productmodel.js"


  export const addproduct = async (req, res) => {

    const { productimg, productname, description, price } = req.body

    if (!productimg || !productname || !description || !price) {
        return res.json({ message: 'please add full details' })
    }

    try {

   const product = new Productmodel({productimg,productname,description,price})

        await product.save()
        res.json({ message: "product added successfully" })
    } catch (error) {
        return res.json({ message: error.message })
    }

}

 export const getallproducts = async(req,res)=>{
try {
    const products = await Productmodel.find({})
    res.send({ message: "Product data fetched successfully", products });
} catch (error) {
    return res.json({ message: error.message })
}
}


