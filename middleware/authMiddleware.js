import Jwt from 'jsonwebtoken';

const jwtKey = "secret#123";

const authMiddleware = (req,res,next) => {
    let token = req.headers["authorization"];

    if(!token){
        return res.status(500).json({success:false,message:"Please provide token..."});
    }
    try{
        token = token.split(" ")[1];
        let decode = Jwt.verify(token,jwtKey);
        if(!decode.id){
            return res.status(500).json({success:false,message:"Not Authorized! login again..."});
        }
        req.user = decode.id;
        next();
    }catch(err){
        return res.status(500).json({success:false,message:"Not Authorized! login again...",error:err.message});
    }
}

export default authMiddleware;