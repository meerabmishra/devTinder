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
module.exports = { validateSignUpData };
