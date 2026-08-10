import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoute from './router/authRoute.js';
import productRoute from './router/productRoute.js';
import cartRoute from './router/cartRoute.js';

const app = express();

const port = 5000;

app.use(express.json());
app.use(cors({
    origin:"*"
}));

app.get("/test",(req,res)=>{
    try{
        return res.status(200).json({success:true,message:"API Working"});
    }
    catch(err){
        return res.status(500).json({success:false,message:"Something went wrong."});
    }
});

app.use("/api",authRoute);
app.use("/api",productRoute);
app.use("/api",cartRoute);

connectDB();

app.listen(port,()=> {
    console.log(`server is runing on port ${port}`);
});