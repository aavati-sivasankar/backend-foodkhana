const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    image: {
        type: String,
        default: ""
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    category: {
        type: String,
        enum: ["Veg", "Non-Veg", "Dessert", "Drinks"],
        default: "Veg"
    },

    calories: {
        type: Number,
        default: 0
    },

    description: {
        type: String,
        maxlength: 200
    }

}, { timestamps: true });

module.exports = mongoose.model('Food', foodSchema);