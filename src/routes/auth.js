const express = require("express");
const authRouter = express.Router();
// const { validateSignUpData } = require("./utils/validation");
const { validateSignUpData } = require("../utils/validation");
const { userAuth } = require("../middlewares/auth");
const bcrypt = require("bcrypt");
const validator = require("validator");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const UserModal = require("../models/user");

authRouter.post("/signup", async (req, res) => {
  try {
    validateSignUpData(req);
    const { firstName, lastName, emailId, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new UserModal({
      firstName,
      lastName,
      emailId,
      age,
      gender,
      about,
      skills,
      photourl,
      password: passwordHash,
    });
    console.log(passwordHash);
    await user.save();
    res.send("User created successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal server error");
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;

    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid email");
    }

    const user = await UserModal.findOne({ emailId });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const validatePassword = await user.validatePassword(password);

    if (!validatePassword) {
      throw new Error("Invalid credentials");
    }

    const token = user.getJWT();

    res.cookie("token", token);
    console.log("Generated token:", token);
    console.log(typeof token);

    res.status(200).send(user);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

authRouter.post("/logout", async (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
  });
  res.send("logout successfully");
});

module.exports = authRouter;
