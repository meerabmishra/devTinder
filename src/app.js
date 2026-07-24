const express = require("express");
const connectDb = require("./config/database");
const { validateSignUpData } = require("./utils/validation");
const app = express();
const UserModal = require("./models/user");
const { skipMiddlewareFunction } = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const { userAuth } = require("./middlewares/auth");
app.use(express.json());
app.use(cookieParser());
connectDb()
  .then(() => {
    console.log("Database connected successfully...");
    app.listen(7777, () => {
      console.log("Server is running on port 7777...");
    });
  })
  .catch((err) => {
    console.error("Error connecting to the database:", err);
  });

// app.use("/", (req, res) => {
//   res.send("Hello Meera");
// });

//+?*
// app.get(/^\/ab.*cd$/, (req, res) => {
//   res.send("Matched!");
// });

// app.get(/^\/ab*cd$/, (req, res) => {
//   res.send("This is the abcd page");
// });
// app.get(/^\/ab+cd$/, (req, res) => {
//   res.send("This is the abcd page");
// });
// app.get(/^\/ab?cd$/, (req, res) => {
//   res.send("This is the abcd page");
// });

// app.get("/:name/:password", (req, res) => {
//   res.send("This is the abcd page from name and password");
//   console.log(req.params.name, req.params.password);
// });
// app.use("/Meera/admin/deletedData", (req, res) => {
//   res.send("Deleted data");
// });

// app.get("/user", (req, res) => {
//   res.send("This is the user page get request");
// });

// app.post("/user", (req, res) => {
//   res.send("This is the user page for POST request");
// });

// const { adminAuth, userAuth } = require("./middlewares/auth");
// app.use("/admin", adminAuth);
// app.get("/admin/profile", (req, res) => {
//   res.send("This is the admin page get request");
// });
// app.get("/admin/deleteUser", (req, res) => {
//   res.send("This is the admin page for delete user request");
// });

// app.use("/user", userAuth);
// app.get("/user/profile", (req, res) => {
//   res.send("all user data");
// });
// app.use("/", (err, req, res, next) => {
//   try {
//     console.log(err.message);
//     res.send("This is the error page");
//   } catch (err) {
//     res.status(500).send("Internal server error");
//   }
// });

app.post("/signup", async (req, res) => {
  try {
    validateSignUpData(req);
    const { firstName, lastName, emailId, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new UserModal({
      firstName,
      lastName,
      emailId,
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

app.post("/login", async (req, res) => {
  const { emailId, password } = req.body;
  if (!validator.isEmail(emailId)) {
    throw new Error("incorrect email id");
  }
  const user = await UserModal.findOne({ emailId: emailId });

  const validatePassword = await user.validatePassword(password);
  if (validatePassword) {
    //create jwt token
    const token = user.getJWT();
    console.log("token");
    //add a token to cookies and send the response back to user
    res.cookie("token", token);
    res.send("login successfull");
  } else {
    throw new Error("password incorrect");
  }
});

app.get("/profile", userAuth, async (req, res) => {
  const user = req.user;
  res.send(user);
});
app.get("/signup", async (req, res) => {
  const emailId = req.body.id;
  try {
    const users = await UserModal.find({ emailId: emailId });
    res.send(users);
  } catch (err) {
    res.status(500).send("Internal server error");
  }
});
//send connection request

app.post("/sendconnectionrequest", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user.firstName + " has sent connection sent");
  } catch (err) {
    res.send(err);
  }
});
//delete
app.delete("/signup", async (req, res) => {
  const userId = req.body.userId;
  try {
    const users = await UserModal.deleteOne({ userId });
    res.send("id deleted successfully");
  } catch (err) {
    res.status(500).send("Internal server error");
  }
});

//update
app.patch("/signup/:userId", async (req, res) => {
  const userId = req.params?.userId;
  const user = req.body;

  try {
    const allowedUpdates = [
      "age",
      "skills",
      "about",
      "firstName",
      "lastName",
      "password",
      "gender",
    ];
    const isAllowedUpdate = Object.keys(user).every((k) =>
      allowedUpdates.includes(k),
    );
    if (!isAllowedUpdate) {
      throw new Error("Invalid updates");
    }
    if (user.skills.length > 5) {
      throw new Error("Skills should not be more than 5");
    }
    const users = await UserModal.findByIdAndUpdate(userId, user, {
      runValidators: true,
      new: true,
    });

    console.log(users);
    res.send("User updated successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Can't update user");
  }
});
