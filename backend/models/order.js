const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
   customer:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'customer',
    required: true
   },
   products:[{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'product',
      required: true
    },
    quantity: {
      type: Number,
      default: 1
    },
    price: {
      type: String,
      required: true
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user',
      required: true
    }
   }],
   status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered'],
    default: 'pending'
   }
}, { timestamps: true });

const order = mongoose.model("order", orderSchema);

module.exports = order; 