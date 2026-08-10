import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import { addToCart, decreaseCart, getCart, incrementCart, removeFromCart } from "../controller/cartController.js";

const cartRoute = express.Router();

cartRoute.post("/addToCart", authMiddleware, addToCart);

cartRoute.patch("/incrementCart", authMiddleware, incrementCart);

cartRoute.patch("/decreaseCart", authMiddleware, decreaseCart);

cartRoute.delete("/removeFromCart", authMiddleware, removeFromCart);

cartRoute.get("/getCart", authMiddleware, getCart);

export default cartRoute;