const adminAuth = (req, res, next) => {
  const authorizedUserToken = "1234567890";
  const authorizeUser = "1234567890";
  if (authorizedUserToken !== authorizeUser) {
    res.status(401).send("unauthorized user");
  } else {
    next();
  }
};

const userAuth = (req, res, next) => {
  const userToken = "abc";
  if (userToken !== "abc") {
    res.status(401).send("unauthorized user from user request");
  } else {
    next();
  }
};

module.exports = {
  adminAuth,
  userAuth,
};
