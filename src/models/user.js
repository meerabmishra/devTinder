const mongoose = require("mongoose");
var validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    emailId: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Email is invalid");
        }
      },
    },
    password: {
      type: String,
      minLength: 4,
    },
    age: {
      type: Number,
      min: 18,
    },
    skills: {
      type: [String],
    },

    gender: {
      type: String,
      validate(value) {
        if (!["male", "female", "others"].includes(value)) {
          throw new Error("Gender must be male, female or others");
        }
      },
    },
    about: {
      type: String,
      default: "I am a software developer",
    },
  },
  { timestamps: true },
);

const UserModal = mongoose.model("User", userSchema);

module.exports = UserModal;
