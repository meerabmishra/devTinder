const mongoose = require("mongoose");

const connectDb = async () => {
  await mongoose.connect(
    "mongodb+srv://meerapersonapp:E8h8EgyR4OYW2aEU@cluster0.wbgufbl.mongodb.net/?appName=Cluster0",
  );
};
module.exports = connectDb;
