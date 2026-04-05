const Cart = require('../models/cart.model')

exports.addToCart = async(req, res)=>{
    try{
        const userId = req.body.userId;
        const { foodId } = req.body;
        let cart = await Cart.findOne({ userId});
        if(!cart){
            cart = new Cart({
                userId,
                items : [{ foodId, quantity : 1 }]
            })
        }
        else{
            const itemIndex = cart.items.findIndex(item => item.foodId.toString()=== foodId);
            if(itemIndex > -1){
                cart.items[itemIndex].quantity += 1;
            }
            else{
                cart.items.push({ foodId, quantity : 1});
            }
        }

        await cart.save();
        res.json( { message : 'Food added to cart successfully', cart});
    }
    catch(error){
        res.status(500).json({error : error.message});
    }
};

//get cart
exports.getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId })
            .populate('items.foodId');

        if (!cart) {
            return res.json({ items: [], total: 0 });
        }

        let total = 0;

        cart.items.forEach(item => {
            total += item.foodId.price * item.quantity;
        });

        res.json({
            items: cart.items,
            total
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
//update cart
exports.updateQuantity = async (req, res) => {
    try {
        const { userId, foodId, quantity } = req.body;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ error: "Cart not found" });
        }

        const item = cart.items.find(
            item => item.foodId.toString() === foodId
        );

        if (!item) {
            return res.status(404).json({ error: "Item not found" });
        }

        item.quantity = quantity;

        await cart.save();

        res.json({
            message: "Cart updated successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
//remove from cart
exports.removeItem = async(req, res)=>{
    try{
        
        const {userId, foodId} = req.body;
        let cart = await Cart.findOne({ userId });
        cart.items = cart.items.filter(item => item.foodId.toString() !== foodId);
        await cart.save();
        res.json({ message : 'Food removed from cart successfully', cart });
    }catch(error){
        res.status(500).json({ error : error.message });

    }
}
//clear cart
exports.clearCart = async (req, res) => {
  try {
    let { userId } = req.params;

    userId = userId.trim();   // ✅ FIX

    await Cart.findOneAndDelete({ userId });

    res.json({
      message: "Cart cleared successfully"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
