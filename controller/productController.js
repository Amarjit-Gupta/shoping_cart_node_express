import Product from "../model/productModel";

export const addProduct = async (req,res) => {
    try{
    const {name,category,price} = req.body;
    if(!name || !category || !price){
        return res.status(400).json({success:false,message:"please provide name, category and price..."});
    }

    let result = new Product({name,category,price});

    let data = await result.save();

    return res.status(200).json({success:true,message:"product added...",data});
    }catch(err){
        return res.status(500).json({success:false,message:"Something went wrong",error:err.message});
    }
}

export const getProduct = async (req,res) => {
    try{
    let data = await Product.find({});

    return res.status(200).json({success:true,message:"all products...",data});
    }catch(err){
        return res.status(500).json({success:false,message:"Something went wrong",error:err.message});
    }
}