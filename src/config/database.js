const mongoose = require("mongoose");

const connectDb = async () => {
  await mongoose.connect(
    "mongodb+srv://meerapersonapp:meerapersonapp@cluster0.wbgufbl.mongodb.net/?appName=Cluster0",
  );
};

connectDb()
  .then(() => {
    console.log("Database connected successfully...");
  })
  .catch((err) => {
    console.log("Error connecting to the database:", err);
  });
