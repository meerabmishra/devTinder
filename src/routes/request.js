const express = require("express");
const requestRouter = express.Router();
const { userAuth } = require("../middlewares/auth");
const bcrypt = require("bcrypt");
const validator = require("validator");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

requestRouter.post("/sendconnectionrequest", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user.firstName + " has sent connection sent");
  } catch (err) {
    res.send(err);
  }
});

module.exports = requestRouter;
