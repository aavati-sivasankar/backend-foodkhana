const Order = require("../models/order.model");
const Cart = require("../models/cart.model");

// ✅ Create Order (Checkout)
exports.createOrder = async (req, res) => {
  try {
    const { userId } = req.body;

    // 1️⃣ Get cart
    const cart = await Cart.findOne({ userId })
      .populate("items.foodId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2️⃣ Calculate total
    let total = 0;

    cart.items.forEach(item => {
      total += item.foodId.price * item.quantity;
    });

    // 3️⃣ Create order
    const order = new Order({
      userId,
      items: cart.items.map(item => ({
        foodId: item.foodId._id,
        quantity: item.quantity
      })),
      totalAmount: total
    });

    await order.save();

    // 4️⃣ Clear cart
    await Cart.findOneAndDelete({ userId });

    res.json({
      message: "Order placed successfully",
      order
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ Get Orders of User
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .populate("items.foodId");

    res.json(orders);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.clearCart = async (req, res) => {
  try {
    const { userId } = req.params;

    await Cart.findOneAndDelete({ userId });

    res.json({
      message: "Cart cleared successfully"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};