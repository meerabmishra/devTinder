const express = require("express");

const app = express();

app.use("/hello", (req, res) => {
  res.send("Hello from the hello path!!");
});
app.listen(7777, () => {
  console.log("Server is running on port 7777...");
});
