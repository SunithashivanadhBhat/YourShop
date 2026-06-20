const user = require("../models/user");
const { verifyToken } = require("../services/auth");

function checkloggedinUser(cookieName) {
  return(req, res, next) => {
    const tokenValue = req.cookies[cookieName];

    if (!tokenValue) {
     return next(); 
    }

    try {
      const userPayload = verifyToken(tokenValue);
      req.user = userPayload;
      next();
    } catch (error) {
      console.error('Error verifying token:', error.name, error.message);
      res.clearCookie(cookieName);
      next();
    }
  };
}

module.exports = { checkloggedinUser };