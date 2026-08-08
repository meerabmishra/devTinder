const validator = require("validator");

const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;
  if (!firstName || !lastName) {
    throw new Error("please provide name");
  } else if (!validator.isEmail) {
    throw new Error("please provide correct email");
  } else if (!validator.isStrongPassword) {
    throw new Error("provide strong password");
  }
};

const validateEditProfileData = (req) => {
  const allowedEditFields = [
    "firstName",
    "lastName",
    "age",
    "about",
    "skills",

    "gender",
    "photourl",
  ];

  return Object.keys(req.body).every((field) =>
    allowedEditFields.includes(field),
  );
};
module.exports = { validateSignUpData, validateEditProfileData };
