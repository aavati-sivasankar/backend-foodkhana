const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateQuantity,
  removeItem,
  clearCart
} = require("../controllers/cartController");

router.post("/add", addToCart);
router.get("/:userId", getCart);
router.put("/update", updateQuantity);
router.post("/remove", removeItem);
router.post("/clear/:userId", clearCart);

module.exports = router;