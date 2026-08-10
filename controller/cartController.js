import Cart from "../model/cartModel.js";
import Product from "../model/productModel";


export const addToCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user;

    console

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [{ productId, quantity: 1 }],
      });

      await cart.save();

      await Product.findByIdAndUpdate(productId, {
        isInCart: true,
      });

      return res.status(200).json({
        message: "Product added to cart",
      });
    }

    const alreadyAdded = cart.items.some(
      (item) => item.productId.toString() === productId
    );

    if (alreadyAdded) {
      return res.status(400).json({
        message: "Already added in cart",
      });
    }

    cart.items.push({
      productId,
      quantity: 1,
    });

    await cart.save();

    await Product.findByIdAndUpdate(productId, {
      isInCart: true,
    });

    return res.status(200).json({
      message: "Product added to cart",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const incrementCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart",
      });
    }

    item.quantity += 1;

    await cart.save();

    return res.status(200).json({
      message: "Quantity increased",
      quantity: item.quantity,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const decreaseCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart",
      });
    }

    if (item.quantity > 1) {
      item.quantity -= 1;
      await cart.save();

      return res.status(200).json({
        message: "Quantity decreased",
        quantity: item.quantity,
      });
    }

    return res.status(400).json({
      message: "Quantity cannot be less than 1",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();

    await Product.findByIdAndUpdate(productId, {
      isInCart: false,
    });

    return res.status(200).json({
      message: "Product removed from cart",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getCart = async (req, res) => {
  try {
    const userId = req.user;

    const cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart) {
      return res.status(200).json({
        message: "Cart is empty",
        cart: null,
      });
    }

    return res.status(200).json({
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};