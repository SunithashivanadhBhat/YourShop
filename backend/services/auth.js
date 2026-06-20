const jwt = require('jsonwebtoken');
const dotenv=require("dotenv").config();
const secret = process.env.JWT_SECRET;
if (!secret) {
  throw new Error("JWT_SECRET is not defined. Check your backend/.env file and restart the server.");
}
function createToken(user){
    const payload = {
        _id: user._id,
        email: user.email,
        role: user.role
    }
    const token = jwt.sign(payload, secret, { expiresIn: '7d' });
    console.log('Token created at:', new Date().toISOString());
    return token;
}
function verifyToken(token){
  console.log('Verifying token at:', new Date().toISOString());
  try{
    const payload= jwt.verify(token, secret);
    return payload;
  }catch(error){
    console.error('Verify error:', error.name, error.message);
    throw error;
  }
}
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ msg: "No token provided" });
    }
    try {
      const userPayload = verifyToken(token);
      if (!allowedRoles.includes(userPayload.role)) {
        return res.status(403).json({ msg: "Access denied" });
      }
      req.user = userPayload;
      next();
    } catch (error) {
      console.error('Token verification error:', error);
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ msg: "Token expired" });
      } else {
        return res.status(401).json({ msg: "Invalid token" });
      }
    }
  };
};
module.exports={
    createToken,
    verifyToken,
    authorizeRoles
}