const mongoose = require("mongoose");
const { Schema } = mongoose

const orderSchema = new mongoose.Schema({
    userId: {type: Schema.Types.ObjectId , ref: 'users'},
    date: Date,
    items: Array( mongoose.Schema.Types.Mixed),
    status: String,
    paymentType: String,
    address: mongoose.Schema.Types.Mixed,
    
    

})
const Order= mongoose.model("order",orderSchema)
module.exports = Order;