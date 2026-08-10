import User from "../model/authModel.js";
import Jwt from 'jsonwebtoken';
const jwtKey = "secret#123";

export const signup = async (req,res) => {
    try{
    const {name,email,password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({success:false,message:"please provide name, email and password..."});
    }
    let existUser = await User.findOne({email});
    if(existUser){
        return res.status(400).json({success:false,message:"User already exist..."});
    }

    let result = new User({name,email,password});

    let token = Jwt.sign({id:result._id},jwtKey,{expiresIn:"7d"});

    let data = await result.save();

    data = data.toObject();
    delete data.password;

    return res.status(200).json({success:true,message:"signup success...",token,data});
    }catch(err){
        return res.status(500).json({success:false,message:"Something went wrong",error:err.message});
    }
}

export const login = async (req,res) => {
    try{
    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({success:false,message:"please provide email and password..."});
    }
    let user = await User.findOne({email});
    if(!user){
        return res.status(400).json({success:false,message:"Invalid email or password"});
    }

    if(user.password !== password){
        return res.status(400).json({success:false,message:"Invalid email or password"});
    }

    let token = Jwt.sign({id:user._id},jwtKey,{expiresIn:"7d"});

    user = user.toObject();
    delete user.password;

    return res.status(200).json({success:true,message:"login success...",token,user});
    }catch(err){
        return res.status(500).json({success:false,message:"Something went wrong",error:err.message});
    }
}