const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  clearCart
} = require("../controllers/orderController");

router.post("/create", createOrder);
router.get("/:userId", getOrders);
router.delete("/cart/:userId", clearCart);

module.exports = router;    