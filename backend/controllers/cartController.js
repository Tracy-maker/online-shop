const userModel = require("../models/userModel.js");

const addToCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;
    const userData = await userModel.findById(userId);
    const cartData = userData.cartData;

    // Each product stores its quantities by size.
    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }
    const quantitiesBySize = cartData[itemId];
    quantitiesBySize[size] = (quantitiesBySize[size] || 0) + 1;

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.json({ success: true, message: "Added To Cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

module.exports = addToCart;
