const mongoose = require("mongoose");

const productAddSchema = new mongoose.Schema({
   title:{
    type:String,
    required:true
   },
   image:{
    type:String,
    required:true
   },
   price:{
    type:String,
    required:true
   },
   category:{
    type:String,
    required:true
   },
   description:{
    type:String,
    required:true
   },
   seller:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
   }
    
}, { timestamps: true });


const product = mongoose.model("productAdd", productAddSchema);

module.exports =product; 