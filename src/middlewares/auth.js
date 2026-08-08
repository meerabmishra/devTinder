const UserModal = require("../models/user");

const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

const adminAuth = (req, res, next) => {
  const authorizedUserToken = "1234567890";
  const authorizeUser = "1234567890";
  if (authorizedUserToken !== authorizeUser) {
    res.status(401).send("unauthorized user");
  } else {
    next();
  }
};

const userAuth = async (req, res, next) => {
  try {
    const cookies = req.cookies;
    const { token } = cookies;
    console.log("Token:", token);
    console.log("Token type:", typeof token);
    if (!token) {
      return res.status(401).send("Please login ");
    }
    // console.log("cookies:", cookies);
    //validate token
    const decodedMessage = await jwt.verify(token, "DevTinder@1998");
    const { _id } = decodedMessage;
    // console.log("decodedMessage", decodedMessage);
    const user = await UserModal.findById(_id);
    if (!user) {
      throw new Error("user does not exist");
    }
    req.user = user;
    next();
    // console.log("this is my loggedin user: " + _id);
  } catch (err) {
    return res.status(401).send("Unauthorized: " + err.message);
  }
};

module.exports = {
  adminAuth,
  userAuth,
};
