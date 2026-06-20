const mongoose = require("mongoose");
const {createHmac, randomBytes}=require('crypto');
const { createToken}= require("../services/auth");
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true 
    },
    salt:{
        type:String,
       
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type:String,
        required:true
    }
});

userSchema.pre("save", function(next){
    const user =this;
    if(!user.isModified("password")) return;
    const salt=randomBytes(16).toString();
    const hashedPassword = createHmac("sha256", salt).update(user.password).digest("hex");
    this.salt= salt;
    this.password=hashedPassword;
    next();
});
userSchema.methods.matchPassword = async function(password){
      const salt = this.salt;
      const hashedPassword = this.password;
      const userProvidedPassword = createHmac("sha256", salt).update(password).digest("hex");
      return hashedPassword === userProvidedPassword;
};

const user = mongoose.model("user", userSchema);

module.exports = user; 
