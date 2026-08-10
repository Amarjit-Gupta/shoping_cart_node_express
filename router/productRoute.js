import express from 'express';
import { addProduct, getProduct } from '../controller/productController.js';

const productRoute = express.Router();

productRoute.post("/addProduct",addProduct);
productRoute.get("/getProduct",getProduct);

export default productRoute;