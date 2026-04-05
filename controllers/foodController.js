const Food = require('../models/food.model');

exports.getFoods = async(req, res)=>{
    try{
        const foods = await Food.find();
        res.json(foods);
    }catch(error){
        res.status(500).json({error : error.message});
    }
}

exports.addFood = async(req,res)=>{
    const {name, image, price, category, Calories, description} = req.body;
    const newFood = new Food ({
        name,
        image,
        price,
        category,
        Calories,
        description
    });
    await newFood.save()

    res.status(201).json({
        newFood, 
        message : 'Food added successfully'
    });

    
};


exports.searchFoods = async (req, res) => {
  try {
    const query = req.query.q;

    // 🔥 If empty query
    if (!query) {
      return res.json([]);
    }

    const foods = await Food.find({
      name: { $regex: query, $options: "i" } // case-insensitive
    });

    res.json(foods);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};