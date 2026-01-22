const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://fathimanazrine77_db_user:mRfDb8oAuWwpbtby@cluster0.8e2jijp.mongodb.net/?appName=Cluster0")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log("DB Connection Error:", error.message);
  });