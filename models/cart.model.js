const mongoose = require('mongoose');

const CartSchema = new mongoose.Schema({
    userId:{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    items:[
        {
            foodId : {
                type : mongoose.Schema.Types.ObjectId,
                ref : 'Food'
            },
            quantity : {
                type : Number,
                default : 0
            }
        }
    ]
}, { timestamps : true });

module.exports = mongoose.model('Cart', CartSchema);