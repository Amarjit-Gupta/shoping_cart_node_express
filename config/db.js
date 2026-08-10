import mongoose from "mongoose";

const connectDB = () => {
    if(!mongoose.connection.readyState){
        mongoose.connect("mongodb://localhost:27017/cart").then(()=>{
            console.log("database connected...");
        }).catch((err)=>{
            console.log("database connetion failed...");
        })
    }
}

export default connectDB;